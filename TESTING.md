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

| ID | Steps | Expected | E# | Status |
|---|---|---|---|---|
| T2.1 | `npm run dev`, open the URL | App opens, no errors in the console | – | Pass |
| T2.2 | `npm run build` | Passes | – | Pass |
| T2.3 | `npm run test` | Passes | – | Pass |
| T2.4 | `git status --ignored` | PDF and `Handover.md` show as ignored | – | Pass |

## Stage 3: Logic

| ID | Steps | Expected | E# | Status |
|---|---|---|---|---|
| T3.1 | `npm run test` | All pass | – | Pass |
| T3.2 | Read the points/streak tests | Numbers match Howard's table (0 → 0, 35 / 52 / 70, 2/3 at streak 3 = 30, missed day → 1) | E19–E22 | Pass |
| T3.3 | Read the tier tests | 49 = no tier, 50 = Kopi Kaki, 600+ = all unlocked, raised threshold keeps tier | E24–E28 | Pass |
| T3.4 | Read the set tests | Day 4 → Set 1, Day 30 → Set 5, Set 4 added → used | E8–E10 | Pass |
| T3.5 | Read the time tests | Other timezone still gives the MYT day; midnight boundary correct | E1, E2 | Pass |

## Stage 4: Screens (run `npm run dev`, open DevTools → Device toolbar → `375px` width)

> **Reset tip (only needed before Stage 5 adds the Reset button):** in DevTools Console run `localStorage.clear(); location.reload()`.

| ID | Exact steps to click | What you should see | E# | Status |
|---|---|---|---|---|
| T4.1 | 1. Open the app at `375px` (also check `320px` width).<br>2. Click **Start today's Drop**.<br>3. On Q1 (*Which bean usually has more caffeine?*), click **Robusta** → click **Next question**.<br>4. On Q2 (*Kopi-C is coffee with...*), click **Evaporated milk and sugar** → click **Next question**.<br>5. On Q3 (*Where did the flat white originate?*), click **Australia or New Zealand** → click **See results**.<br>6. Refresh the page (`F5`). | • Q1 shows 2 options cleanly (T4.6).<br>• Each click locks buttons, shows green border + checkmark + `Correct! +10 pts`, and **Next question** / **See results**.<br>• Results screen shows: `+35 pts earned today`, Correct `30 pts`, All 3 bonus `+5 pts`, Multiplier `×1 (35 pts)`, Streak `1 day`, Total `35 pts`, `Current tier: No tier yet`, `15 pts to Kopi Kaki — Free kaya toast`, `35 / 50 pts`, `Next Drop opens at 12:00 AM MYT`.<br>• After `F5`: screen switches to **You've played today's Drop** (cannot replay).<br>• Text wraps cleanly at `320px`, nothing cut off. | E15, E17, E39 | Pass (next-day verified in Stage 5) |
| T4.2 | 1. Reset (`localStorage.clear(); location.reload()`).<br>2. Do NOT touch the mouse. Press `Tab` until **Start today's Drop** has a green focus ring → press `Enter`.<br>3. On Q1, press `ArrowDown` / `ArrowUp` / `ArrowLeft` / `ArrowRight` (or `Tab`) to cycle between options → press `Enter`.<br>4. Focus jumps to **Next question** → press `Enter`. Repeat through Q3 → **See results**. | Arrow keys loop cleanly inside the answer options (never leaving the page). `Tab` + `Enter` also works. Clear green focus ring on every button. | E37 | Pass (arrow-key cycling + Tab + Enter) |
| T4.3 | 1. Reset (`localStorage.clear(); location.reload()`).<br>2. Turn on Windows Narrator (`Win + Ctrl + Enter`) or NVDA.<br>3. Start the Drop, wait past 10s, then select an answer and go to Results.<br>4. Turn off Narrator (`Win + Ctrl + Enter`). | Reads the question, options, feedback, and results clearly. Does **not** read the countdown every second — only announces `10 seconds remaining`, `5 seconds remaining`, and answer/timeout feedback. | E38 | Pass |
| T4.4 | 1. Reset (`localStorage.clear(); location.reload()`).<br>2. Click **Start today's Drop**. Wait ~6 seconds (timer around `14s left`).<br>3. Hit refresh (`F5`).<br>4. Wait until the timer drops under 10s, then under 5s. | Opens straight back on Q1 with ~`14s left` (does **not** restart at `20s`). Timer bar turns amber at `<=10s` and red at `<=5s`. | E12 | Pass |
| T4.5 | 1. Continuing from T4.4, do NOT click any option and let Q1 reach `0s left`.<br>2. Click **Next question** → check Q2's timer. | At `0s`, buttons lock, right answer (**Robusta**) highlights green, red banner says `Time's up — the answer is Robusta`, and **Next question** appears. Q2 starts fresh at `20s` only after you click **Next question**. | E11 | Pass |
| T4.6 | Check Q1 (*Which bean usually has more caffeine?*) during T4.1/T4.2. | Shows 2 clean buttons (**Arabica**, **Robusta**) and works with both tap and keyboard. | E17 | Pass (2-option arrow-key cycling) |

## Stage 5: Debug + full run (`?debug=1`)

| ID | Exact steps to click | What you should see | E# | Status |
|---|---|---|---|---|
| T5.1 | Open `http://localhost:5173/` (NO `?debug=1`). | No dark debug bar at the bottom; shows real date (Day 8 of 30). | E36 | Pass |
| T5.2 | 1. Open `http://localhost:5173/?debug=1`.<br>2. Click **Reset all**.<br>3. Set date/time to `2026-11-30 23:59` → click **Apply time**.<br>4. Set date/time to `2026-12-01 00:00` → click **Apply time**. | • At `Nov 30 23:59`: **Daily Drop starts soon** + `Opens 1 Dec 2026, 12:00 AM MYT` + 4 reward tiers listed inline (no Start button).<br>• At `Dec 1 00:00`: **Today's Drop is open**, `Day 1 of 30`, Set 1 Q1 (*Which country produces the most coffee?*). | E3, E4 | Pass |
| T5.3 | 1. Play & get 3/3 on `2026-12-01 10:00` (`+35 pts`, streak `1`).<br>2. Set `2026-12-02 10:00` → Apply → play 3/3 (`+35 pts`, total `70`, **Kopi Kaki** unlocked!).<br>3. Set `2026-12-03 10:00` → Apply → play 3/3.<br>4. Skip Dec 4! Set `2026-12-05 10:00` → Apply → play 3/3. | • Dec 3 shows `3-day streak multiplier (×1.5)` → `35 → 52 pts`, total `122 pts`, streak `3 days`.<br>• Dec 5 resets to streak `1 day` (`×1`, `+35 pts`). | E20, E22 | Pass |
| T5.4 | Set `2026-12-09 10:00` (Day 9 → requests missing Set 4) → click **Apply time** → click **Start today's Drop**. | Loads **Set 1** questions cleanly (*Which country produces the most coffee?*) without blocking play. | E8 | Pass |
| T5.5 | 1. Set `2026-12-30 10:00` → Apply → finish playing.<br>2. Set `2026-12-31 00:00` → Apply. | • Dec 30 Results footer says `That was the final Drop of the campaign. Thanks for playing!` (NO "Next Drop opens at 12:00 AM MYT").<br>• Dec 31 shows **Campaign has ended** + final points, final tier, and unlocked rewards. | E5, E6 | Pass |
| T5.6 | Click **Reset all** → click **Real time**. | Total points `0`, streak `0`, back to real current MYT date. | E35 | Pass |
| T5.7 | 1. **Same-day leave (E42):** Start a Drop, close tab for 25s, reopen → only Q1 timed out, Q2 starts at `20s` after Next.<br>2. **Next-day leave (E14):** Start Drop on Dec 10, answer Q1 only, jump debug to Dec 11 → Dec 10 auto-saved, Dec 11 Ready to play.<br>3. **Two tabs (E18):** Open two tabs on Dec 12, finish in Tab 1 → Tab 2 switches to "Already played".<br>4. **Backwards jump (E34):** Jump back to Dec 1 (already played) → shows "Already played"; jump to Dec 4 (unplayed) → playable.<br>5. **Private browsing (E33):** Open in Incognito/Private window → app works with no crash. | All 5 behaviours match without errors or double-counted points. | E14, E18, E33, E34, E42 | Pass (E34 documented in `PLAN.md` Assumptions) |
| T5.8 | Open on a phone (or Chrome/Safari mobile view): tap the debug date input and tap answer buttons. | Bottom buttons stay above the debug bar / browser bar; tapping the debug input doesn't zoom iOS Safari; no stuck hover state on answer buttons. | E43 | Pass on Android (iOS Safari not tested on physical device) |

### Stage 5 Reference: Day 1 to Day 30 full schedule (test via `?debug=1`)

Use this table to spot-check or step through the full campaign (1 Dec – 30 Dec 2026) with `3/3` correct each day (`\*` = missing Set 4 falling back to Set 1):

|Campaign Day|MYT Date|Set (Req → Actual)|Unbroken Streak|Multiplier|Today Pts (3/3)|Cumulative Pts|Milestone to verify|
|-|-|-|-|-|-|-|-|
|Before (pass)|2026-11-30 23:59|–|0|–|–|0|**Not started** screen + 4 tiers preview |
|Day 1 (pass)|2026-12-01|1 → **1**|1|×1|+35|35|First Drop opens at `00:00 MYT`; `No tier yet` (15 to Kopi Kaki)|
|Day 2 (pass)|2026-12-02|2 → **2**|2|×1|+35|70|**Kopi Kaki unlocked** (50 pts — Free kaya toast)|
|Day 3 (pass)|2026-12-03|3 → **3**|3|**×1.5**|**+52**|122|`floor(35 × 1.5) = 52`; Set 3 Q1 (2 options) + Q3 (Flat White)|
|Day 4 (pass)|2026-12-04|4 → **1**\*|4|×1.5|+52|174|**Set 4 fallback → Set 1**; streak keeps going|
|Day 5 (pass)|2026-12-05|5 → **5**|5|×1.5|+52|226|**Silver unlocked** (200 pts — Free kopi)|
|Day 6 (pass)|2026-12-06|1 → **1**|6|×1.5|+52|278|Still ×1.5 at streak 6|
|Day 7 (pass)|2026-12-07|2 → **2**|7|**×2**|**+70**|348|**×2 multiplier kicks in** at streak 7|
|Day 8 (pass)|2026-12-08|3 → **3**|8|×2|+70|418|**Gold unlocked** (400 pts — Free kopi for a week)|
|Day 9|2026-12-09|4 → **1**\*|9|×2|+70|488|**Set 4 fallback → Set 1**|
|Day 10|2026-12-10|5 → **5**|10|×2|+70|558|42 pts to Kopi Legend|
|Day 11|2026-12-11|1 → **1**|11|×2|+70|628|**Kopi Legend unlocked** (600 pts — Limited-edition mug) · `All tiers unlocked`|
|Days 12–13|2026-12-12..13|2, 3 → **2, 3**|12–13|×2|+70/d|698–768|Cycle continues cleanly above 600 pts|
|Day 14|2026-12-14|4 → **1**\*|14|×2|+70|838|**Set 4 fallback → Set 1**|
|Days 15–18|2026-12-15..18|5, 1, 2, 3|15–18|×2|+70/d|908–1118|Normal cycle|
|Day 19|2026-12-19|4 → **1**\*|19|×2|+70|1188|**Set 4 fallback → Set 1**|
|Days 20–23|2026-12-20..23|5, 1, 2, 3|20–23|×2|+70/d|1258–1468|Normal cycle|
|Day 24|2026-12-24|4 → **1**\*|24|×2|+70|1538|**Set 4 fallback → Set 1**|
|Days 25–28|2026-12-25..28|5, 1, 2, 3|25–28|×2|+70/d|1608–1818|Normal cycle|
|Day 29|2026-12-29|4 → **1**\*|29|×2|+70|1888|**Set 4 fallback → Set 1**|
|Day 30|2026-12-30|5 → **5**|30|×2|+70|1958|**Final Drop message** (NO "Next Drop opens at 12:00 AM MYT")|
|After|2026-12-31 00:00|–|–|–|–|1958|**Campaign has ended** screen + final points, Kopi Legend, all 4 rewards|

> \*\*Missed-day check (do before or after the unbroken run):\*\* Click \*\*Reset all\*\*, play Dec 1 \& Dec 2 (`streak 2`), skip Dec 3, play Dec 4 → verify \*\*Set 1 fallback\*\* loads AND streak resets to \*\*1 day (`×1`, `+35 pts`)\*\*. Also test a \*\*0/3 wrong\*\* play on Dec 5 → verify `+0 pts` AND streak still rises to \*\*2 days\*\*.

## Stage 7: Live

| ID | Steps | Expected | E# | Status |
|---|---|---|---|---|
| T7.1 | `npm ci`, `npm run type-check`, `npm run test`, `npm run build` | All pass | – | Pass |
| T7.2 | `npm run preview`, open with `?debug=1` | Panel works on the built version | – | Pass |
| T7.3 | Open the live URL on a phone (`https://kopi-kaki-daily-drop-tau.vercel.app/`) | Loads, looks right | – | Pass |
| T7.4 | Live URL with `?debug=1`: redo T5.2 and T5.5 (+ full 43-check Playwright MP4) | Same results as local | – | Pass |

---

## Run log

| Date / time | Stage | Checks run | Result | Bugs found → fix | Commit |
|---|---|---|---|---|---|
| 2026-12-08 22:43 | 2 Skeleton | T2.1–T2.4 | Pass | None | 456b3cf |
| 2026-12-08 22:50 | 3 Logic | T2.1–T2.4, T3.1–T3.5 | Pass | `copy.test.ts` `node:fs` broke `vue-tsc` → switched to `import.meta.glob` | 66dcfe0 |
| 2026-12-08 23:21 | 4 Screens | T2.1–T2.4, T3.1–T3.5, T4.1–T4.6 | Pass | Tab moved focus out of quiz options → added ArrowUp/Down/Left/Right roving focus | 1d82bf1 |
| 2026-12-09 00:11 | 5 Debug + QA | T2–T5 + Day 1–30 Playwright MP4 + partial-score streak | Pass | Missing `/favicon.ico` 404 → added inline SVG coffee-cup favicon in `index.html` | 17364ce |
| 2026-12-09 01:20 | 7 Live | T7.1–T7.4 + 43-check live Vercel Playwright MP4 | Pass | Q1 focus ran before `<Transition>` mount → moved initial focus to `onMounted()` | 4d98a36 |



