# Kopi Kaki Daily Drop

A mobile-first daily coffee trivia web app for Kopi Kaki (1–30 December 2026, Malaysia Time `Asia/Kuala\_Lumpur`, UTC+8). Progress is saved in the browser (`localStorage`), with no backend required.

\---

## Try it right now (no setup needed)

* **Live site:** *https://kopi-kaki-daily-drop-tau.vercel.app*
* **Test any date or reset progress:** https://kopi-kaki-daily-drop-tau.vercel.app?debug=1

\---

## Run the app on your computer (step by step)

You only need **Node.js (version 20 or newer)** installed.

### 1\. Check if Node.js is installed

Open a terminal (**Windows:** PowerShell or Command Prompt · **Mac:** Terminal) and run:

```bash
node -v
```

If you see `v20...` or higher, you are ready. If not, install the LTS version from [nodejs.org](https://nodejs.org/).

### 2\. Download the project and open its folder

```bash
git clone https://github.com/howardyam/kopi-kaki-daily-drop.git
cd kopi-kaki-daily-drop
```

### 3\. Install the required packages (first time only)

```bash
npm ci
```

Wait for it to finish (usually 10–30 seconds).

### 4\. Start the app

```bash
npm run dev
```

You will see a local address printed in the terminal, usually:

* Normal mode: `http://localhost:5173/`
* Debug mode (test any date \& reset): `http://localhost:5173/?debug=1`

Open that link in your browser (or resize the browser window to phone width, e.g. `375px`).
To stop the server later, press `Ctrl + C` in the terminal.

\---

## Run the automated tests

In the same project folder, run:

```bash
npm run test
```

**What passing looks like:** you should see `Test Files 10 passed (10)` and `Tests 38 passed (38)` in green. These tests check Malaysia time midnight switches, Set 4 → Set 1 fallback, points \& streak multipliers, reward tiers (including never losing a tier), the 20-second timer, browser storage recovery, and the banned-word check (R12).

### Other useful commands

|Command|Plain-English meaning|
|-|-|
|`npm run type-check`|Checks all TypeScript \& Vue files for code errors (should finish with no errors)|
|`npm run build`|Builds the final production files into the `dist/` folder (same step Vercel runs)|
|`npm run preview`|Lets you open the built `dist/` version locally before deploying|

\---

## Where everything lives

* `src/config/campaign.json` — All campaign dates, questions, and reward tiers (never hardcoded in screens).
* `src/domain/` — Plain TypeScript files for all business rules (time, sets, points, streak, tiers, timer) plus their unit tests (`\*.test.ts`).
* `src/storage/progressStore.ts` — Saves and loads progress safely from browser storage.
* `src/composables/` — Connects the rules and clock (including `?debug=1`) to the screens.
* `src/components/` — Mobile screens (Not started, Ready, Question, Results, Already played, Ended, Debug panel).
* `src/copy.ts` — All customer-facing text in one place.

## Project documents

* [AI\_LOG.md](./AI_LOG.md) — Part B: AI tools, verbatim prompts, mistakes caught, manual checks, and time log
* [PLAN.md](./PLAN.md) — Part C: Production delivery plan (10 Nov → 1 Dec launch) and Part A assumptions
* [GEMINI.md](./GEMINI.md) — AI rules and workflow guidelines (Part B #5)
* [PRD.md](./PRD.md) \& [TESTING.md](./TESTING.md) — Requirements checklist, edge cases, and stacked manual test log

