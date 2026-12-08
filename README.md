# Kopi Kaki Daily Drop

Mobile-first daily coffee trivia experience for Kopi Kaki (1–30 December 2026, Malaysia Time `Asia/Kuala_Lumpur`, UTC+8). Built with Vue 3, TypeScript, Vite, and Vitest. Progress is saved in `localStorage` (no backend).

- **Live URL:** *(added on Vercel deploy in Stage 7)*
- **Debug Mode:** append `?debug=1` to the URL to set any simulated Malaysia date/time (UTC+8) and reset progress (R13).

## Quick start

Requires **Node.js >= 20**.

```bash
npm ci
npm run dev
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start local dev server (`http://localhost:5173`) |
| `npm run test` | Run all Vitest unit tests (points, streak, tiers, MYT time, config, session, storage, R12 copy guard) |
| `npm run type-check` | Run strict Vue + TypeScript check (`vue-tsc --noEmit`) |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |

## Project layout

Business logic is kept in pure TypeScript modules under `src/domain/` with no Vue, `Date.now()`, or `localStorage` dependencies — time (`nowMs`) and config are always passed in.

```text
src/
  config/campaign.json      # Client campaign config (source of truth; never hardcoded in UI)
  domain/
    rules.ts                # Scoring & multiplier constants (R4, R7, R9)
    time.ts                 # Malaysia Time (UTC+8) calendar day & boundary math (R1)
    config.ts               # Config validator, tier sorting & bad-index guard (E29–E31)
    campaign.ts             # Campaign phase, day number, Set 4 -> Set 1 fallback (R2–R4)
    scoring.ts              # Daily points, perfect bonus & streak multiplier (R7, R9)
    streak.ts               # Consecutive-day streak & display streak (R8)
    tiers.ts                # Tier progress & never-lose reward merging (R10)
    session.ts              # Timestamp-based 20s timer, reload/timeout & abandon logic (R5)
  storage/progressStore.ts  # Resilient localStorage wrapper (corrupt recovery, private-mode fallback, two-tab guard)
  composables/
    useClock.ts             # Reactive clock + ?debug=1 simulated MYT offset (R13)
    useGame.ts              # Connects domain logic + storage to reactive screen state
  copy.ts                   # All customer-facing text (guarded by R12 test)
  components/               # Mobile-first screens & accessible UI (R6)
```

## Docs in this repo

- [AI_LOG.md](./AI_LOG.md) — Part B: AI tools, verbatim prompts, AI mistakes caught, manual checks
- [PLAN.md](./PLAN.md) — Part C: Production delivery plan (10 Nov → 1 Dec launch) & Part A assumptions
- [GEMINI.md](./GEMINI.md) — AI rules and workflow guidelines (Part B #5)
- [PRD.md](./PRD.md) & [TESTING.md](./TESTING.md) — Requirements checklist, edge cases, and stacked manual test log
