# TESTING.md: human checks (stacked)

## How to use
1. At the end of each stage, run `npm run test` (all automated tests).
2. Then do the human checks for **this stage and every earlier stage**. For example, at Stage 4 you run T2 + T3 + T4. This catches new bugs in old features.
3. Add one row to the **Run log** at the bottom.
4. If a check fails: fix it, then rerun the whole stack.

Each check: **ID · steps · expected · edge case (E# in `PRD.md` §8)**.
Checks for later stages are drafts. We finalise them in that stage's plan step.

---

## Stage 2: Skeleton
| ID | Steps | Expected | E# |
|---|---|---|---|
| T2.1 | `npm run dev`, open the URL | App opens, no errors in the console | – |
| T2.2 | `npm run build` | Passes | – |
| T2.3 | `npm run test` | Passes | – |
| T2.4 | `git status --ignored` | PDF and `Handover.md` show as ignored | – |

## Stage 3: Logic
| ID | Steps | Expected | E# |
|---|---|---|---|
| T3.1 | `npm run test` | All pass | – |
| T3.2 | Read the points/streak tests | Numbers match Howard's table (0 → 0, 35 / 52 / 70, 2/3 at streak 3 = 30, missed day → 1) | E19–E22 |
| T3.3 | Read the tier tests | 49 = no tier, 50 = Kopi Kaki, 600+ = all unlocked, raised threshold keeps tier | E24–E28 |
| T3.4 | Read the set tests | Day 4 → Set 1, Day 30 → Set 5, Set 4 added → used | E8–E10 |
| T3.5 | Read the time tests | Other timezone still gives the MYT day; midnight boundary correct | E1, E2 |

## Stage 4: Screens
| ID | Steps | Expected | E# |
|---|---|---|---|
| T4.1 | Phone size (375px), play a full round | Results show everything in R11 | E39 |
| T4.2 | Same round, keyboard only | Can finish without a mouse | E37 |
| T4.3 | Screen reader (Narrator/NVDA), one question + results | Question, options, feedback, results read out; timer not read every second | E38 |
| T4.4 | Refresh during a question | Timer keeps going, does not restart | E12 |
| T4.5 | Let one timer run out | Counted wrong, right answer shown, "Next" button | E11 |
| T4.6 | Set 3 Q1 (2 options) | Shows and works fine | E17 |

## Stage 5: Debug + full run (`?debug=1`)
| ID | Steps | Expected | E# |
|---|---|---|---|
| T5.1 | Open without `?debug=1` | No panel; real time used | E36 |
| T5.2 | Set 30 Nov 23:59, then 1 Dec 00:00 | "Not started" screen, then playable (Day 1) | E3, E4 |
| T5.3 | Play 1, 2, 3 Dec; skip 4 Dec; play 5 Dec | ×1.5 on 3 Dec; streak back to 1 on 5 Dec | E20, E22 |
| T5.4 | Set 9 Dec | Set 1 questions | E8 |
| T5.5 | Play 30 Dec; then set 31 Dec 00:00 | No "next Drop" message; then Ended + final points | E5, E6 |
| T5.6 | Reset progress | Clean start | E35 |
| T5.7 | Mid-quiz leave & return same day (<20s and >=20s), two tabs open, jump back in time, private browsing | Timer resumes or times out only current Q; no double-save across tabs; past days work cleanly; no crash in private mode | E14, E18, E33, E34, E42 |
| T5.8 | Mobile browser check (iPhone Safari / Android Chrome or DevTools) | Bottom buttons clear of bar, debug input doesn't zoom page, no stuck hover after tap | E43 |

## Stage 7: Live
| ID | Steps | Expected | E# |
|---|---|---|---|
| T7.1 | `npm ci`, `npm run type-check`, `npm run test`, `npm run build` | All pass | – |
| T7.2 | `npm run preview`, open with `?debug=1` | Panel works on the built version | – |
| T7.3 | Open the live URL on a phone | Loads, looks right | – |
| T7.4 | Live URL with `?debug=1`: redo T5.2 and T5.5 | Same results as local | – |

---

## Run log
| Date / time | Stage | Checks run | Result | Bugs found → fix | Commit |
|---|---|---|---|---|---|
| 2026-12-08 22:43 | 2 Skeleton | T2.1–T2.4 | Pass | None | 456b3cf |
| 2026-12-08 22:50 | 3 Logic | T2.1–T2.4, T3.1–T3.5 | Pass | `copy.test.ts` `node:fs` broke `vue-tsc` → switched to `import.meta.glob` | Stage 3 |
