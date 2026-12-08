# PRD: Kopi Kaki Daily Drop

## 1. Goal
A mobile-first web page where customers answer 3 coffee questions a day during December 2026. They earn points, build a streak and unlock rewards. There is no backend; progress is saved in the browser.

## 2. Stack and limits
- Vue 3 + TypeScript + Vite + Vitest. Progress is saved in `localStorage`.
- About 4 hours of work. Report the real total time.
- Private GitHub repo: `https://github.com/howardyam/kopi-kaki-daily-drop`. Howard deploys it on Vercel.
- Keep it simple: no extra libraries unless we agree first.

## 3. Rules (from the brief)
| # | Rule |
|---|---|
| R1 | A day is a calendar day in Malaysia time (UTC+8), whatever the phone's timezone. |
| R2 | Before start: show when it starts. After end: show it ended + final points. No play outside the campaign. |
| R3 | One play per day. After playing, show when the next Drop opens (midnight MYT). |
| R4 | Day N uses set `((N − 1) mod 5) + 1`. Day 1 = start date. |
| R5 | One question at a time, 20s timer each. Time out = wrong. |
| R6 | Fully usable with keyboard only and with a screen reader. |
| R7 | 10 pts per correct answer + 5 bonus for 3/3 (max 35). |
| R8 | Streak = consecutive days played, including today. A missed day resets the next play to 1. |
| R9 | ×1.5 at streak ≥ 3, ×2 at streak ≥ 7, on the day's total. Round down. |
| R10 | Tiers come from config, based on total points. Never lost. Show progress to the next tier. |
| R11 | Results show: today's points (correct, bonus, multiplier), streak, total, tier, rewards, progress to next. |
| R12 | Never use the word "gamification" in customer text. |
| R13 | `?debug=1` shows a panel to set the date/time (MYT) and reset progress. |
| R14 | Automated tests for points, streak and tiers. |
| R15 | Deployed to a public URL. |

## 4. Client decisions (confirmed by Ms. Lynn)
1. **Set 4 missing:** don't write our own questions. Days 4, 9, 14, 19, 24 and 29 use Set 1. Adding Set 4 to the JSON later must work with no code change.
2. **Flat white answer:** `correctIndex` changes from 3 to 1 ("Australia or New Zealand"). Still guard against bad indexes.
3. **Tiers:** Kopi Kaki 50 → Silver 200 → Gold 400 → Kopi Legend 600. Always sort them in code.
4. **End date:** 30 Dec 2026 is correct (1–30 Dec).

## 5. Screens & animations
1. **Not started yet**: start date/time + inline list of all 4 reward tiers (no separate rewards screen)
2. **Ready to play**: today's Drop (Day N/30), current streak, total points, Start button, next reward progress bar
3. **Question**: question, native option buttons (2 or 3), 20s timer bar, then feedback (icon + text, not colour alone) and explicit "Next" button
4. **Results**: everything in R11 + next Drop time (or final-day message on 30 Dec)
5. **Already played today**: same summary card as Results + next Drop time
6. **Campaign ended**: final points, final tier, all unlocked rewards
7. **Debug panel** (only with `?debug=1`): collapsible bottom bar, clearly labelled Malaysia Time (UTC+8)

**Animations:** quick screen fade (150ms), smooth timer bar width + amber (<10s) / red (<5s), instant answer feedback (no bounce/confetti), smooth tier progress fill (300ms). All disabled under `prefers-reduced-motion: reduce`.

## 6. Out of scope
Backend, login, leaderboard, sharing, translations, writing Set 4 questions.

---

## 7. Checklist (Howard checks every 👤 line before we move on)

### Stage 0: Setup
- [x] `git init`; `.gitignore` excludes the PDF, `Handover.md`, `node_modules` and `dist`
- [x] `GEMINI.md` written (short AI rules + the loop: plan → build → test → validate → iterate → deploy)
- [x] `PRD.md` saved in the project
- [x] `AI_LOG.md` created in the project root
- [x] `TESTING.md` created (stacked human checks + run log)
- [x] 👤 Howard approves GEMINI.md + PRD.md
- [x] GitHub remote added
- [x] Commit 1

### Stage 1: Interface flow (no code)
- [x] Wireframe for each screen in §5 (simple text/boxes)
- [x] User flow: open page → play → results → come back tomorrow
- [x] Animations agreed (small, and switched off for reduced-motion users)
- [x] The 6 parked design decisions settled
- [x] Every "TBD" in the edge case table (§8) decided
- [x] Google Stitch prompts written in `STITCH_PROMPTS.md`, one per screen. Design rule: no eyebrow labels, no purple gradients, nothing that looks AI-generated
- [x] 👤 Howard approves designs from Stitch (`stitch_kopi_kaki_daily_drop/`, flow + edge cases already approved)
- [x] AI_LOG.md updated

### Stage 2: Skeleton
- [x] Vue + TS + Vitest scaffold, demo code removed
- [x] `campaign.json` added with the client fixes
- [x] `npm run build` and `npm run test` pass
- [x] 👤 Howard sees the blank app run locally
- [x] Commit 2

### Stage 3: Loop A, Logic (time, sets, points, streak, tiers, config check)
- [x] Plan: Howard agrees the test cases first (expected numbers)
- [x] Build the logic
- [x] Tests pass
- [x] TESTING.md checks T2–T3 run and logged
- [x] 👤 Howard reviews tests + results
- [x] AI_LOG.md updated → Commit 3

### Stage 4: Loop B, Screens
- [x] Plan: matches the Stage 1 wireframes
- [x] Build all screens + timer
- [x] Tests still pass; build passes
- [x] TESTING.md checks T2–T4 run and logged (phone size, keyboard, screen reader)
- [x] 👤 Howard tries it on his phone
- [x] AI_LOG.md updated → Commit 4

### Stage 5: Loop C, Debug panel + full run
- [x] Debug panel: set MYT date/time, reset progress
- [x] TESTING.md checks T2–T5 run and logged (covers every edge case in §8)
- [x] Fix anything found (iterate)
- [x] 👤 Howard runs the full check himself
- [x] AI_LOG.md updated → Commit 5 (+ fix commit if needed)

### Stage 6: Docs
- [x] README.md: how to run, test and build
- [x] AI_LOG.md trimmed to 1 page (tools, 3–5 prompts word for word, 3+ AI mistakes, things checked by hand, GEMINI.md)
- [x] PLAN.md (max 2 pages): work breakdown, timeline, AI agents, top 5 risks, assumptions, client message (<150 words)
- [x] 👤 Howard reviews all three
- [x] Commit 6

### Stage 7: Ready to deploy
- [x] Clean install works: `npm ci`
- [x] `npm run type-check`, `npm run test` and `npm run build` all pass
- [x] Lockfile committed; Node version set in `package.json` (`engines`)
- [x] File name case matches imports (Windows is lenient, Vercel's Linux is not)
- [x] `npm run preview` → `?debug=1` works on the built version
- [x] Pushed to the private GitHub repo
- [x] 👤 Howard deploys on Vercel (`https://kopi-kaki-daily-drop-tau.vercel.app/`) and checks the live URL + `?debug=1`
- [x] Total time recorded → Commit 7

---

## 8. Edge cases (filled in during Stage 1, tested in Stages 3–5)

How tested: **U** = unit test, **M** = manual check. Human check steps and results live in `TESTING.md`.

### Time and campaign window
| # | Case | Expected | How |
|---|---|---|---|
| E1 | Phone set to another timezone (e.g. London) | Still uses the Malaysia day | U |
| E2 | 23:59:59 → 00:00:00 MYT | Day changes exactly at midnight MYT | U |
| E3 | 30 Nov 23:59 MYT | "Starts 1 Dec" screen, no play | U+M |
| E4 | 1 Dec 00:00 MYT | Playable, Day 1, Set 1 | U+M |
| E5 | 30 Dec after playing | No "next Drop" message; say it was the last Drop | M |
| E6 | 31 Dec 00:00 MYT | Ended screen + final points | U+M |
| E7 | Page left open past midnight | Screen updates to the new day without a refresh | M |

### Question sets
| # | Case | Expected | How |
|---|---|---|---|
| E8 | Days 4/9/14/19/24/29 | Use Set 1; streak not affected | U |
| E9 | Day 30 | Set 5 | U |
| E10 | Set 4 added to JSON later | Used with no code change | U |

### Playing and timer
| # | Case | Expected | How |
|---|---|---|---|
| E11 | Timer runs out | Counts as wrong, show the right answer, "Next" button | U+M |
| E12 | Refresh during a question | Timer keeps going, does not restart | M |
| E13 | Phone sleeps / app in background | Time still counts | M |
| E14 | Leaves mid-quiz, comes back next day | Auto-finish unfinished quiz (0 for unanswered), save to original day (counts for streak), today opens fresh | U |
| E15 | Double tap on an answer | Buttons lock right away; counts once | M |
| E16 | Taps an answer at the same moment the timer ends | First lock wins: `remainingMs > 0` accepts answer, `<= 0` times out | U |
| E17 | Question with 2 options (Set 3 Q1) | Shows fine; keyboard works | M |
| E18 | Two tabs open at once | Sync via `storage` event; check storage before saving so today is never double-counted | M |
| E42 | Leaves mid-quiz, comes back same day | <20s: resumes same question & time left; >=20s: only that question times out and waits for "Next" (next question timer does not start until Next); on feedback screen: stays on feedback | U+M |

### Points and streak
| # | Case | Expected | How |
|---|---|---|---|
| E19 | 0 out of 3 correct | 0 pts, but the day counts toward the streak | U |
| E20 | 3/3 at streak 1 / 3 / 7 | 35 / 52 / 70 | U |
| E21 | 2/3 at streak 3 | floor(20 × 1.5) = 30 | U |
| E22 | Misses a day | Next play is streak 1 | U |
| E23 | Home screen before today's play | Shows the streak still alive if played yesterday, else 0 | U |

### Tiers and rewards
| # | Case | Expected | How |
|---|---|---|---|
| E24 | 0–49 pts | "No tier yet" + pts needed for Kopi Kaki | U |
| E25 | Exactly 50 / 200 / 400 / 600 | That tier is reached | U |
| E26 | 600+ pts | "All tiers unlocked" | U |
| E27 | One play passes 2 tiers | Both shown as unlocked | U |
| E28 | Client raises a threshold later | Earned tier and reward are kept | U |

### Config
| # | Case | Expected | How |
|---|---|---|---|
| E29 | Tiers out of order in JSON | Sorted by points | U |
| E30 | Bad `correctIndex` (out of range) or `< 2` options | Treat that set as invalid and fall back to Set 1; unit test fails if shipped `campaign.json` has issues | U |
| E31 | Shipped `campaign.json` | Passes the config check with no problems | U |

### Saved progress
| # | Case | Expected | How |
|---|---|---|---|
| E32 | Saved data is broken | Start fresh, no crash | U |
| E33 | Storage blocked (private browsing) | Fall back to in-memory storage (no crash) + show small notice that progress won't save after closing tab | M |

### Debug panel
| # | Case | Expected | How |
|---|---|---|---|
| E34 | Jump back in time | Plays stored by date; played day shows "Already played", unplayed earlier day is playable with streak up to that date | U+M |
| E35 | Reset progress | Back to a clean start | M |
| E36 | Open without `?debug=1` | Real time is used; no panel | M |

### Accessibility and phone
| # | Case | Expected | How |
|---|---|---|---|
| E37 | Keyboard only | Full play from start to results | M |
| E38 | Screen reader | Reads question, options, feedback and results; timer warnings at 10s, 5s and 0, not every second | M |
| E39 | Small screen (320px), long option text | Text wraps, nothing cut off | M |
| E40 | Reduced-motion setting on | No animations | M |
| E41 | Word "gamification" | Not found anywhere in the app | U |
| E43 | iPhone Safari & Android Chrome quirks | Strict ISO/UTC dates (no Safari `Invalid Date`), `100dvh` + `safe-area-inset-bottom`, inputs `>= 16px` (no iOS zoom), `@media (hover: hover)` + `touch-action: manipulation`, re-sync timer on `visibilitychange` / `pageshow` | M |
