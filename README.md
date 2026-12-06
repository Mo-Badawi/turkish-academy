# Turkish Academy

An interactive Turkish course from A0 to C2 (all six CEFR levels complete) with an Arabic (RTL), English or Turkish interface. Turkish is always the language being learned.

**▶ Try it live: https://mo-badawi.github.io/turkish-academy/**

The live site is `index.html` in this repository — the whole app built into one self-contained file (`npm run build:single`, then copy `dist/turkish-academy.html` to `index.html`). Progress is saved in your browser only.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
npm test           # curriculum integrity + morphology + FSRS + progression checks
```

Requires Node 20+ (tests use Node's built-in TypeScript stripping, Node 22.6+).

## What's inside

| Area | Where |
|---|---|
| Curriculum: 6 levels, 24 units (one Turkish city each), 70 lessons, 24 checkpoints, 6 final exams, reading tests, writing tasks | `src/content/lessons/*`, `curriculum.ts`, `tests*.ts` |
| 862 words A1–C2 (emoji picture, AR/EN gloss, example, notes) | `src/content/vocabulary*.ts` |
| 75 grammar topics, 23 real-life scenarios, achievements | `grammar.ts`, `scenarios.ts`, `achievements.ts` |
| Exercise engine (choice, listen, match, fill, arrange, translate, type/dictation, suffix building, dialogue, speak) | `src/components/exercises/*`, `components/lesson/Player.tsx` |
| Vowel harmony / suffix engine (used by the Harmony Lab) | `src/lib/turkish.ts` |
| FSRS-inspired spaced repetition | `src/lib/fsrs.ts` |
| Assessment-gated progression, analytics | `src/lib/progress.ts` |
| State (zustand + localStorage), achievements, XP, streaks | `src/lib/store.ts` |
| UI strings (en/ar/tr, type-checked to match) | `src/i18n/*` |

Progression: lessons unlock in order; a unit's checkpoint (70%) unlocks the next destination; all of a level's checkpoints unlock its final (80%), and passing a final opens the next level. The placement test (up to 59 items, A1–C2) credits units in order when each unit's items reach 75%, and stops as soon as a unit falls below that. A lesson counts as complete at ≥60% first-try accuracy.

## Honest limitations / future integrations

- **Accounts & sync**: accounts are local to the browser (salted SHA-256 hashes in localStorage). Supabase sync is designed but not connected; see `supabase/schema.sql`. Implement an adapter in `src/lib/storage.ts`.
- **Audio** uses the browser's speech synthesis (tr-TR voice). If the device has no Turkish voice, the app says so. Recorded native audio or a cloud TTS service would be a future upgrade.
- **Pronunciation**: the app records you and plays it back for comparison. If the browser supports speech recognition, it also compares the transcript with the target text. That only shows whether the words were recognised; it is not a pronunciation score.
- **Writing** auto-checks only look for the target structures. A model answer is shown alongside.
- The placement test and final exams reuse items from the checkpoints; a larger item bank is planned.
- Level badges are a personal record, not an official qualification (see the TYS / TÖMER note in the oral-exam scenario).
