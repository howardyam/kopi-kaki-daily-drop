# AI_LOG.md

> Working log. Records every prompt word for word as we go. In Stage 6 (Docs), we review this and trim it to the final 1-page `AI_LOG.md` (top 3–5 prompts + mistakes + manual checks).

## Tools
- Antigravity CLI: planning, PRD/rules drafting, code, tests.
- Google Stitch: mobile UI screens & design system (`stitch_kopi_kaki_daily_drop/`).

## All prompts (raw log, word for word)

### P1 — 21:36 (Stage 0)
> /plan Read @[Handover.md]  completely before doing anything. Do NOT scaffold the repo or write application code yet.
>
> Let's start in planning mode so I can keep this within the 4-hour budget and maintain a clean commit history and AI_LOG.md:
> 1. Recommend whether we should build in Vue 3 + TypeScript (preferred by the brief) or React + TypeScript, factoring in speed, testability (Vitest), and the 20-minute live-change interview round.
> 2. Propose a lean folder architecture separating pure business logic (Malaysia timezone utilities, config validator/sanitizer, scoring/streak/tier engine, state persistence) from UI components.
> 3. Propose a 4-hour milestone and git commit plan (including when we pause to record verbatim prompts and caught issues for AI_LOG.md).
> 4. Once I approve the plan, our very first file will be GEMINI.md (to serve as both our live coding rules and the Part B #5 repo artifact).
>
> Keep your plan concise and concrete so we can lock decisions quickly.

### P2 — 21:46 (Stage 0)
> /plan ok lets not overengineer it, especially on the commits i think might be too much for 22 commits ,def can scope it down and for the ai logs i think can do it like save and update an md file saving under this project /KopiKakiDailyDrop do not save under gemini/brain..... as might lost in context . and we can have some rules but i would like to clear things out before we even start doing the prd.md very basic stuff first. the rule is simple ,plan - built - test - validate checklist - iterate - deploy simple no need too complex workflow right now as there's gonna be too much files and context here and there. Also i think stack wise we can follow the guide, repo will do private as the guide file mentioned its confidential, i will do the deploy just make sure update to github and its able to deploy smoothly on vercel (make sure that the build will go smoothly and necessary files for deploy need to be plan and setup nicely). we will discuss furthur on this six design decisions later. no need to write anything first just pure brainstorm and come out with a very simple flow (visualize it with hierachy) how the whole plan gonna go

### P3 — 21:52 (Stage 0)
> /plan okk its clear right now lets move on , so for the prd.md other than the necessary stuff mentioned from the handover i need you to think ahead of one thing, checklist and edge cases , when I said checklist what I mean is checlist from stage 0 setup till the last stage , this need to be done so that i can double check and loop me inside so that things are on the right track, 2nd, for the edge cases this is more on the edge cases later when we planning and discuss on the interface flow ( wireframe , animation , user behavior) before we even start doing the coding , this is to make sure that during the development every edge case can be tested and fixed ahead, and also I give you some rules here , make sure that dont overcomplicated everything like in the word you choose or even the solution , we keep it simple and direct

### P4 — 21:54 (Stage 0)
> /plan ok once again do not save the file in like " ~/.gemini/antigravity-cli/brain/75b5d7ed-3140-4a2a-9d79-1306f545a14a/" you need save it in C:\Users\howardyam1031\Downloads\KopiKakiDailyDrop write it in your gemini.md

### P5 — 22:02 (Stage 0)
> /plan seems ok for the prd , and for the 2nd stage i think we will involve like google stich since the working hour is set to 4 hour (no extra time for design) and probably will need you to give detail prompt to generat the interface but rules are simple , no elements like eyebrowns , purple gradient etc that makes the interface looks like ai generate. we will discuss this more after we finish stage 1 . ok for the building phase right i think possible if you have an testing md file where each phase of implementatino of the code will need to done all the human testing also as new features added the testing will be stack for example what previous phase testing done need to redo to make sure that the lastest implementation wont add new bug to the latest testing . also i forget what will we name the github repo

### P6 — 22:08 (Stage 0)
> /plan 1 can, 2.sure , 3yes , and here's the github link https://github.com/howardyam/kopi-kaki-daily-drop.git

### P7 — 22:12 (Stage 0 → 1)
> /plan ok make sure that ai log md will record all the prompt i type in so later in  3. DOCS stage we can analyze it .after this then we go to stage 1

### P8 — 22:12 (Stage 1)
> /plan continue

### P9 — 22:25 (Stage 1)
> /plan ahh I forget edge case need to think of if user use iphon or android phone ( if this planning involve code where might caused any cross browser incompatible problem) also  Screen 1: Not started yet
>     +-----------------------------------+
>     |  Kopi Kaki Daily Drop             |
>     |                                   |
>     |  Daily Drop starts soon           |
>     |  Opens 1 Dec 2026, 12:00 AM MYT   |
>     |                                   |
>     |  Answer 3 coffee questions a day, |
>     |  build a streak, unlock rewards   |
>     |  at the counter.                  |
>     |                                   |
>     |  [ Rewards preview: 4 tiers ]     | also for first screen did you have a screen for rewards preview how does it looks like and also for edge case possible where user in middle doing test but accidentally left the screen and comeback how would it handle? also you forget to push the stage 0 to github ( update gemini.md so wont happen again)

### P10 — 22:28 (Stage 1)
> /plan yes looks good proceed and give the google stich prompts in differnt md file

### P11 — 22:36 (Stage 1 → 2)
> /plan ok approve the design file its in @[stitch_kopi_kaki_daily_drop] can commit push stage 1 update the file needed then lets move on to stage 2

### P12 — 22:38 (Stage 2)
> /plan go i will test the npm run dev later

### P13 — 22:43 (Stage 2 → 3)
> /plan i saw these Kopi Kaki Daily Drop
> Skeleton ready. Logic and screens come next. seems good can commit push and proceed to the next stage

### P14 — 22:50 (Stage 3 → 4)
> /plan ok the test i tried it passes 
>  ✓ src/config/campaign.smoke.test.ts (1 test) 10ms
>  ✓ src/storage/progressStore.test.ts (4 tests) 14ms
>  ✓ src/domain/time.test.ts (4 tests) 12ms
>  ✓ src/domain/scoring.test.ts (4 tests) 15ms
>  ✓ src/domain/campaign.test.ts (5 tests) 14ms
>  ✓ src/domain/tiers.test.ts (4 tests) 12ms
>  ✓ src/domain/session.test.ts (6 tests) 18ms
>  ✓ src/domain/streak.test.ts (5 tests) 9ms
>  ✓ src/domain/config.test.ts (4 tests) 13ms
>  ✓ src/copy.test.ts (1 test) 6ms
>
>  Test Files  10 passed (10)
>       Tests  38 passed (38)
>    Start at  22:49:35
>    Duration  3.46s (transform 1.17s, setup 0ms, collect 3.48s, tests 124ms, environment 5ms, prepare 3.80s) so commit push make sure update necessary file then proceed with next stage

### P15 — 22:55 (Stage 4)
> /plan ok i think we forgot one thing testing md like what i need to click to all those

### P16 — 23:19 (Stage 4 iterate)
> /plan I have done the testing and record the pass status in testing.md i think few thing before commit ,where the tab + enter is ok just tab if i keep pressing tab it wont like stay within the option but it will move the focus to other stuff , possible to have like a up down left right keyboard key in with enter much more better ux and also i think for next stage need to include like detail from day 1 to day 30 testing steps update in testing.md i will do another round of testing then if everything's ok only then i will ask you to comit and push

### P17 — 23:21 (Stage 4 → 5)
> /plan ok tested the latest implement for the arrow key in stage 4, all good

### P18 — 23:51 (Stage 5 QA)
> /plan just curious if you can do the manual testing from day 1 to day 30 and record down the whole process export as mp4 i will check it

### P19 — 00:05 (Stage 5 QA)
> /plan here's what i found E14, E18, E33, E34, E42
> all pass exclude e34 not sure if this the rules from the brief but i think if ady pass the day they cannot play back? and also for the debug mode in the streak days, ok so where when I was doing the testing, lets say i 5 days streak and in the next day i have one answer wrong , then next next day it still showing like 5 days streak like? is it required in the bried or ? ( but the point count is correct just the no of days streak showing)

### P20 — 00:08 (Stage 5 QA)
> /plan ahh yeah for the days streak is like this i think you can automate the test in playwright to validate also where lets say day 1 i have 3/3 correct then next day day 2 i got one wrong, when it end the days still showing 2 days steak then when go day 3 i answer and got 2/3 one answer wrong, it sowing 3 days streak and so on

### P21 — 00:11 (Stage 5 → 6)
> /plan oh wait wait i think i get it wrong for concept , nothing was wrong for the Streak when you get an answer wrong (R8) my appologies , i think for E34 — Jumping backwards to an earlier day in ?debug=1 just documents in assumptions for debug=1 nothing to do , and yeah i think stage 5 teseting is clear right now

## What the AI got wrong
1. `[DRAFT]` **Over-built the first plan.** Proposed ~22 commits and a heavy process for a 4-hour task.
   *Noticed:* Howard read the plan and saw it was too much. *Fix:* cut to ~7 commits and one simple loop (plan → build → test → validate → iterate → deploy).
2. `[DRAFT]` **Saved plan/PRD drafts in `~/.gemini/.../brain/`** instead of the project folder, even after Howard asked not to.
   *Noticed:* Howard spotted the file path twice. *Fix:* put "save every file in the project folder" as Rule #1 in `GEMINI.md`.
3. `[DRAFT]` **Forgot to push Stage 0 to GitHub** (earlier `GEMINI.md` said "don't push unless asked", which didn't match Howard's workflow).
   *Noticed:* Howard flagged it before Stage 1 finished. *Fix:* updated `GEMINI.md` §6 to push right after every stage commit.
4. `[DRAFT]` **Used `node:fs` in `copy.test.ts` without `@types/node`**, which passed Vitest but broke `vue-tsc` / `npm run build`.
   *Noticed:* caught by running `npm run type-check` before handoff. *Fix:* switched `copy.test.ts` to Vite's built-in `import.meta.glob(..., { query: '?raw' })` with zero extra packages.
5. `[DRAFT]` **Forgot to fill in exact click-by-click steps in `TESTING.md`** before handing Stage 4 over for human testing.
   *Noticed:* Howard asked where the click steps were. *Fix:* wrote exact step-by-step clicks for Stage 4 (`T4.1–T4.6`) and Stage 5 (`T5.1–T5.8`) in `TESTING.md`.
6. `[DRAFT]` **Quiz keyboard navigation relied only on `Tab`**, so pressing `Tab` past the last option jumped out of the app into browser chrome.
   *Noticed:* Howard tested `T4.2` / `T4.6` keyboard-only by hand. *Fix:* added `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` (plus `Home` / `End`) roving focus inside the answer options in `QuizScreen.vue`, while keeping `Tab` + `Enter` working too.

## Checked or written by hand
- Reviewed and verified expected numbers for points, streaks, tiers, MYT midnight boundaries, and Set 4 fallback before Stage 3 logic implementation.
- Manually checked Stage 2 app in browser (`npm run dev`).
- Ran and verified full Stage 3 test suite (`npm run test`, 38 tests) locally.
- Manually tested Stage 4 screens (`T4.1–T4.6`), including Windows Narrator (`T4.3`), mid-quiz refresh (`T4.4`), timeout (`T4.5`), and caught the keyboard arrow-key UX gap (`T4.2`/`T4.6`).
- Manually tested Stage 5 edge cases (`E14`, `E18`, `E33`, `E34`, `E42`) and reviewed the Day 1 → Day 30 Playwright QA recording.

## Rules file
- `GEMINI.md` (committed in the repo)

## Time log
| Stage | Start | End | Mins |
|---|---|---|---|
| 0 Setup (planning) | 21:36 | 22:10 | 34 |
| 1 Interface flow | 22:12 | 22:37 | 25 |
| 2 Skeleton | 22:37 | 22:44 | 7 |
| 3 Logic | 22:44 | 22:50 | 6 |
| 4 Screens | 22:50 | 23:22 | 32 |
| 5 Debug + QA | 23:22 | 00:12 | 50 |
| 6 Docs | 00:12 | | |
