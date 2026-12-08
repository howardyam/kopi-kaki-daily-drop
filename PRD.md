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

## 5. Screens
1. **Not started yet**: start date and time
2. **Ready to play**: today's Drop, current streak, points
3. **Question**: question, options, timer, then feedback and a "Next" button
4. **Results**: everything in R11
5. **Already played today**: summary + next Drop time
6. **Campaign ended**: final points, tier, rewards
7. **Debug panel** (only with `?debug=1`)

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
- [ ] Wireframe for each screen in §5 (simple text/boxes)
- [ ] User flow: open page → play → results → come back tomorrow
- [ ] Animations agreed (small, and switched off for reduced-motion users)
- [ ] The 6 parked design decisions settled
- [ ] Every "TBD" in the edge case table (§8) decided
- [ ] Google Stitch prompts written, one per screen. Design rule: no eyebrow labels, no purple gradients, nothing that looks AI-generated
- [ ] 👤 Howard approves flow + edge cases + designs
- [ ] AI_LOG.md updated

### Stage 2: Skeleton
- [ ] Vue + TS + Vitest scaffold, demo code removed
- [ ] `campaign.json` added with the client fixes
- [ ] `npm run build` and `npm run test` pass
- [ ] 👤 Howard sees the blank app run locally
- [ ] Commit 2

### Stage 3: Loop A, Logic (time, sets, points, streak, tiers, config check)
- [ ] Plan: Howard agrees the test cases first (expected numbers)
- [ ] Build the logic
- [ ] Tests pass
- [ ] TESTING.md checks T2–T3 run and logged
- [ ] 👤 Howard reviews tests + results
- [ ] AI_LOG.md updated → Commit 3

### Stage 4: Loop B, Screens
- [ ] Plan: matches the Stage 1 wireframes
- [ ] Build all screens + timer
- [ ] Tests still pass; build passes
- [ ] TESTING.md checks T2–T4 run and logged (phone size, keyboard, screen reader)
- [ ] 👤 Howard tries it on his phone
- [ ] AI_LOG.md updated → Commit 4

### Stage 5: Loop C, Debug panel + full run
- [ ] Debug panel: set MYT date/time, reset progress
- [ ] TESTING.md checks T2–T5 run and logged (covers every edge case in §8)
- [ ] Fix anything found (iterate)
- [ ] 👤 Howard runs the full check himself
- [ ] AI_LOG.md updated → Commit 5 (+ fix commit if needed)

### Stage 6: Docs
- [ ] README.md: how to run, test and build
- [ ] AI_LOG.md trimmed to 1 page (tools, 3–5 prompts word for word, 3+ AI mistakes, things checked by hand, GEMINI.md)
- [ ] PLAN.md (max 2 pages): work breakdown, timeline, AI agents, top 5 risks, assumptions, client message (<150 words)
- [ ] 👤 Howard reviews all three
- [ ] Commit 6

### Stage 7: Ready to deploy
- [ ] Clean install works: `npm ci`
- [ ] `npm run type-check`, `npm run test` and `npm run build` all pass
- [ ] Lockfile committed; Node version set in `package.json` (`engines`)
- [ ] File name case matches imports (Windows is lenient, Vercel's Linux is not)
- [ ] `npm run preview` → `?debug=1` works on the built version
- [ ] Pushed to the private GitHub repo
- [ ] 👤 Howard deploys on Vercel and checks the live URL + `?debug=1`
- [ ] Total time recorded → Commit 7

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
| E14 | Leaves mid-quiz, comes back next day | TBD | U |
| E15 | Double tap on an answer | Counts once | M |
| E16 | Taps an answer at the same moment the timer ends | TBD | U |
| E17 | Question with 2 options (Set 3 Q1) | Shows fine; keyboard works | M |
| E18 | Two tabs open at once | TBD | M |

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
| E30 | Bad `correctIndex` (out of range) | TBD | U |
| E31 | Shipped `campaign.json` | Passes the config check with no problems | U |

### Saved progress
| # | Case | Expected | How |
|---|---|---|---|
| E32 | Saved data is broken | Start fresh, no crash | U |
| E33 | Storage blocked (private browsing) | TBD | M |

### Debug panel
| # | Case | Expected | How |
|---|---|---|---|
| E34 | Jump back in time | TBD | M |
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
