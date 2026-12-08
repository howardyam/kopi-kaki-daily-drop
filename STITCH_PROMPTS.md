# Google Stitch Prompts — Kopi Kaki Daily Drop

Use these prompts in Google Stitch to generate mobile-first UI screens (375px width).
Paste the **Shared Style Guide** first (or append it to your first screen prompt) so all 7 screens share the exact same colours, fonts, and tone.

---

## Shared Style Guide (paste first / keep consistent across all screens)

```text
Design a mobile-first web app (375px wide viewport) for "Kopi Kaki Daily Drop", a daily 3-question coffee trivia experience by Kopi Kaki, a neighbourhood chain of 40 Malaysian coffee shops.

Visual direction — warm Malaysian kopitiam print & stamp-card feel:
- Background: warm cream paper (#FAF6F0)
- Card surfaces: clean off-white (#FFFFFF) with subtle 1px warm stone borders (#E4D9CB), 12px border radius, NO heavy drop shadows
- Primary text & main CTA buttons: deep roasted kopi brown (#2C1A11) with crisp cream text (#FAF6F0)
- Secondary text: muted roast brown (#6B5648)
- Positive / progress / unlocked accent: kopitiam ceramic green (#1F5E4B)
- Streak / highlight / low-timer accent: warm kaya amber (#B85D19)
- Error / timeout accent: brick red (#B83B2A)
- Typography: clean geometric/humanist sans-serif (Plus Jakarta Sans or DM Sans), strong clear hierarchy, body 16px minimum, high contrast (WCAG AA+)
- Touch targets: all interactive buttons at least 48px tall with comfortable spacing for one-handed phone use

STRICT RULES (never violate):
- NO eyebrow labels (no tiny uppercase text, kicker, or pill tag above headings)
- NO purple, indigo, or neon gradients anywhere
- NO glassmorphism, glowing shadows, floating 3D shapes, sparkles, or confetti
- NO generic dark-mode SaaS dashboard look
- Keep every screen calm, flat, clean, and human-made — like a well-designed coffee shop menu and stamp card
- Use ONLY the exact text provided in each screen prompt
```

---

## Screen 1: Not Started Yet

```text
Mobile web screen (375px) for "Kopi Kaki Daily Drop" before the campaign opens. Follow the Kopi Kaki warm cream (#FAF6F0), deep kopi brown (#2C1A11), and ceramic green (#1F5E4B) flat print style. No eyebrow labels, no gradients, no heavy shadows.

Top header (minimal, flat):
- Brand wordmark on left: "Kopi Kaki Daily Drop" (semibold, 16px, #2C1A11) with a simple small coffee cup line icon.

Main card (white, 1px #E4D9CB border, generous padding):
- Main heading (24px bold): "Daily Drop starts soon"
- Clear date/time callout box (warm cream tint #F5EFE6, 1px border): "Opens 1 Dec 2026, 12:00 AM MYT"
- Short plain description (15px, #6B5648): "Answer 3 coffee questions a day, build a streak, and unlock rewards at the counter."

Below the main card, an inline section card titled "Rewards you can unlock" (16px semibold, no eyebrow above it) listing all 4 tiers cleanly in ascending order with subtle 1px dividers between rows:
1. "Kopi Kaki" — "Free kaya toast" (right side: "50 pts")
2. "Silver" — "Free kopi" (right side: "200 pts")
3. "Gold" — "Free kopi for a week" (right side: "400 pts")
4. "Kopi Legend" — "Limited-edition mug" (right side: "600 pts")

No start button (campaign is not open yet). Calm, clean, plenty of breathing room.
```

---

## Screen 2: Ready to Play

```text
Mobile web screen (375px) for "Kopi Kaki Daily Drop" when today's Drop is open and not yet played. Follow the Kopi Kaki warm cream (#FAF6F0), deep kopi brown (#2C1A11), ceramic green (#1F5E4B), and kaya amber (#B85D19) flat print style. No eyebrow labels, no gradients.

Top header bar:
- Left: "Kopi Kaki Daily Drop"
- Right: simple plain text "Day 8 of 30" (muted brown #6B5648, no loud pill badge)

Two side-by-side compact stat cards (white, 1px #E4D9CB border):
- Left card: "3 days" (large bold 22px, amber flame/cup accent) with label below "Current streak"
- Right card: "140 pts" (large bold 22px, #2C1A11) with label below "Total points"

Primary hero card (white, 1px #E4D9CB border, clear focus):
- Heading (24px bold): "Today's Drop is open"
- Supporting line (15px, #6B5648): "3 questions · 20 seconds each"
- Full-width solid primary button (52px tall, #2C1A11 fill, #FAF6F0 text, 10px radius): "Start today's Drop"

Bottom card — Next reward progress (white, 1px #E4D9CB border):
- Row: left "Next reward: Silver" (semibold), right "60 pts to go" (#6B5648)
- Subtitle: "Free kopi"
- Clean horizontal progress bar (8px tall, track #EFE7DC, fill #1F5E4B at 70%)
- Below bar right-aligned: "140 / 200 pts"
```

---

## Screen 3A: Question (Active Timer)

```text
Mobile web screen (375px) for an active trivia question in "Kopi Kaki Daily Drop". Follow the Kopi Kaki warm cream (#FAF6F0), deep kopi brown (#2C1A11), and ceramic green (#1F5E4B) flat print style. No eyebrow labels, no gradients, zero visual clutter so the player can read fast.

Top progress & timer row:
- Left: "Question 1 of 3" (14px semibold, #6B5648)
- Right: "16s left" (16px bold tabular numbers, #2C1A11)
- Directly below: full-width clean horizontal timer bar (6px tall, track #EFE7DC, fill #1F5E4B at 80%).

Question area (generous top spacing):
- Question heading (22px bold, #2C1A11, comfortable line height): "What is kopi-O?"

Answer buttons stack (vertical list, 12px gap):
- Three full-width white option cards/buttons (min 56px tall, 1.5px #D8CBB9 border, 12px radius, left-aligned 16px medium text #2C1A11, clear comfortable padding):
  1. "Black coffee with sugar"
  2. "Coffee with condensed milk"
  3. "Iced coffee"
- Clean, tactile, easy to tap with a thumb. No radio circles needed — each whole row is a clear button.
```

---

## Screen 3B: Question (Feedback State — After Answer or Timeout)

```text
Mobile web screen (375px) showing the feedback state right after a player taps an answer in "Kopi Kaki Daily Drop". Same clean flat style (#FAF6F0 background, #2C1A11 text, no eyebrow labels, no gradients, no confetti).

Top progress & timer row (frozen):
- Left: "Question 1 of 3"
- Right: "14s left" (muted #6B5648)
- Timer bar paused.

Question heading (22px bold): "What is kopi-O?"

Answer buttons stack (locked, showing clear state using BOTH icons and subtle tinted fills so colour is not the only signal):
1. "Black coffee with sugar" — selected & correct: crisp 2px ceramic green border (#1F5E4B), light green tint (#EDF5F1), checkmark icon on right.
2. "Coffee with condensed milk" — muted opacity, neutral border.
3. "Iced coffee" — muted opacity, neutral border.

Feedback banner below options (flat tinted box #EDF5F1, 1px #1F5E4B border, 10px radius):
- Checkmark icon + bold text: "Correct! +10 pts"

Sticky/bottom full-width primary button (52px tall, #2C1A11 fill, #FAF6F0 text):
- "Next question"
```

---

## Screen 4: Results Screen (R11)

```text
Mobile web screen (375px) for the post-play Results screen of "Kopi Kaki Daily Drop". Follow the Kopi Kaki warm cream (#FAF6F0), deep kopi brown (#2C1A11), ceramic green (#1F5E4B), and kaya amber (#B85D19) flat print style. No eyebrow labels, no gradients, no confetti.

Top header:
- Left: "Kopi Kaki Daily Drop"
- Right: "Day 8 of 30"

Score summary card (white, 1px #E4D9CB border):
- Heading (22px bold): "Today's Drop complete"
- Big clean score display: "+52 pts" (36px bold, #1F5E4B) with label "earned today"
- Clean divider, then a 3-row points breakdown table (14px):
  - "Correct answers (3/3)" .............. "30 pts"
  - "All 3 correct bonus" ................ "+5 pts"
  - "3-day streak multiplier (×1.5)" ..... "35 → 52 pts"

Two side-by-side compact stat cards:
- Left: "3 days" — "Current streak"
- Right: "192 pts" — "Total points"

Tier progress card (white, 1px #E4D9CB border):
- Row: "Current tier: Kopi Kaki" (semibold)
- Line: "8 pts to Silver — Free kopi" (#6B5648)
- Progress bar (#1F5E4B fill at 96% on #EFE7DC track) + "192 / 200 pts"

Unlocked rewards card (white, 1px #E4D9CB border):
- Title: "Your unlocked rewards" (16px semibold)
- Row with ceramic green checkmark icon: "Kopi Kaki" — "Free kaya toast" (right side: "Unlocked")

Bottom calm footer notice (warm cream tint #F5EFE6, 1px #E4D9CB border):
- Clock icon + "Next Drop opens at 12:00 AM MYT"
```

---

## Screen 5: Already Played Today

```text
Mobile web screen (375px) when a returning player opens "Kopi Kaki Daily Drop" after already finishing today's Drop. Exact same warm cream (#FAF6F0), kopi brown (#2C1A11), ceramic green (#1F5E4B) flat print style as Screen 4. No eyebrow labels, no gradients.

Top header:
- Left: "Kopi Kaki Daily Drop"
- Right: "Day 8 of 30"

Main card (white, 1px #E4D9CB border):
- Checkmark circle icon (#1F5E4B) + Heading (22px bold): "You've played today's Drop"
- Supporting line (15px, #6B5648): "Today's score: +52 pts (3/3 correct)"
- Calm notice box inside card (#F5EFE6): "Next Drop opens at 12:00 AM MYT"

Two side-by-side compact stat cards:
- Left: "3 days" — "Current streak"
- Right: "192 pts" — "Total points"

Tier progress card + Unlocked rewards card (identical layout to Screen 4):
- "Current tier: Kopi Kaki" · "8 pts to Silver — Free kopi" · progress bar 192 / 200 pts
- "Your unlocked rewards": ✓ Kopi Kaki — Free kaya toast
```

---

## Screen 6: Campaign Ended

```text
Mobile web screen (375px) shown after 30 December 2026 when "Kopi Kaki Daily Drop" has ended. Warm cream (#FAF6F0), deep kopi brown (#2C1A11), ceramic green (#1F5E4B) flat print style. No eyebrow labels, no gradients.

Top header:
- "Kopi Kaki Daily Drop"

Main summary card (white, 1px #E4D9CB border):
- Heading (24px bold): "Campaign has ended"
- Subtitle (15px, #6B5648): "Thanks for playing Daily Drop this December."
- Two prominent final stats side-by-side in a soft cream band (#F5EFE6):
  - "420 pts" — "Final points"
  - "Gold" — "Final tier"

Unlocked rewards card (white, 1px #E4D9CB border):
- Title: "Your unlocked rewards" (16px semibold)
- Clean list with ceramic green checkmarks and subtle dividers:
  1. ✓ "Kopi Kaki" — "Free kaya toast"
  2. ✓ "Silver" — "Free kopi"
  3. ✓ "Gold" — "Free kopi for a week"
- Footnote (13px, #6B5648): "Show your unlocked rewards at any Kopi Kaki counter."

No play button.
```

---

## Screen 7: Debug Panel (`?debug=1` only)

```text
Mobile web screen (375px) showing Screen 2 ("Ready to play") with a compact, utilitarian developer Debug Panel docked at the bottom edge (only shown when URL has ?debug=1). No gradients, no eyebrow labels.

Docked bottom panel (dark warm charcoal #241914 background, crisp cream text #FAF6F0, rounded top corners 12px, compact so it doesn't hide the whole app):
- Header row: "Debug · Malaysia Time (UTC+8)" on left, collapse button "Hide" on right
- Current simulated time readout: "Active MYT: 2026-12-08 22:15"
- Full-width native date/time input (16px font so iOS doesn't zoom, white input surface, dark text): "2026-12-08 22:15"
- Action row of 3 clean compact buttons (44px tall):
  - Primary small button (#FAF6F0 fill, #241914 text): "Apply time"
  - Ghost button (1px border): "Real time"
  - Danger outline button (#E87A6A border & text): "Reset all"
```
