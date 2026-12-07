# Turkish Academy

An interactive Turkish course from A0 to C2 (all six CEFR levels complete) with an Arabic (RTL), English or Turkish interface. Turkish is always the language being learned.

**▶ Try it live: https://mo-badawi.github.io/turkish-academy/**

The live site is `index.html` in this repository — the whole app built into one self-contained file (`npm run build:single`, then copy `dist/turkish-academy.html` to `index.html`). Accounts and progress sync through Supabase (see below); guests keep their progress in the browser.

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

## Accounts and cloud sync (Supabase)

Without configuration, accounts live only in the browser (salted SHA-256 hashes in localStorage). With a Supabase project connected:

- sign-up with email confirmation, log in, forgot/reset password, delete account (Settings);
- progress is one JSON document per learner in `learner_state`, uploaded 1.5 s after each change, when the tab is hidden and when the connection returns; downloaded at start-up and when the tab becomes visible. If two devices changed things, the most recent copy wins;
- the app always works from its local copy, so lessons keep working offline;
- progress of a guest who creates an account, and of an account made on the device before sync existed, moves into the cloud account;
- row-level security: a signed-in user can read and write only their own rows; the public key alone reads nothing.

Setup:

1. Create a project at supabase.com.
2. SQL Editor → paste `supabase/schema.sql` → Run (safe to run again).
3. Authentication → URL Configuration: set **Site URL** to the site (e.g. `https://<user>.github.io/turkish-academy/`) and add the same URL followed by `**` to **Redirect URLs**.
4. Put the Project URL and the **anon / publishable** key in `src/lib/cloud-config.ts` (both are public by design). Never use the `service_role` / secret key in the app.
   Once email sending works, set `EMAIL_SENDING` there to `true` to show the "Forgot your password?" link.
5. Rebuild (`npm run build:single`, copy `dist/turkish-academy.html` to `index.html`).

Supabase's built-in email sender is for testing only and allows very few emails per hour. Before real users sign up, add your own SMTP provider (Authentication → Emails → SMTP settings), or confirmation and reset emails will stop arriving.

**Current state of the live project:** SMTP is not working yet, so "Confirm email" is turned off (sign-up is instant) and the "Forgot your password?" link is hidden. When the SMTP password is fixed: turn "Confirm email" back on (Authentication → Sign In / Providers → Email) and set `EMAIL_SENDING = true`.

End-to-end tests for this flow were run against a local Supabase (`supabase start`): sign-up and confirmation, second device, offline and reconnect, password reset, guest and local-account migration, account deletion and the security rules.

## Honest limitations / future integrations

- **Audio** uses the browser's speech synthesis (tr-TR voice). If the device has no Turkish voice, the app says so. Recorded native audio or a cloud TTS service would be a future upgrade.
- **Pronunciation**: the app records you and plays it back for comparison. If the browser supports speech recognition, it also compares the transcript with the target text. That only shows whether the words were recognised; it is not a pronunciation score.
- **Writing** auto-checks only look for the target structures. A model answer is shown alongside.
- The placement test and final exams reuse items from the checkpoints; a larger item bank is planned.
- Level badges are a personal record, not an official qualification (see the TYS / TÖMER note in the oral-exam scenario).
