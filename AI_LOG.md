# AI Log — Kopi Kaki Daily Drop (Part B)

## 1\. AI tools used

* **Antigravity CLI:** brief breakdown, planning (`GEMINI.md`, `PRD.md`, `TESTING.md`), TypeScript domain logic, Vitest unit tests, Vue 3 screens, Playwright Day 1–30 QA verification, and docs.
* **Google Stitch:** generating the mobile-first (375px) warm Malaysian kopitiam design system and 7 screen layouts (`stitch\_kopi\_kaki\_daily\_drop/`) within the 4-hour budget.

## 2\. Most important prompts (word for word)

1. **Brief audit — listing main tasks \& notes** *(before building)*

> "ok so here's the plan i need you to see the information i pasted to you first, then listed out the main tasks, important notes to take ( like for example what file needed and logs all those)"



*Why it mattered:* Helped me quickly understand the whole project right after reading the brief and spot small details and bugs I might have missed.



2. **Pushing back on over-engineering**

> "ok lets not overengineer it, especially on the commits i think might be too much for 22 commits ,def can scope it down and for the ai logs i think can do it like save and update an md file saving under this project /KopiKakiDailyDrop do not save under gemini/brain..... as might lost in context . and we can have some rules but i would like to clear things out before we even start doing the prd.md very basic stuff first. the rule is simple ,plan - built - test - validate checklist - iterate - deploy simple no need too complex workflow right now as there's gonna be too much files and context here and there."



*Why it mattered:* AI often defaults to complex plans; asking it not to over-engineer lets me compare both options and keep the workflow lean.



3. **Simple, plain words (no jargon) + checklist \& edge cases before code**

> "ok i think for certain part like 1,2,3 the terms are too hard to understand use simple jargons so that the admin Ms Lynn would understand what's the exact issue"



*Why it mattered:* Asking for plain, simple language helps non-technical readers (like Ms. Lynn on the clarification email) understand immediately, and helps me verify why and how the AI built each part.



## 3\. What the AI got wrong \& how it was fixed

1. **Over-engineered the initial plan (\~22 commits) and wrote heavy jargon** (including an overly technical first draft of the email to Ms. Lynn and `PLAN.md`). *Noticed:* read the drafts from a non-technical perspective. *Fix:* cut to \~7 commits, locked a simple loop, and added a plain-language rule in `GEMINI.md`.
2. **Saved drafts in `\\\~/.gemini/.../brain/` instead of the repo.** *Noticed:* spotted the file paths twice. *Fix:* added Rule #1 in `GEMINI.md` requiring every file to live inside the project folder.
3. **Quiz keyboard focus issues:** first relied only on `Tab` (caught during manual `T4.2` testing), then `watch(..., { immediate: true })` tried to focus Q1 before `<Transition mode="out-in">` mounted it (caught by live Playwright keyboard test). *Fix:* added arrow-key roving focus and moved Q1 initial focus into `onMounted()`.



## 4\. Deliberately written or checked by hand

* **Client clarification email (Ms. Lynn):** audited the brief and JSON first, flagged all 4 planted config bugs, simplified the email wording for a non-technical reader, and got confirmed decisions instead of guessing.
* **Expected-value verification:** verified points (`0`, `35`, `52`, `70`, `30`), streak reset, tier thresholds, and MYT midnight boundaries before approving Stage 3 code; ran `npm run test` locally.
* **Stacked human QA (`TESTING.md`):** tested live screens on mobile width, keyboard-only, Windows Narrator (confirming polite 10s/5s/timeout announcements without per-second spam), mid-quiz reload/timeout, multi-tab \& private browsing, and reviewed the Day 1–30 and live Vercel MP4 recordings.



## 5\. Rules file

* Committed at [`GEMINI.md`](./GEMINI.md) (file paths, simplicity \& design rules, pure domain separation, R1–R15 rules, stacked `TESTING.md` checks, git/Vercel readiness, and live prompt logging).



## 6\. Time log (honest working time)

|Stage|Window|Mins|
|-|-|-|
|Pre-work: Brief audit \& client email to Ms. Lynn|*(earlier session)*|\~25–30|
|0 Setup \& planning|21:36–22:10|34|
|1 Interface flow \& Stitch|22:12–22:37|25|
|2 Skeleton|22:37–22:44|7|
|3 Logic \& unit tests|22:44–22:50|6|
|4 Screens \& manual QA|22:50–23:22|32|
|5 Debug panel \& Day 1–30 QA|23:22–00:12|50|
|6 Docs (`README`, `AI\_LOG`, `PLAN`)|00:12–01:06|54|
|7 Deploy, Q1 focus fix \& live QA|01:06–01:32|26|
|**Honest total time**||**\~259–264 min (\~4h 20m)**|



