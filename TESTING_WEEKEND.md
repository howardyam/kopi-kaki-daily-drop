# TESTING_WEEKEND.md: Weekend Double Points manual checks

Use `?debug=1` locally (`http://localhost:5173/?debug=1`) or on the live Vercel URL (`https://kopi-kaki-daily-drop-tau.vercel.app/?debug=1`).

## Rules under test
1. On Saturdays and Sundays (Malaysia time, `Asia/Kuala_Lumpur`), a play earns double points (`×2`).
2. The weekend bonus multiplies with the streak multiplier (`×1`, `×1.5`, or `×2`).
3. The total multiplier is capped at `×3`.
4. Round down to whole points (`Math.floor`).
5. The Results screen shows the weekend bonus in the breakdown.

## Quick Answer Cheat Sheet (by date)
- **Dec 4, 6, 9, 11, 19** (Set 1 — note Dec 4, 9, 19 are Set 4 → Set 1 fallback): **Brazil** → **Black coffee with sugar** → **Ethiopia**
- **Dec 5, 10** (Set 5): **Cherry** → **No sugar** → **A small amount of caffeine**
- **Dec 7, 12** (Set 2): **With ice** → **Johor** → **High pressure**
- **Dec 8, 13** (Set 3): **Robusta** → **Evaporated milk and sugar** → **Australia or New Zealand**

---

## Manual test cases (W1–W6)

| ID | Exact steps to click | What you should see | Status |
|---|---|---|---|
| **W1** | 1. Open `?debug=1` and click **Reset all**.<br>2. Set date/time to `2026-12-04 23:59` (Fri MYT) → click **Apply time**.<br>3. Check Ready screen, click **Start today's Drop**.<br>4. Click `3/3` correct (Set 1): **Brazil** → **Black coffee with sugar** → **Ethiopia**. | • Ready screen has **NO** weekend banner.<br>• Results show `+35 pts earned today`, streak `1 day`, and **no** weekend row in the breakdown. | ⬜ |
| **W2** | 1. Continuing from W1, set `2026-12-05 00:00` (Sat MYT, midnight switch) → click **Apply time**.<br>2. Check Ready screen, click **Start today's Drop**.<br>3. Click `3/3` correct (Set 5): **Cherry** → **No sugar** → **A small amount of caffeine**. | • Ready screen shows `Weekend double points today (×2)`.<br>• Results show `+70 pts earned today` (`35 × 2`), `2-day streak multiplier` `×1`, `Weekend double points` `×2`, and `Total multiplier (×2)` `35 → 70 pts`. | ⬜ |
| **W3** | 1. Continuing from W2, set `2026-12-06 10:00` (Sun MYT) → click **Apply time**.<br>2. Click `3/3` correct (Set 1): **Brazil** → **Black coffee with sugar** → **Ethiopia**. | • Ready screen shows `Weekend double points today (×2)`.<br>• Results show `+105 pts earned today` (`35 × 3`), `3-day streak multiplier` `×1.5`, `Weekend double points` `×2`, and `Total multiplier (×3)` `35 → 105 pts`. | ⬜ |
| **W4** | 1. Continuing from W3, set `2026-12-07 00:00` (Mon MYT, midnight switch back) → click **Apply time**.<br>2. Check Ready screen, then click `3/3` correct (Set 2): **With ice** → **Johor** → **High pressure**. | • Ready screen has **NO** weekend banner.<br>• Results show `+52 pts earned today` (`floor(35 × 1.5)`), `4-day streak multiplier (×1.5)` `35 → 52 pts`, and **no** weekend row. | ⬜ |
| **W5** | 1. Continuing from W4, play `3/3` (`10:00` each):<br>   - Tue `2026-12-08` (Set 3): **Robusta** → **Evaporated milk and sugar** → **Australia or New Zealand**<br>   - Wed `2026-12-09` (Set 1): **Brazil** → **Black coffee with sugar** → **Ethiopia**<br>   - Thu `2026-12-10` (Set 5): **Cherry** → **No sugar** → **A small amount of caffeine**<br>   - Fri `2026-12-11` (Set 1): **Brazil** → **Black coffee with sugar** → **Ethiopia**<br>2. Set `2026-12-12 10:00` (Sat MYT, streak 9: `×2 × ×2 = ×4` → capped at `×3`) → play `3/3` (Set 2): **With ice** → **Johor** → **High pressure**. | • Ready screen shows `Weekend double points today (×2)`.<br>• Results show `+105 pts earned today` (`35 × 3`), `9-day streak multiplier` `×2`, `Weekend double points` `×2`, and `Total multiplier (capped at ×3)` `35 → 105 pts`. | ⬜ |
| **W6** | 1. Click **Reset all**.<br>2. Set `2026-12-13 10:00` (Sun MYT) → play `2/3` (Set 3): **Robusta** (right) → **Evaporated milk and sugar** (right) → **Italy** (wrong).<br>3. Click **Reset all**.<br>4. Set `2026-12-19 10:00` (Sat MYT, Day 19 → Set 4 fallback to Set 1) → play `0/3` (all wrong): **Vietnam** → **Iced coffee** → **Yemen**. | • Sun Dec 13 (`2/3`): `+40 pts` (`20 × 2`), weekend row `×2` shown.<br>• Sat Dec 19 (`0/3`, Set 1): `+0 pts`, `Weekend double points` `×2` shown, `Total multiplier (×2)` `0 → 0 pts`, streak `1 day`. | ⬜ |

---

## Run log

| Date / time | Environment | Checks run | Result | Notes | Commit |
|---|---|---|---|---|---|
| | | | | | |
