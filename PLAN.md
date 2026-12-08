# Delivery Plan — Kopi Kaki Daily Drop (Part C)

*Today is **10 November**. Launch is <b>1 December, 12:00 AM MYT</b> (3 weeks). Team: <b>Front-end developer</b> (me), <b>Designer</b>, <b>Backend developer</b>, <b>QA tester</b>, <b>Account manager</b>, and <b>AI coding agents</b>.*

\---

## 1\. Work breakdown

|#|Task|Owner|Depends on (who must finish what first)|
|-|-|-|-|
|1|Confirm campaign rules, brand assets, and 40 outlet codes (`KK01`–`KK40`)|Account manager|Client kickoff on 10 Nov|
|2|Agree on API format, CMS fields, tracking events, and QR link pattern (`?outlet=KK01`)|Front-end developer + Backend developer|**Account manager** finishes Task 1 (rules \& outlet list)|
|3|Design mobile screens, write customer copy (no banned words), and design printable QR standee|Designer|**Account manager** finishes Task 1 (brand assets); **Client** signs off via Account manager|
|4|Build backend database, Malaysia time checks, daily play limit, counter reward check, and CMS|Backend developer|**Front-end \& Backend developers** finish Task 2 (API \& CMS format)|
|5|Build mobile web app, connect live backend/CMS, and add tracking events|Front-end developer + AI coding agents|**Front-end \& Backend developers** finish Task 2 (core screens can start right away); **Designer \& Client** finish Task 3 (final styling/copy); **Backend developer** finishes Task 4 (live hookup)|
|6|Enter all 5 question sets (including Set 4) and reward tiers into the CMS|Account manager + Client|**Backend developer** finishes Task 4 (working CMS)|
|7|Generate, print, and deliver 40 unique outlet QR standees|Account manager|**Front-end \& Backend developers** finish Task 2 (QR link pattern) AND **Designer \& Client** finish Task 3 (signed-off standee artwork)|
|8|Run full testing (real iPhones/Android, keyboard, screen reader, Malaysia midnight switch, peak traffic, QR scan checks)|QA tester|**Front-end developer** finishes Task 5 (staging site) AND **Client** finishes Task 6 (all 5 sets in CMS)|
|9|Final staging sign-off, production launch, and first-48-hour monitoring|Account manager + Front-end developer + Backend developer|**QA tester** signs off Task 8 AND **Account manager** confirms Task 7 (QR standees delivered to all 40 outlets)|

\---

## 2\. Week-by-week timeline (10 Nov → 1 Dec)

* **Week 1 (10–16 Nov) — Setup, design, and foundations**

  * 10–11 Nov: Agree on API format, CMS fields, tracking events, and the 40 outlet QR links.
  * 10–14 Nov: Designer finishes mobile screens and QR standee artwork; Backend developer builds database, Malaysia time checks, and CMS; Front-end developer builds the app screens using mock data.
  * **At-risk date — Fri 14 Nov:** Design and copy sign-off. Any later squeezes front-end styling and QR printing.
* **Week 2 (17–23 Nov) — Connect everything, content, and QR printing**

  * 17–20 Nov: Connect the web app to the live backend, CMS, and tracking events; finish counter reward check.
  * **At-risk date — Thu 19 Nov:** Final QR standee artwork must go to the printer so 40 outlets receive standees on time.
  * 21–23 Nov: Put the site on staging; client enters all 5 question sets (including Set 4) in the CMS.
* **Week 3 (24 Nov–1 Dec) — Testing and launch**

  * **At-risk date — Mon 24 Nov:** All 5 question sets and reward tiers must be final in the CMS; late changes delay full testing.
  * 24–26 Nov: QA tester runs full checks on real iPhones and Android phones, keyboard + screen reader, Malaysia midnight switch, morning coffee rush traffic, and sample QR scans.
  * **At-risk date — Thu 27 Nov:** Code freeze and final client sign-off.
  * 28–30 Nov: Check live site (shows "Starts 1 Dec", debug panel off in production) and confirm QR standees are on all 40 counters.
  * **Tue 1 Dec, 12:00 AM MYT:** Campaign opens automatically; team monitors the first 48 hours.

\---

## 3\. AI agents: tasks, parallel split, and how we check output

**1. Which tasks I hand to AI agents**

* **Upfront planning drafts:** turning the brief into clear markdown docs (`PRD.md`, rules file `GEMINI.md`, edge-case tables, and `TESTING.md`) before any code is written.
* **Logic and code:** pure business logic (points, streaks, tiers, Malaysia time), unit tests, API/CMS types, config checks, event tracking helpers, and automated browser test scripts.
* **Support for every role:**

  * *Front-end \& Backend developers:* boilerplate, pure logic modules, and test suites.
  * *Designer:* quick first-draft mobile layouts (e.g. Google Stitch) to speed up exploration.
  * *QA tester:* edge-case checklists and automated browser runs (e.g. full Day 1–30 flow).
  * *Account manager:* summarizing client meetings, turning feedback into action items per role, and drafting status updates or outlet guides.

**2. How we split work so agents and people work in parallel**

* **Plan first, validate against the brief:** before coding, the **Front-end developer** and **Backend developer** read every markdown plan the AI drafts and check it against the brief and client decisions.
* **Lock shared data format by Day 2:** once the API/CMS format and rules are agreed, AI coding agents build isolated logic modules and tests on separate branches using sample data, while the **Designer** finalizes visual polish, the **Account manager** handles client sign-off and QR printing, and the **Front-end developer** and **Backend developer** review and connect the live flows.
* **Keep judgment with people:** AI writes the logic fast, while the **Front-end developer** stays in the loop on user flow feel, the **Designer** owns brand fit, the **Backend developer** owns server security, and the **Account manager** owns client communication.

**3. How we check AI output**

* **Plan check (before coding):** the **Front-end developer** reads the AI's markdown docs line by line to confirm nothing was assumed or missed.
* **Automated checks (every change):** `type-check`, unit tests, banned-word check (R12), automated browser tests, and production build must all pass, guided by a committed rules file (`GEMINI.md`).
* **Stacked manual testing (`TESTING.md`):** even after the AI writes automated tests, the **Front-end developer** has the agent maintain a click-by-click `TESTING.md` listing every edge case, and runs it manually on screen with the **QA tester** at every stage—re-running earlier stages too. Automated tests prove the math, while hands-on checks catch real UX issues (like keyboard focus feel and phone layout quirks).

\---

## 4\. Top 5 risks

|#|Risk|What to do about it|
|-|-|-|
|1|**Late client sign-off on design, copy, or Set 4 questions**|Build the app with clean fallback styles and keep the Set 4 → Set 1 fallback in place so work never stops; share cutoff dates on Day 1.|
|2|**QR standees printed late or sent to the wrong outlet**|Lock the 40 short QR links by 13 Nov so printing starts before app code finishes; prepare a backup printable poster outlets can print locally if shipping slips.|
|3|**Wrong timezone or duplicate daily plays**|Check Malaysia time (`Asia/Kuala\\\\\\\_Lumpur`), the 20-second limit, and one-play-per-day on the server (not just the phone); test 8–10 AM morning peak traffic.|
|4|**Counter staff unsure how to check rewards**|Make the unlocked reward screen clear at a glance with a simple staff redeem button, and have the Account manager send a 1-page guide to all 40 outlets by 26 Nov.|
|5|**Bugs on customer phones or screen readers**|Test early on real iPhones (Safari) and mid-range Android phones (Chrome) on mobile data, keep the page small and fast.|

\---

## 5\. Assumptions from Part A

**Confirmed by the client (howard + ai review) (Ms. Lynn):**

1. **Missing Set 4:** Do not invent Set 4 questions. Days 4, 9, 14, 19, 24, and 29 fall back to Set 1 without breaking streaks. Adding `"set": 4` to `campaign.json` later works with zero code changes.
2. **Flat White answer (Set 3, Q3):** Fixed `correctIndex` from `3` to `1` (`"Australia or New Zealand"`). Code still ignores any set with an out-of-range answer index.
3. **Reward tiers:** `Kopi Legend` fixed to `600` points (`Gold` stays `400`). Tiers are always sorted from lowest to highest points in code; players keep every reward they unlock.
4. **Campaign dates:** Confirmed `1 Dec 2026` to `30 Dec 2026` inclusive (`00:00:00` MYT 1 Dec through `23:59:59` MYT 30 Dec; ended screen starts 31 Dec `00:00:00` MYT).

**Other Part A assumptions (howard + ai review):**

* **0/3 correct (R8):** Finishing all 3 questions with 0 points still counts as a day played toward the streak.
* **Multiplier order (R7/R9):** Applied to the combined daily base score and rounded down (`Math.floor((answers + bonus) × multiplier)` → 35 becomes 52 at ×1.5, 70 at ×2).
* **Tier states (R10):** 0–49 pts shows `"No tier yet"` with points needed for Kopi Kaki; 600+ pts shows `"All tiers unlocked"`. Unlocked rewards are saved in `localStorage` so raising a threshold later never removes an earned reward.
* **Leaving mid-quiz (R5):** Active quiz and question start time are saved in `localStorage`. Returning same day within 20s keeps the remaining time; after 20s+ times out only that question and waits for **Next** (Q2/Q3 don't drain while away). Returning on a later day closes the old quiz to its original day.
* **Final day (R2/R3):** On 30 Dec, results show a final-Drop message instead of `"Next Drop opens at 12:00 AM MYT"`.
* **Debug panel (`?debug=1`, R13):** Uses Malaysia Time (UTC+8) and keeps simulated time across refreshes via `sessionStorage` (ignored without `?debug=1`). Jumping back to an already-played day blocks replay (R3); jumping back to an unplayed earlier day stays playable for testing.
* **Accessibility \& phones (R6):** Native buttons for 2 or 3 options, arrow keys + `Tab`/`Enter`, timer hidden from per-second screen-reader chatter (announces only 10s, 5s, and time-up), and safe fallback if private browsing blocks `localStorage`.

\---

## 6\. Client update (design sign-off is 3 days late)

Hi \[Brand Manager],


Apologies for the delay. We are now 3 days past our 14 Nov design sign-off date for Kopi Kaki Daily Drop. Our team is already building on the agreed layout so development stays on track, and we want to protect the 1 Dec launch, especially our 19 Nov print cutoff for the 40 outlet QR standees.


Here is how we can recover the schedule:

1. Review and approve the QR standee artwork by tomorrow (18 Nov, 2 PM) so printing starts on time.
2. Confirm final screen tweaks by Wed (19 Nov, 5 PM) so full testing stays on schedule next week.


Could we jump on a quick 15-minute call today to walk through the designs together and confirm?


Best,
Howard

