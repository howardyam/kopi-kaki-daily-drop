# AI_LOG.md

> Working log. Updated at the end of every stage. Trimmed to 1 page in Stage 6.

## Tools
- Antigravity CLI (Claude Opus model): planning, PRD/rules drafting, code, tests.

## Key prompts (word for word)
1. **Planning kickoff** (Stage 0) `[DRAFT]`
   > Read @[Handover.md] completely before doing anything. Do NOT scaffold the repo or write application code yet. Let's start in planning mode so I can keep this within the 4-hour budget and maintain a clean commit history and AI_LOG.md: 1. Recommend whether we should build in Vue 3 + TypeScript (preferred by the brief) or React + TypeScript, factoring in speed, testability (Vitest), and the 20-minute live-change interview round. 2. Propose a lean folder architecture separating pure business logic (Malaysia timezone utilities, config validator/sanitizer, scoring/streak/tier engine, state persistence) from UI components. 3. Propose a 4-hour milestone and git commit plan (including when we pause to record verbatim prompts and caught issues for AI_LOG.md). 4. Once I approve the plan, our very first file will be GEMINI.md (to serve as both our live coding rules and the Part B #5 repo artifact).

   *Why it mattered:* forced a read of all context and a plan before any code.

2. **Checklist + edge cases in the PRD** (Stage 0) `[DRAFT]`
   > ok its clear right now lets move on , so for the prd.md other than the necessary stuff mentioned from the handover i need you to think ahead of one thing, checklist and edge cases , when I said checklist what I mean is checlist from stage 0 setup till the last stage , this need to be done so that i can double check and loop me inside so that things are on the right track, 2nd, for the edge cases this is more on the edge cases later when we planning and discuss on the interface flow ( wireframe , animation , user behavior) before we even start doing the coding , this is to make sure that during the development every edge case can be tested and fixed ahead, and also I give you some rules here , make sure that dont overcomplicated everything like in the word you choose or even the solution , we keep it simple and direct

   *Why it mattered:* gave a stage-by-stage checklist with sign-off points, and made sure edge cases are listed before coding.

## What the AI got wrong
1. `[DRAFT]` **Over-built the first plan.** It proposed about 22 commits and a heavy process for a 4-hour task.
   *Noticed:* Howard read the plan and saw it was too much. *Fix:* cut it to about 7 commits and one simple loop (plan → build → test → validate → iterate → deploy).
2. `[DRAFT]` **Saved plan/PRD drafts in the AI tool's own folder** (`~/.gemini/.../brain/`) instead of the project, so they were easy to lose.
   *Noticed:* Howard saw the file paths. *Fix:* added a rule at the top of `GEMINI.md`: every file is saved in the project folder.

## Checked or written by hand
- (to fill in, e.g. expected numbers for the points/streak/tier tests)

## Rules file
- `GEMINI.md` (committed in the repo)

## Time log
| Stage | Start | End | Mins |
|---|---|---|---|
| 0 Setup (planning) | 21:36 | 22:10 | 34 |
