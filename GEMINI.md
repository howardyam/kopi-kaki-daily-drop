# GEMINI.md: AI rules for Kopi Kaki Daily Drop

Read this file and `PRD.md` before doing anything.

## 1. Where files go
- Save **every** file (code, plans, notes, logs, docs) inside this project folder:
  `C:\Users\howardyam1031\Downloads\KopiKakiDailyDrop`
- **Never** save project files in `~/.gemini/...` (for example the `brain` folder). Howard can't track them there and they get lost.

## 2. Keep it simple
- Use plain, direct words. No fancy terms.
- Pick the simplest solution that meets the rule. Don't over-build.
- No new libraries without asking Howard first.
- If something is unclear, ask. Don't guess.
- Design: no eyebrow labels (small text above headings), no purple gradients, nothing that looks AI-generated.

## 3. How we work (every stage)
**plan → build → test → validate checklist → iterate → deploy**
1. **Plan:** say what you will do, and agree on it with Howard.
2. **Build:** do only what was agreed.
3. **Test:** run `npm run test` and `npm run build`. Both must pass.
4. **Validate:** tick the matching items in the `PRD.md` §7 checklist. Run the `TESTING.md` human checks for this stage **and all earlier stages**, and add a row to its run log.
5. **Iterate:** fix what failed and test again.
6. Stop at every 👤 line in `PRD.md` and wait for Howard's OK.

## 4. Project facts
- Stack: Vue 3 + TypeScript + Vite + Vitest. Progress is saved in `localStorage`. No backend.
- Mobile-first. Must work with keyboard only and with a screen reader (R6).
- Business rules are R1–R15 in `PRD.md`. Put the rule number in tests and in short code comments.

## 5. Code rules
- Keep business logic (time, sets, points, streak, tiers, config check) in plain TS files, separate from Vue components.
- Logic files never read the clock or `localStorage` directly. Pass in `now` and the data.
- All campaign values come from `src/config/campaign.json`. Never hard-code them in components.
- **Never write Set 4 questions.** That content must come from the client.
- Keep all customer-facing text in one file. Never use the word "gamification" in it (R12).
- Tiers are always sorted by `minPoints` in code. Never trust the JSON order.

## 6. Git
- Repo (private): `https://github.com/howardyam/kopi-kaki-daily-drop`
- Small, meaningful commits, for example `feat(scoring): R7/R9 daily points`. Never squash.
- Never commit the brief PDF or `Handover.md` (confidential).
- After each stage commit, push to `origin main` right away. Howard handles Vercel deploy.
- Before any push, these must pass: `npm ci`, `npm run type-check`, `npm run test`, `npm run build`. Also check that file name case matches imports (Vercel runs on Linux).

## 7. AI log
- Record **every prompt** Howard types, word for word, in the `All prompts (raw log)` section of `AI_LOG.md` as we go, so we can review and pick the top 3–5 in the Docs stage.
- Update the rest of `AI_LOG.md` at the end of every stage:
  - things the AI got wrong: what, how it was noticed, the fix
  - things Howard wrote or checked by hand
  - time log (start and stop of each stage)
- Mark any entry the AI writes as `[DRAFT]` until Howard confirms it.
