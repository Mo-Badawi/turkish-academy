/**
 * Exercise index and generators.
 * Generated exercises use ids of the form `g-<kind>-<vocabId>` so they can be
 * rebuilt later (e.g. when practising a past mistake).
 */
import { dictation, listenWord, meaningChoice, pictureChoice, turkishChoice, typeWord } from "./builders";
import { LESSONS } from "./curriculum";
import { GRAMMAR } from "./grammar";
import { SCENARIOS } from "./scenarios";
import { TESTS } from "./tests";
import type { Exercise } from "./types";
import { VOCAB, VOCAB_BY_ID } from "./vocabulary";
import { sample, shuffle } from "@/lib/random";

const STATIC: Record<string, Exercise> = {};
for (const l of LESSONS) for (const s of l.steps) if (s.kind === "exercise") STATIC[s.ex.id] ??= s.ex;
for (const t of TESTS) for (const e of t.exercises ?? []) STATIC[e.id] ??= e;
for (const s of SCENARIOS) for (const e of s.questions) STATIC[e.id] ??= e;
for (const g of GRAMMAR) for (const e of g.exercises) STATIC[e.id] ??= e;

export const STATIC_EXERCISES = STATIC;

/** Up to n distractor ids: same topic first, never sharing the Turkish form or meaning. */
export function distractors(id: string, n = 3): string[] {
  const w = VOCAB_BY_ID[id];
  const ok = (x: (typeof VOCAB)[number]) => x.id !== id && x.tr !== w.tr && x.gloss.en !== w.gloss.en && x.gloss.ar !== w.gloss.ar && x.emoji !== w.emoji && !x.tr.includes(" ") === !w.tr.includes(" ");
  const same = shuffle(VOCAB.filter((x) => x.topic === w.topic && ok(x)));
  const rest = shuffle(VOCAB.filter((x) => x.topic !== w.topic && ok(x)));
  const out: typeof VOCAB = [];
  for (const x of [...same, ...rest]) {
    // Options must be distinct in Turkish, meaning (both languages) and picture.
    if (out.some((o) => o.tr === x.tr || o.gloss.en === x.gloss.en || o.gloss.ar === x.gloss.ar || o.emoji === x.emoji)) continue;
    out.push(x);
    if (out.length === n) break;
  }
  return out.map((x) => x.id);
}

export type GenKind = "mean" | "tr" | "pic" | "listen" | "type" | "dict";

export function generate(kind: GenKind, id: string): Exercise {
  const exId = `g-${kind}-${id}`;
  switch (kind) {
    case "mean":
      return meaningChoice(id, distractors(id), exId);
    case "tr":
      return turkishChoice(id, distractors(id), exId);
    case "pic":
      return pictureChoice(id, distractors(id), exId);
    case "listen":
      return listenWord(id, distractors(id), undefined, exId);
    case "type":
      return typeWord(id, exId);
    case "dict":
      return dictation(id, exId);
  }
}

export function exerciseById(id: string): Exercise | undefined {
  if (STATIC[id]) return STATIC[id];
  const m = /^g-(mean|tr|pic|listen|type|dict)-(.+)$/.exec(id);
  if (m && VOCAB_BY_ID[m[2]]) return generate(m[1] as GenKind, m[2]);
  return undefined;
}

/** Vocabulary test: mixed recognition and production over studied words. */
export function vocabTest(known: string[], n = 15): Exercise[] {
  const kinds: GenKind[] = ["mean", "tr", "pic", "type", "mean", "tr"];
  return sample(known, n).map((id, i) => {
    const k = kinds[i % kinds.length];
    // Picture questions only for words whose emoji is distinctive.
    return generate(k === "pic" && VOCAB_BY_ID[id].pos !== "noun" ? "mean" : k, id);
  });
}

/** Listening test: audio-only word recognition, dictation, plus sentence-level items from lessons. */
export function listeningTest(known: string[], unlockedLessonIds: string[], n = 12): Exercise[] {
  const fromLessons = Object.values(STATIC).filter(
    (e) => e.skill === "listening" && e.kind === "listen" && !e.id.startsWith("pl-") && LESSONS.some((l) => unlockedLessonIds.includes(l.id) && l.steps.some((s) => s.kind === "exercise" && s.ex.id === e.id)),
  );
  const lessonPart = sample(fromLessons, Math.min(4, fromLessons.length));
  const words = sample(known, n - lessonPart.length);
  const gen = words.map((id, i) => generate(i % 3 === 2 ? "dict" : "listen", id));
  return shuffle([...lessonPart, ...gen]);
}

/** Grammar test: tagged exercises from the grammar topics the learner has reached. */
export function grammarTest(completedLessons: string[], n = 12): Exercise[] {
  const topics = GRAMMAR.filter((g) => g.lessons.some((l) => completedLessons.includes(l)));
  const pool = topics.flatMap((g) => g.exercises.filter((e) => e.skill !== "speaking"));
  const unique = Array.from(new Map(pool.map((e) => [e.id, e])).values());
  return sample(unique, n);
}
