/**
 * FSRS-inspired spaced-repetition scheduler (after FSRS v4.5, open-spaced-repetition).
 *
 * Each card tracks a memory "stability" (days until recall probability falls to
 * 90%) and a "difficulty" (1–10). Lapses shrink stability; successful recalls
 * grow it more when the card was close to being forgotten.
 */

export type Grade = 1 | 2 | 3 | 4; // Again, Hard, Good, Easy

export interface ReviewLog {
  at: number; // epoch ms
  grade: Grade;
  elapsed: number; // days since previous review
}

export interface SrsCard {
  id: string;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  correct: number;
  incorrect: number;
  firstSeen: number;
  lastReview: number;
  due: number;
  history: ReviewLog[];
}

const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5;
const FACTOR = 19 / 81;
export const TARGET_RETENTION = 0.9;
const DAY = 86_400_000;
const MAX_INTERVAL = 365;

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

export function retrievability(elapsedDays: number, stability: number): number {
  return Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY);
}

function nextInterval(stability: number): number {
  const i = (stability / FACTOR) * (Math.pow(TARGET_RETENTION, 1 / DECAY) - 1);
  return clamp(Math.round(i), 1, MAX_INTERVAL);
}

const initStability = (g: Grade) => W[g - 1];
const initDifficulty = (g: Grade) => clamp(W[4] - (g - 3) * W[5], 1, 10);

function nextDifficulty(d: number, g: Grade): number {
  const next = d - W[6] * (g - 3);
  return clamp(W[7] * initDifficulty(3) + (1 - W[7]) * next, 1, 10);
}

function recallStability(d: number, s: number, r: number, g: Grade): number {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (1 + Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * hard * easy);
}

function forgetStability(d: number, s: number, r: number): number {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
}

export function newCard(id: string, now = Date.now()): SrsCard {
  return { id, stability: 0, difficulty: 0, reps: 0, lapses: 0, correct: 0, incorrect: 0, firstSeen: now, lastReview: 0, due: now, history: [] };
}

/** Apply a review and return the updated card. Pure function. */
export function review(card: SrsCard, grade: Grade, now = Date.now()): SrsCard {
  const c: SrsCard = { ...card, history: [...card.history] };
  const elapsed = c.lastReview ? Math.max(0, (now - c.lastReview) / DAY) : 0;

  if (c.reps === 0) {
    c.stability = initStability(grade);
    c.difficulty = initDifficulty(grade);
  } else {
    const r = retrievability(elapsed, c.stability);
    c.difficulty = nextDifficulty(c.difficulty, grade);
    c.stability = grade === 1 ? forgetStability(c.difficulty, c.stability, r) : recallStability(c.difficulty, c.stability, r, grade);
  }

  c.reps += 1;
  if (grade === 1) {
    c.lapses += c.reps > 1 ? 1 : 0;
    c.incorrect += 1;
  } else c.correct += 1;

  // Failed cards come back in the same session window (10 min); others by interval.
  const intervalMs = grade === 1 ? 10 * 60_000 : nextInterval(c.stability) * DAY;
  c.lastReview = now;
  c.due = now + intervalMs;
  c.history.push({ at: now, grade, elapsed: Math.round(elapsed * 100) / 100 });
  if (c.history.length > 40) c.history.splice(0, c.history.length - 40);
  return c;
}

/** Preview the interval (days) each grade would produce — shown on review buttons. */
export function previewIntervals(card: SrsCard, now = Date.now()): Record<Grade, number> {
  const out = {} as Record<Grade, number>;
  for (const g of [1, 2, 3, 4] as Grade[]) {
    const n = review(card, g, now);
    out[g] = (n.due - now) / DAY;
  }
  return out;
}

export type Mastery = "new" | "learning" | "familiar" | "mastered";

export function mastery(card: SrsCard | undefined): Mastery {
  if (!card || card.reps === 0) return "new";
  if (card.stability >= 21) return "mastered";
  if (card.stability >= 4) return "familiar";
  return "learning";
}

export const isDue = (card: SrsCard, now = Date.now()) => card.reps > 0 && card.due <= now;
