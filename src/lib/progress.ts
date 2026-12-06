/**
 * Pure selectors over learner data: unlocking, recommendations and analytics.
 * Progression is assessment-gated: a unit opens only after the previous unit's
 * checkpoint is passed (or credited by the placement test).
 */
import { LESSONS, UNITS } from "@/content/curriculum";
import { GRAMMAR_BY_TAG } from "@/content/grammar";
import type { CEFR, GrammarTag, Lesson, Skill, Unit } from "@/content/types";
import { addDays, dayKey, lastNDays, weekDays } from "./dates";
import { isDue, mastery } from "./fsrs";
import type { UserData } from "./model";

export const unitCredited = (d: UserData, u: Unit) => d.placementUnits.includes(u.id);
export const checkpointPassed = (d: UserData, u: Unit) => !!d.tests[u.checkpoint]?.passed || unitCredited(d, u);

/* ─────────── Levels ─────────── */

/** CEFR levels that have content, in order. */
export const LEVELS: CEFR[] = Array.from(new Set(UNITS.map((u) => u.level)));
export const levelUnits = (level: CEFR) => UNITS.filter((u) => u.level === level);
export const levelLessons = (level: CEFR) => LESSONS.filter((l) => UNIT_LEVEL[l.unit] === level);
export const finalId = (level: CEFR) => `final-${level.toLowerCase()}`;
const UNIT_LEVEL: Record<string, CEFR> = Object.fromEntries(UNITS.map((u) => [u.id, u.level]));
export const lessonLevel = (l: Lesson) => UNIT_LEVEL[l.unit];

export const finalPassed = (d: UserData, level: CEFR) => !!d.tests[finalId(level)]?.passed;

/**
 * A level counts as complete when its final exam is passed, or when the
 * placement test credited a unit of a later level (proof of the level above).
 */
export function levelComplete(d: UserData, level: CEFR): boolean {
  if (finalPassed(d, level)) return true;
  const later = LEVELS.slice(LEVELS.indexOf(level) + 1);
  return UNITS.some((u) => later.includes(u.level) && unitCredited(d, u));
}

/** A level is open once the previous level is complete (A1 is always open). */
export function levelUnlocked(d: UserData, level: CEFR): boolean {
  const i = LEVELS.indexOf(level);
  return i <= 0 || levelComplete(d, LEVELS[i - 1]);
}

export function unitUnlocked(d: UserData, u: Unit): boolean {
  if (unitCredited(d, u)) return true;
  if (!levelUnlocked(d, u.level)) return false;
  if (u.order === 1) return true;
  const prev = UNITS.find((x) => x.level === u.level && x.order === u.order - 1);
  return !!prev && checkpointPassed(d, prev);
}

export function lessonUnlocked(d: UserData, l: Lesson): boolean {
  const u = UNITS.find((x) => x.id === l.unit)!;
  if (!unitUnlocked(d, u)) return false;
  if (unitCredited(d, u)) return true;
  const idx = u.lessons.indexOf(l.id);
  return idx === 0 || !!d.lessons[u.lessons[idx - 1]]?.completed;
}

export function checkpointUnlocked(d: UserData, u: Unit): boolean {
  return unitUnlocked(d, u) && (unitCredited(d, u) || u.lessons.every((id) => d.lessons[id]?.completed));
}

export const finalUnlocked = (d: UserData, level: CEFR) => levelUnlocked(d, level) && levelUnits(level).every((u) => checkpointPassed(d, u));

export type NodeState = "completed" | "current" | "unlocked" | "locked";

export function lessonState(d: UserData, l: Lesson): NodeState {
  if (d.lessons[l.id]?.completed) return "completed";
  if (!lessonUnlocked(d, l)) return "locked";
  return nextLesson(d)?.id === l.id ? "current" : "unlocked";
}

export function nextLesson(d: UserData): Lesson | undefined {
  return LESSONS.find((l) => lessonUnlocked(d, l) && !d.lessons[l.id]?.completed);
}

export type NextStep = { kind: "lesson"; lesson: Lesson } | { kind: "checkpoint"; unit: Unit } | { kind: "final"; level: CEFR } | { kind: "done"; level: CEFR };

/** What the learner should do next on the path (lesson, checkpoint or final), across levels. */
export function nextStep(d: UserData): NextStep {
  for (const level of LEVELS) {
    if (levelComplete(d, level)) continue;
    for (const u of levelUnits(level)) {
      if (!unitUnlocked(d, u)) break;
      const l = u.lessons.map((id) => LESSONS.find((x) => x.id === id)!).find((x) => !d.lessons[x.id]?.completed && lessonUnlocked(d, x));
      if (l && !unitCredited(d, u)) return { kind: "lesson", lesson: l };
      if (!checkpointPassed(d, u)) return { kind: "checkpoint", unit: u };
    }
    if (finalUnlocked(d, level)) return { kind: "final", level };
  }
  return { kind: "done", level: LEVELS[LEVELS.length - 1] };
}

/** The level the learner is working on: the first one not yet complete. */
export function currentLevel(d: UserData): CEFR {
  return LEVELS.find((lv) => !levelComplete(d, lv)) ?? LEVELS[LEVELS.length - 1];
}

/** Share of a level's milestones done: lessons, checkpoints and the final. */
export function levelProgress(d: UserData, level: CEFR): number {
  if (levelComplete(d, level)) return 1;
  const units = levelUnits(level);
  const lessons = levelLessons(level);
  const total = lessons.length + units.length + 1;
  const done =
    lessons.filter((l) => d.lessons[l.id]?.completed || unitCredited(d, UNITS.find((u) => u.id === l.unit)!)).length +
    units.filter((u) => checkpointPassed(d, u)).length;
  return done / total;
}

/** Progress in the current level (shown on the dashboard ring with the level code). */
export const overallProgress = (d: UserData) => levelProgress(d, currentLevel(d));

export const unitProgress = (d: UserData, u: Unit) =>
  unitCredited(d, u) ? 1 : (u.lessons.filter((id) => d.lessons[id]?.completed).length + (checkpointPassed(d, u) ? 1 : 0)) / (u.lessons.length + 1);

/* ─────────── Streak & daily ─────────── */

export function effectiveStreak(d: UserData, today = dayKey()): number {
  const last = d.streak.last;
  if (!last) return 0;
  if (last === today || last === addDays(today, -1)) return d.streak.current;
  return 0;
}

export const todayXP = (d: UserData) => d.days[dayKey()]?.xp ?? 0;
export const totalSeconds = (d: UserData) => Object.values(d.days).reduce((s, x) => s + x.seconds, 0);
export const wordsLearned = (d: UserData) => Object.values(d.srs).filter((c) => c.reps > 0).length;
export const lessonsCompleted = (d: UserData) => Object.values(d.lessons).filter((l) => l.completed).length;
export const dueCards = (d: UserData, now = Date.now()) => Object.values(d.srs).filter((c) => isDue(c, now));
export const masteredCount = (d: UserData) => Object.values(d.srs).filter((c) => mastery(c) === "mastered").length;

export function weeklyActivity(d: UserData) {
  return lastNDays(7).map((k) => ({ day: k, xp: d.days[k]?.xp ?? 0, seconds: d.days[k]?.seconds ?? 0 }));
}

export function weekTotals(d: UserData) {
  const days = weekDays();
  const sum = { xp: 0, reviews: 0, lessons: 0, scenarios: 0, speaking: 0 };
  for (const k of days) {
    const x = d.days[k];
    if (!x) continue;
    sum.xp += x.xp;
    sum.reviews += x.reviews;
    sum.lessons += x.lessons;
    sum.scenarios += x.scenarios;
    sum.speaking += x.speaking;
  }
  return sum;
}

/* ─────────── Performance analytics ─────────── */

export const accuracy = (s?: { c: number; t: number }) => (s && s.t ? s.c / s.t : null);

export function skillReport(d: UserData) {
  const skills: Skill[] = ["vocabulary", "grammar", "listening", "reading", "writing", "speaking"];
  return skills.map((s) => ({ skill: s, acc: accuracy(d.skillStats[s]), n: d.skillStats[s]?.t ?? 0 }));
}

export function tagReport(d: UserData) {
  return (Object.entries(d.tagStats) as [GrammarTag, { c: number; t: number }][])
    .filter(([, s]) => s.t >= 3)
    .map(([tag, s]) => ({ tag, acc: s.c / s.t, n: s.t, topic: GRAMMAR_BY_TAG[tag] }))
    .sort((a, b) => a.acc - b.acc);
}

export function weakTags(d: UserData, threshold = 0.75) {
  return tagReport(d).filter((x) => x.acc < threshold);
}

export function strongTags(d: UserData, threshold = 0.85) {
  return tagReport(d)
    .filter((x) => x.acc >= threshold)
    .sort((a, b) => b.acc - a.acc);
}
