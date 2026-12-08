# AI Log — Kopi Kaki Daily Drop (Part B)

## 1. AI tools used
- **Antigravity CLI:** planning, `GEMINI.md` / `PRD.md` / `TESTING.md`, TypeScript domain logic, Vitest tests, Vue 3 screens, Playwright Day 1–30 QA verification, and docs.
- **Google Stitch:** generating the mobile-first (375px) warm Malaysian kopitiam design system and 7 screen layouts (`stitch_kopi_kaki_daily_drop/`) within the 4-hour budget.

## 2. Most important prompts (word for word)

1. **Architecture & rules before code**
   > Read @[Handover.md]  completely before doing anything. Do NOT scaffold the repo or write application code yet. Let's start in planning mode so I can keep this within the 4-hour budget and maintain a clean commit history and AI_LOG.md: 1. Recommend whether we should build in Vue 3 + TypeScript (preferred by the brief) or React + TypeScript, factoring in speed, testability (Vitest), and the 20-minute live-change interview round. 2. Propose a lean folder architecture separating pure business logic (Malaysia timezone utilities, config validator/sanitizer, scoring/streak/tier engine, state persistence) from UI components. 3. Propose a 4-hour milestone and git commit plan (including when we pause to record verbatim prompts and caught issues for AI_LOG.md). 4. Once I approve the plan, our very first file will be GEMINI.md (to serve as both our live coding rules and the Part B #5 repo artifact).

   *Why it mattered:* Locked clean separation between pure TS rules and Vue UI before any code was written.

2. **Enforcing project-local files in `GEMINI.md`**
   > ok once again do not save the file in like " ~/.gemini/antigravity-cli/brain/75b5d7ed-3140-4a2a-9d79-1306f545a14a/" you need save it in C:\Users\howardyam1031\Downloads\KopiKakiDailyDrop write it in your gemini.md

   *Why it mattered:* Stopped the AI from scattering drafts in a hidden folder by locking Rule #1 in `GEMINI.md`.

3. **Keyboard arrow-key UX catch & Day 1–30 test steps**
   > I have done the testing and record the pass status in testing.md i think few thing before commit ,where the tab + enter is ok just tab if i keep pressing tab it wont like stay within the option but it will move the focus to other stuff , possible to have like a up down left right keyboard key in with enter much more better ux and also i think for next stage need to include like detail from day 1 to day 30 testing steps update in testing.md i will do another round of testing then if everything's ok only then i will ask you to comit and push

   *Why it mattered:* Turned a manual keyboard testing catch into wrapping arrow-key navigation across 2- and 3-option questions plus a full 30-day QA schedule.

4. **End-to-end Day 1–30 browser recording**
   > just curious if you can do the manual testing from day 1 to day 30 and record down the whole process export as mp4 i will check it

   *Why it mattered:* Verified all 30 days, all 6 Set 4 → Set 1 fallbacks, and edge cases in a real browser — and surfaced a missing `/favicon.ico` 404 console error.

## 3. What the AI got wrong & how it was fixed
1. **Over-engineered the initial plan (~22 commits).** *Noticed:* reviewed against the 4-hour budget. *Fix:* cut to ~7 commits and one simple loop (`plan → build → test → validate → iterate → deploy`).
2. **Saved drafts in `~/.gemini/.../brain/` instead of the repo.** *Noticed:* spotted the paths twice. *Fix:* added Rule #1 in `GEMINI.md`.
3. **Used `node:fs` in `src/copy.test.ts` without `@types/node`.** *Noticed:* Vitest passed, but `vue-tsc` / `npm run build` failed. *Fix:* switched to Vite's `import.meta.glob(..., { query: '?raw' })` with zero extra packages.
4. **Quiz keyboard focus only used `Tab`**, jumping out of options into browser chrome. *Noticed:* manual keyboard testing (`T4.2`/`T4.6`). *Fix:* added `ArrowUp`/`Down`/`Left`/`Right` roving focus inside options while keeping `Tab` + `Enter`.

## 4. Deliberately written or checked by hand
- **Client clarification email (Ms. Lynn):** audited the brief and JSON first, flagged all 4 planted config bugs, and got confirmed answers instead of guessing.
- **Expected-value verification:** verified points (`0`, `35`, `52`, `70`, `30`), streak reset, tier thresholds, and MYT midnight boundaries before approving Stage 3 code; ran `npm run test` locally.
- **Stacked human QA (`TESTING.md`):** tested live screens on mobile width, keyboard-only, Windows Narrator (confirming polite 10s/5s/timeout announcements without per-second spam), mid-quiz reload/timeout, multi-tab & private browsing, and reviewed the Day 1–30 MP4 recording.

## 5. Rules file
- Committed at [`GEMINI.md`](./GEMINI.md) (file paths, simplicity & design rules, pure domain separation, R1–R15 rules, stacked `TESTING.md` checks, git/Vercel readiness, and live prompt logging).

## 6. Time log (honest working time)
| Stage | Window | Mins |
|---|---|---|
| 0 Setup & planning | 21:36–22:10 | 34 |
| 1 Interface flow & Stitch | 22:12–22:37 | 25 |
| 2 Skeleton | 22:37–22:44 | 7 |
| 3 Logic & unit tests | 22:44–22:50 | 6 |
| 4 Screens & manual QA | 22:50–23:22 | 32 |
| 5 Debug panel & Day 1–30 QA | 23:22–00:12 | 50 |
| 6 Docs (`README`, `AI_LOG`, `PLAN`) | 00:12–01:06 | 54 |
| 7 Deploy & live verification | 01:06– | *(in progress)* |
| **Build subtotal (Stages 0–6)** | | **208 min (3h 28m)** |

*(Add earlier brief audit & client clarification email time in final Stage 7 total.)*
