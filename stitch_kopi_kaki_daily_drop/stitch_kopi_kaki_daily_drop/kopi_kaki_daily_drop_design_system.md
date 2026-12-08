---
name: "Kopi Kaki Daily Drop"
description: "Warm Malaysian kopitiam print and stamp-card design system for Kopi Kaki Daily Drop mobile trivia."
---

## Overview

Kopi Kaki Daily Drop is a daily 3-question coffee trivia web app for Kopi Kaki, a neighbourhood chain of 40 Malaysian coffee shops. The interface evokes a warm Malaysian kopitiam menu and physical stamp card: calm, flat, clean, and human-made.

The design prioritizes fast scannability, high-contrast legibility, and one-handed mobile ergonomics (375px-first viewport, minimum 48px touch targets). Visual hierarchy relies on warm paper surfaces, crisp 1px stone borders, and typographic weight rather than heavy shadows, gradients, or decorative clutter.

**Strict Constraints (Never Violate):**
- NO eyebrow labels (no tiny uppercase text, kicker, or pill tag above headings).
- NO purple, indigo, or neon gradients anywhere.
- NO glassmorphism, glowing shadows, floating 3D shapes, sparkles, or confetti.
- NO generic dark-mode SaaS dashboard aesthetic.
- Use ONLY flat print surfaces, subtle 1px borders, and high-contrast ink tones.

## Colors

The palette draws from roasted kopi, cream paper, kopitiam ceramic ware, and kaya toast. Primary actions and text use deep roasted kopi brown (`#2C1A11`) on warm cream paper (`#FAF6F0`) and clean off-white cards (`#FFFFFF`). Semantic accents are reserved strictly for meaning: ceramic green (`#1F5E4B`) for progress, unlocked rewards, and correct answers; kaya amber (`#B85D19`) for streaks and low-timer highlights; brick red (`#B83B2A`) for errors and timeouts.

```yaml
colors:
  background: "#FAF6F0"
  surface: "#FFFFFF"
  on-surface: "#2C1A11"
  surface-tint: "#F5EFE6"
  on-surface-muted: "#6B5648"
  surface-track: "#EFE7DC"
  outline: "#E4D9CB"
  outline-strong: "#D8CBB9"
  primary: "#2C1A11"
  on-primary: "#FAF6F0"
  ceramic-green: "#1F5E4B"
  on-ceramic-green: "#FFFFFF"
  ceramic-green-tint: "#EDF5F1"
  kaya-amber: "#B85D19"
  brick-red: "#B83B2A"
  debug-surface: "#241914"
  on-debug-surface: "#FAF6F0"
  debug-danger: "#E87A6A"
```

## Typography

**Plus Jakarta Sans** provides a clean, geometric-humanist sans-serif voice across all headings, cards, and interactive controls, paired with **Spline Sans Mono** for developer debug timestamps. Numeric readouts (points, streaks, timers, and dates) use `tabular-nums` so counters never jitter.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
```

## Layout & Spacing

Mobile-first single-column layout targeting a 375px viewport with 16px horizontal page margins and a strict 4px/8px spacing rhythm. Interactive touch targets are at least 48px tall (52px for primary CTAs, 56px+ for trivia answer options) with 12px–16px vertical gaps for comfortable one-handed thumb use.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Flat print aesthetic with **no heavy drop shadows**. Depth and grouping are achieved through tonal paper shifts (`#FAF6F0` background, `#FFFFFF` cards, `#F5EFE6` callout bands) and crisp 1px warm stone borders (`#E4D9CB`). Active or selected trivia options step up to a 1.5px or 2px border with a subtle tinted fill.

## Shapes

Cards use a friendly 12px corner radius, while primary CTA buttons and feedback banners step down slightly to 10px for nested visual harmony. Progress bars and timer tracks use full pill radii.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, immediate, and restrained. Button presses and option selections respond within 100ms using color and border transitions only. Progress and timer bars update smoothly without decorative bounce, sparkles, or confetti.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  bar-fill:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Warm, neighbourly, and plain-spoken — like a friendly kopiuncle or auntie at the counter. Headings and labels use sentence case with no marketing fluff, no exclamation-mark hype, and no uppercase kickers. Numbers, dates, and Malaysia Time (`MYT`) stamps stay consistent across every screen.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
