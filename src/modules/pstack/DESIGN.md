---
name: pstack Field Guide
description: Step-by-Step Skill Assembly Manual visual system for the pstack Field Guide routes and standalone offline export.
colors:
  sky: "oklch(81.5% 0.072 236)"
  sky-deep: "oklch(74.5% 0.08 236)"
  sky-soft: "oklch(94.5% 0.024 236)"
  sky-ink: "oklch(26% 0.068 236)"
  sheet: "oklch(99.5% 0 0)"
  sheet-tint: "oklch(96.6% 0.005 236)"
  sheet-hover: "oklch(94.2% 0.008 236)"
  ink: "oklch(16.5% 0.014 240)"
  body: "oklch(24% 0.013 240)"
  muted: "oklch(44% 0.014 240)"
  ghost: "oklch(86% 0.009 240)"
  ghost-ink: "oklch(54% 0.012 240)"
  line: "oklch(16.5% 0.014 240 / 0.14)"
  line-strong: "oklch(16.5% 0.014 240 / 0.28)"
  keyline: "oklch(16.5% 0.014 240)"
  red: "oklch(47.5% 0.175 27)"
  red-hover: "oklch(41.5% 0.175 27)"
  red-wash: "oklch(47.5% 0.175 27 / 0.09)"
  yellow: "oklch(87.5% 0.138 88)"
  yellow-soft: "oklch(95.5% 0.052 88)"
  green: "oklch(40.5% 0.105 152)"
  green-wash: "oklch(40.5% 0.105 152 / 0.1)"
  code-bg: "oklch(19% 0.018 240)"
  code-raised: "oklch(26% 0.02 240)"
  code-ink: "oklch(95% 0.008 240)"
  code-muted: "oklch(75% 0.015 240)"
  code-accent: "oklch(86% 0.135 88)"
  code-rule: "oklch(95% 0.008 240 / 0.16)"
typography:
  display:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 3.8vw, 3.15rem)"
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.5vw, 2rem)"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.28
  brand-wordmark:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "1.42rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.03em"
  step-num:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.02em"
  step-inline:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
  tab-num:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 800
    lineHeight: 1
  body-lead:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.58
  body:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
  body-copy:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.975rem"
    fontWeight: 400
    lineHeight: 1.62
  body-small:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.52
  button:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 700
  parts-label:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 800
    letterSpacing: "0.03em"
  pill-label:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 800
    letterSpacing: "0.03em"
  mono-code:
    fontFamily: "\"JetBrains Mono\", ui-monospace, \"SFMono-Regular\", Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.58
rounded:
  stud: "2px"
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "12px"
spacing:
  shell-max: "1220px"
  gutter: "32px"
  gutter-mobile: "16px"
  band-y: "44px"
  band-y-mobile: "32px"
  spread-y: "38px 0 42px"
  spread-hero-y: "34px 0 38px"
  sheet-pad: "22px 24px"
  sheet-sky-pad: "20px 22px"
  sheet-pad-mobile: "16px"
  bench-pad: "16px"
  btn-pad: "8px 18px"
  btn-sm-pad: "5px 12px"
  seg-pad: "7px 14px"
  parts-pad: "5px 11px"
  pill-pad: "2px 9px"
  input-pad: "8px 12px"
  code-pad: "14px 16px"
  pager-pad: "16px 20px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "{colors.sheet}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "{spacing.btn-pad}"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.red-hover}"
    textColor: "{colors.sheet}"
  button-secondary:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "{spacing.btn-pad}"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.sky-soft}"
    textColor: "{colors.ink}"
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "{spacing.btn-pad}"
    height: "40px"
  button-dark-hover:
    backgroundColor: "{colors.sky-ink}"
    textColor: "{colors.sheet}"
  folder-tab:
    backgroundColor: "{colors.sky-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
    height: "42px"
  folder-tab-hover:
    backgroundColor: "{colors.sky-soft}"
    textColor: "{colors.ink}"
  folder-tab-active:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
  segmented-btn:
    backgroundColor: "{colors.sheet-tint}"
    textColor: "{colors.body}"
    rounded: "{rounded.sm}"
    padding: "{spacing.seg-pad}"
    height: "36px"
  segmented-btn-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  segmented-btn-red-active:
    backgroundColor: "{colors.red}"
    textColor: "{colors.sheet}"
  parts-box:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.parts-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.parts-pad}"
  pill-red:
    backgroundColor: "{colors.red}"
    textColor: "{colors.sheet}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.pill-pad}"
    height: "22px"
  pill-green:
    backgroundColor: "{colors.green}"
    textColor: "{colors.sheet}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.pill-pad}"
    height: "22px"
  pill-yellow:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.pill-pad}"
    height: "22px"
  pill-sky:
    backgroundColor: "{colors.sky-soft}"
    textColor: "{colors.sky-ink}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.pill-pad}"
    height: "22px"
  pill-neutral:
    backgroundColor: "{colors.sheet-tint}"
    textColor: "{colors.muted}"
    typography: "{typography.pill-label}"
    rounded: "{rounded.xs}"
    padding: "{spacing.pill-pad}"
    height: "22px"
  sheet-box:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.body}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.sheet-pad}"
  sheet-box-sky:
    backgroundColor: "{colors.sky-soft}"
    textColor: "{colors.body}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "{spacing.sheet-sky-pad}"
  assembly-instrument:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.body}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.bench-pad}"
  code-plate:
    backgroundColor: "{colors.code-bg}"
    textColor: "{colors.code-ink}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.sm}"
    padding: "{spacing.code-pad}"
  input-field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "{spacing.input-pad}"
    height: "40px"
  brick-active:
    backgroundColor: "{colors.red}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.xs}"
    padding: "8px 10px"
  brick-past:
    backgroundColor: "{colors.sheet-tint}"
    textColor: "{colors.ghost-ink}"
    rounded: "{rounded.xs}"
    padding: "8px 10px"
---

# Design System: pstack Field Guide

## Overview

**Creative North Star: "The Step-by-Step Skill Assembly Manual"**

The `pstack` Field Guide frames AI agent skill documentation as an illustrated brick-build instruction booklet rather than a gray developer wiki. Every route opens beneath an edge-to-edge sky-blue instruction masthead scored by a 14px SVG brick-stud border and four keyline-bordered folder tabs (`01 What & Why`, `02 How Skills Work`, `03 Daily Playbook`, `04 Build Your Own`) that fuse directly into the pure-white reading spread below.

Each spread relies on strict role separation: pure-white and lightly tinted sheets carry calm `Albert Sans` prose and UI labels, condensed `Alumni Sans` stamps the brand wordmark and instruction step numerals, `JetBrains Mono` stays strictly on literal code, commands, file paths, and `SKILL.md` previews, brick red highlights only the single active step or primary CTA, warm inventory yellow marks `1:1 PARTS` callouts and next-bag cards, and bottle green confirms verified checks and visited chapters. Surfaces remain flat—defined by `1.5px solid` dark keylines, molded `4px`–`12px` corners, and ghosted prior-step dimming—with self-hosted OFL fonts and zero runtime dependencies so live Astro routes and `exports/pstack-field-guide.html` match identically.

### Split Module Boundary

This design system governs exclusively the `pstack` learning module: `/pstack`, `/pstack/anatomy`, `/pstack/playbook`, `/pstack/make-it-yours`, and `exports/pstack-field-guide.html`. Its normative implementation lives in `src/modules/pstack/styles/tokens.css`, `src/modules/pstack/styles/theme.css`, `src/modules/pstack/layout.astro`, `src/modules/pstack/manifest.ts`, and `src/modules/pstack/components/*`. It replaces the retired Paper & Instruments (`--ks-*`) system and remains strictly isolated from the sibling Impeccable Field Guide module (`src/modules/impeccable/`, `--tt-*`). Never cross-import CSS, layouts, or components across `src/modules/<id>/` boundaries, and preserve all neutral `data-guide-*` DOM hooks (`data-guide-id`, `data-guide-chrome`, `data-guide-hub`, `data-guide-nav`, `data-guide-main`, `data-guide-footer`, `data-guide-rail-meta`, `data-guide-toc`, `data-guide-mobile-toc`) required by the standalone exporter.

**Key Characteristics:**
- Edge-to-edge sky-blue instruction masthead (`oklch(81.5% 0.072 236)`) with a 14px SVG brick-stud edge (`#bm-stud-pattern`) and 4 booklet folder tabs (gapped 2x2 brick grid with an inset red bottom rule below `720px`).
- Pure-white reading spreads (`oklch(99.5% 0 0)`) alternating with pale sky-tinted bands (`oklch(96.6% 0.005 236)`), bounded by `1.5px solid` keylines (`oklch(16.5% 0.014 240)`).
- Three-font division of labor: `Alumni Sans` for wordmark and step numerals, `Albert Sans` for headings, prose, and UI badges/metadata, and `JetBrains Mono` strictly for literal code, commands, paths, and `SKILL.md` previews.
- Flat depth using keylines, tonal washes, and ghosted prior bricks (`oklch(86% 0.009 240)` border / `oklch(54% 0.012 240)` ink), with zero drop shadows or blurred glass.
- Molded brick corners (`4px`, `6px`, `10px`, `12px`) with `2px` stud caps, isometric snap illustrations, and square-capped inline SVG icons; zero external network requests.

## Colors

A daylight instruction-booklet palette anchored by sky-blue structural framing, pure-white reading paper, charcoal keylines, and strict semantic brick accents.

### Primary
- **Instruction Sky** (`oklch(81.5% 0.072 236)`, `--bm-sky`): Edge-to-edge sticky masthead and folder-tab bar ground framing every chapter.
- **Deep Folder Sky** (`oklch(74.5% 0.08 236)`, `--bm-sky-deep`): Resting surface for inactive booklet folder tabs and custom scrollbar thumb.
- **Soft Sky Wash** (`oklch(94.5% 0.024 236)`, `--bm-sky-soft`): Interactive instrument headers (`.bm-bench-top`, `.bm-arch-top`, `.bm-builder-top`, `.bm-budget-top`), `.bm-sheet-box-sky`, `.bm-pill-sky` badges (with `oklch(26% 0.068 236 / 0.25)` border), footer ground, and light hover states.
- **Sky Ink** (`oklch(26% 0.068 236)`, `--bm-sky-ink`): Inline links, `.bm-pill-sky` text, piece analogies, `.bm-bench-peek-cta`, `.bm-snippet-toggle`, scrollbar hover, and `.bm-btn-dark` hover fill.
- **Active Brick Red** (`oklch(47.5% 0.175 27)`, `--bm-red`): Reserved strictly for the single active brick/step being snapped in, primary CTAs (`.bm-btn-primary`), active step badges (`.bm-step-inline-red`), active red segmented tabs (`.bm-seg-btn-red`), active chapter tab number and mobile inset indicator, scroll progress bar, caret, `:focus-visible` outlines, checkbox `accent-color`, isometric active brick fill, and dashed SVG snap arrows. Secondary labels on active red bricks use warm near-white (`oklch(96% 0.015 30)`).
- **Deep Brick Red** (`oklch(41.5% 0.175 27)`, `--bm-red-hover`): Hover state for `.bm-btn-primary`.
- **Brick Red Wash** (`oklch(47.5% 0.175 27 / 0.09)`, `--bm-red-wash`): Subtle alert surface behind loose-prompt trap callouts and missing readiness pills (bordered with `oklch(47.5% 0.175 27 / 0.35)`).

### Secondary
- **Inventory Yellow** (`oklch(87.5% 0.138 88)`, `--bm-yellow`): Strictly reserved for `1:1 PARTS` / `GENERATED FILE` callout boxes (`.bm-parts-box`), `.bm-pill-yellow` (`SOURCE` tags and incomplete readiness pills), loose-prompt active brick and isometric fill, `::selection` highlight, skip-link hover text, and next-bag pager hover fill.
- **Soft Inventory Yellow** (`oklch(95.5% 0.052 88)`, `--bm-yellow-soft`): Active section-jump link highlight (`.bm-toc-link.is-active`), next-bag pager resting ground (`.bm-pager-link-next`), everyday analogy callout (`.bm-arch-analogy` with `oklch(16.5% 0.014 240 / 0.22)` border), file drop-path box (`.bm-drop-box`), and template button hover tint.
- **Verified Bottle Green** (`oklch(40.5% 0.105 152)`, `--bm-green`): Verified pass pills (`.bm-pill-green`), visited chapter tab checkmarks (`.bm-tab-check`), clean context meter fill, and pass callout/check-pill ink.
- **Bottle Green Wash** (`oklch(40.5% 0.105 152 / 0.1)`, `--bm-green-wash`): Subtle confirmation surface behind guided-skill pass callouts and satisfied readiness pills (bordered with `oklch(40.5% 0.105 152 / 0.35)`).

### Neutral
- **Reading Sheet White** (`oklch(99.5% 0 0)`, `--bm-sheet`): Default page canvas, active folder tab, primary sheet boxes, form inputs, resting bricks, and light text on dark/red/green surfaces.
- **Sheet Tint** (`oklch(96.6% 0.005 236)`, `--bm-sheet-tint`): Alternating spread band ground (`.bm-spread-tint`), inline `code` fill, segmented control track, snap strip, diagram column backdrop, builder field cards, readiness boxes, bench footer, advanced table wrapper, and scrollbar track.
- **Sheet Hover** (`oklch(94.2% 0.008 236)`, `--bm-sheet-hover`): Declared neutral hover token in `tokens.css` (currently unused in active CSS rules).
- **Keyline Charcoal** (`oklch(16.5% 0.014 240)`, `--bm-ink` / `--bm-keyline`): Headings (`h1`–`h3`), `1.5px solid` crisp perimeter borders across tabs, cards, buttons, inputs, bricks, and code plates, dark button fill (`.bm-btn-dark`), and active neutral segmented/template buttons.
- **Body Charcoal** (`oklch(24% 0.013 240)`, `--bm-body`): Default prose copy across spreads, summaries, and checklist labels.
- **Muted Slate** (`oklch(44% 0.014 240)`, `--bm-muted`): Secondary descriptions (`.bm-small`), rail metadata, inactive section-jump links, placeholder text, and resting brick sub-labels.
- **Ghosted Brick Border** (`oklch(86% 0.009 240)`, `--bm-ghost`): Soft border applied to completed prior bricks (`.is-past`).
- **Ghosted Brick Ink** (`oklch(54% 0.012 240)`, `--bm-ghost-ink`): Receding text color for completed prior bricks (`.is-past`).
- **Hairline Divider** (`oklch(16.5% 0.014 240 / 0.14)`, `--bm-line`): Spread dividers, sub-rail bottom border, ledger column rules, table rows, inline `code` border, and inner card partitions.
- **Strong Divider** (`oklch(16.5% 0.014 240 / 0.28)`, `--bm-line-strong`): Segmented button separators, snap-strip border, meter tracks, collapsible bench-peek border, readiness borders, and toggle outlines.

### Dark Code Plates
- **Code Plate Ground** (`oklch(19% 0.018 240)`, `--bm-code-bg`): High-contrast dark slate ground for `.bm-code-plate` (`SKILL.md` previews, settings files, terminal logs, and `FilePeek` excerpts).
- **Code Plate Raised** (`oklch(26% 0.02 240)`, `--bm-code-raised`): Declared raised dark surface token in `tokens.css` (currently unused in active CSS rules).
- **Code Plate Ink** (`oklch(95% 0.008 240)`, `--bm-code-ink`): Near-white monospace code foreground.
- **Code Plate Muted** (`oklch(75% 0.015 240)`, `--bm-code-muted`): Secondary line numbers and muted annotations inside `PotetoModeXRay`.
- **Code Plate Accent** (`oklch(86% 0.135 88)`, `--bm-code-accent`): Warm amber-yellow highlight inside dark `PotetoModeXRay` headers and active line markers.
- **Code Plate Rule** (`oklch(95% 0.008 240 / 0.16)`, `--bm-code-rule`): Hairline dividers inside dark code panels.

### Named Rules
**The One-Active-Brick Rule.** Reserve brick red (`--bm-red`) strictly for the single active brick/step being snapped in, primary actions, active chapter indicators, focus outlines, and trap alerts. Never flood full cards or multiple simultaneous sections with red.

**The Inventory-Box Yellow Rule.** Use saturated inventory yellow (`--bm-yellow`) only for compact `1:1 PARTS` / `GENERATED FILE` callouts, `SOURCE` tags, loose-prompt active warnings, and highlight states; reading surfaces stay pure white (`--bm-sheet`) or pale sheet tint (`--bm-sheet-tint`).

## Typography

**Display & Numeral Font:** `"Alumni Sans"` (bundled OFL `fonts/alumnisans.ttf`, variable `100–900`, preloaded, fallback `"Albert Sans", Arial, sans-serif`, `--bm-font-display`)
**UI, Heading & Body Font:** `"Albert Sans"` (bundled OFL `fonts/albertsans.ttf`, variable `100–900`, preloaded, fallback `"Helvetica Neue", Arial, system-ui, sans-serif`, `--bm-font`)
**Code & Path Font:** `"JetBrains Mono"` (bundled OFL `fonts/jetbrainsmono.ttf`, variable `100–800`, fallback `ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`, `--bm-mono`)

**Character:** Condensed `Alumni Sans` stamps manual-cover identity onto the brand wordmark and bold step numerals (`STEP 01`, `01`–`04`), `Albert Sans` keeps every heading, paragraph, badge, and control approachable in plain English, and `JetBrains Mono` stays strictly on literal code, commands, file paths, and `SKILL.md` previews.

### Hierarchy
- **Display (`h1`)** (`800`, `clamp(2.15rem, 3.8vw, 3.15rem)`, `1.06` line-height, `-0.028em` tracking, `text-wrap: balance`, `Albert Sans`): Page opener titles across all four chapters (`1.8rem` on `/` below `720px`).
- **Headline (`h2`)** (`800`, `clamp(1.5rem, 2.5vw, 2rem)`, `1.15` line-height, `-0.02em` tracking, `text-wrap: balance`, `Albert Sans`): Major spread headings, often prefixed by a `.bm-step-inline` numeral badge.
- **Title (`h3`)** (`700`, `1.125rem`, `1.28` line-height, `Albert Sans`): Ledger column headers, bag links, and builder step group headings (`1.25rem` inside `PstackArchMap` detail headers, `1.02rem` inside `PstackPromptComposer` brick fields).
- **Display Wordmark & Step Numerals (`Alumni Sans`, `--bm-font-display`):** Actively rendered on `.bm-brand-wordmark` (`1.42rem`, `800`, `1` line-height, `0.03em` tracking, uppercase), `.bm-step-num` (`1.75rem`, `800`, `0.95` line-height, `0.02em` tracking), `.bm-step-inline` (`1.25rem`, `800`, `1` line-height, `0.02em` tracking), `.bm-tab-num` (`1.15rem`, `800`, `1` line-height), `.bm-brick-code` (`1.05rem`, `800`, `1` line-height), `.bm-piece-num`, `.bm-arch-step`, and `.bm-quick-num` (paired with `tabular-nums`).
- **Body Lead (`.bm-lead`)** (`400`, `1.0625rem`, `1.58` line-height, `58ch` max measure, `Albert Sans`): Chapter opening explanations (`0.9375rem` / `1.48` line-height on `/` below `720px`).
- **Body (`body.bm-body` & `.bm-copy`)** (`400`, `1rem` base / `0.975rem` section prose, `1.62` line-height, `66ch` max measure, `Albert Sans`): Primary reading prose.
- **Body Small & UI Metadata (`.bm-small`, `.bm-rail-meta`, `.bm-footer-meta`, `.bm-pager-dir`)** (`400`–`800`, `0.74rem`–`0.875rem`, `Albert Sans`): Secondary annotations, rail counters (`0.8125rem`, `600`, `tabular-nums`), footer notes (`0.8rem`, `600`), and pager direction labels (`0.74rem`, `800`, uppercase, `0.05em` tracking).
- **Parts & Pill Labels (`.bm-parts-box` / `.bm-pill` / `.bm-check-pill`)** (`700`–`800`, `0.74rem`–`0.76rem`, `0.03em` tracking, `tabular-nums`, `Albert Sans`): Compact `1:1 PARTS` callouts, status pills, and builder readiness badges.
- **Mono Code (`.bm-code-plate` & inline `code`)** (`400`, `0.8125rem`, `1.58` line-height on code plates; `0.875em` inline with `1px 6px` padding, `JetBrains Mono`): Reserved strictly for literal `SKILL.md` previews, settings files, CLI commands, slug inputs (`#sb-name`), file paths, and skip links.

### Named Rules
**The Three-Font Division Rule.** Use `Alumni Sans` (`--bm-font-display`) for the brand wordmark and instruction step numerals, `Albert Sans` (`--bm-font`) for all prose, headings, badges, and UI metadata, and `JetBrains Mono` (`--bm-mono`) exclusively for literal code, commands, file paths, and `SKILL.md` previews.

**The Readable Measure Rule.** Keep opening leads within `58ch` (`.bm-lead`) and body prose within `66ch` (`.bm-copy`) so first-time builders never face wall-to-wall documentation lines.

## Layout

Content lives inside a centered `.bm-shell` container (`max-width: 1220px`, `--bm-shell-max`) with `32px` horizontal gutters (`--bm-gutter`), tightening to `16px` at `<= 720px`. A sticky `.bm-top-chrome` header (`top: 0`, `z-index: 40`; `position: static` at `<= 720px`) stacks two horizontal rails:

1. **Sky-Blue Masthead (`.bm-masthead`):** Opens with a `14px` SVG stud strip (`8px` below `720px`), followed by the brand row (`PSTACK FIELD GUIDE` + `All guides` white keyline button, `10px` vertical padding; `6px` below `720px`) and a 4-column equal-width `.bm-folder-tabs` bar (`min-height: 42px`). On desktop, the active tab fills `--bm-sheet` and extends `margin-bottom: -1.5px` over the masthead border so it merges seamlessly into the page. At `<= 720px`, `.bm-tabs-bar` adds `10px` bottom padding and `.bm-folder-tabs` switches to a gapped `2x2` brick grid (`gap: 6px`) where every tab carries a full `1.5px solid var(--bm-keyline)` border, `4px` (`--bm-radius-xs`) corners, `min-height: 34px`, left-aligned text (`padding: 6px 8px`), and an active `box-shadow: inset 0 -3px 0 var(--bm-red)` bottom accent bar.
2. **Slim Section Sub-Rail (`.bm-subrail`):** Sits immediately below the masthead (`min-height: 40px`) pairing chapter metadata (`Bag 1 of 4 · 3 min`) on the left with inline `.bm-toc-link` anchors on the right, underscored by a `2.5px` scroll-progress bar. Below `900px`, the horizontal rail hides and reveals a `.bm-mobile-toc` `<details>` drawer at the top of `<main>`.

Pages progress through full-bleed `.bm-spread` bands (`38px` top / `42px` bottom padding, `1px solid var(--bm-line)` bottom divider; `.bm-spread-hero` uses `34px` / `38px`), alternating `--bm-sheet` and `.bm-spread-tint`. On `/pstack`, the opening spread uses `.bm-hero-grid` (`0.42fr / 0.58fr`, `28px 34px` gap) pairing left-column copy and CTAs with `PstackPromptBench` on the right, collapsing to one column at `<= 1040px`. Multi-column ledgers (`.bm-pieces-ledger` 4-col, `.bm-bags-ledger` 3-col) share a single `1.5px` keyline frame with `1px` internal dividers (`4 -> 2 -> 1` at `1040px` / `560px`; `3 -> 1` at `820px`). Each chapter closes with a 2-column `.bm-pager` (`Previous bag` white / `Next bag` soft-yellow, stacking at `<= 720px`) above a `.bm-footer` on `--bm-sky-soft`.

## Elevation & Depth

This system is **flat by construction**: zero outer drop shadows, zero ambient glows, and zero `backdrop-filter` blur appear anywhere in the `pstack` stylesheets or components. The single `box-shadow` rule in the entire module is a crisp flat inset bar (`box-shadow: inset 0 -3px 0 var(--bm-red)`) anchoring the active mobile folder tab at `<= 720px`. All other separation relies on three physical-manual techniques:

1. **Keyline weight:** `1.5px solid var(--bm-keyline)` frames interactive instruments, buttons, inputs, tabs, and active bricks; `1px solid var(--bm-line)` partitions spreads, columns, and table rows; `1px solid var(--bm-line-strong)` bounds control tracks, snap strips, meters, and collapsible peeks.
2. **Tonal plane stepping:** Sky blue (`--bm-sky`) anchors top navigation, soft sky (`--bm-sky-soft`) caps interactive benches and the footer, pure white (`--bm-sheet`) holds reading sheets, sheet tint (`--bm-sheet-tint`) grounds alternating bands and form field groups, and deep slate (`--bm-code-bg`) isolates dark code plates.
3. **Step-state ghosting:** In `PstackPromptBench` and `PstackArchMap`, completed prior bricks recede via `.is-past` (`--bm-ghost` border and `--bm-ghost-ink` ink) while the active brick snaps forward in `--bm-red`.

Motion stays brisk: state transitions run at `150ms cubic-bezier(0.22, 1, 0.36, 1)` (`--bm-fast` / `--bm-ease`), context meter bars animate at `220ms`, buttons depress `translateY(1px)` on `:active`, clickable bricks lift `translateY(-1px)` on `:hover`, and `@media (prefers-reduced-motion: reduce)` collapses all durations to `0.01ms`.

### Named Rules
**The Zero-Drop-Shadow Rule.** Never add outer drop shadows, ambient glows, blurred glass, or offset neobrutalist shadows (`4px 4px 0`) to `pstack` surfaces; convey separation through `1.5px` keylines, flat tonal washes, and (strictly on the active mobile brick tab) a flat `3px` inset red accent bar.

## Shapes

The Step-by-Step Skill Assembly Manual uses **molded brick geometry**—crisp, modest corner radii scaled strictly by container hierarchy rather than sharp `0px` plates or `999px` pill cards:

- **Stud caps (`2px`):** Top corners of CSS brick studs (`.bm-brick-studs span`, `.bm-stack-studs span`) and SVG stud-strip rectangles (`rx="2"`).
- **Micro badges, bricks & mobile tabs (`4px`, `--bm-radius-xs`):** Step badges (`.bm-step-inline`), `1:1 PARTS` boxes, status pills (`.bm-pill`), brick faces, inline `code`, hub link, TOC links, callouts, meters, collapsible `.bm-bench-peek`, template/drop buttons, and gapped mobile folder tabs (`<= 720px`).
- **Controls & inner modules (`6px`, `--bm-radius-sm`):** Action buttons (`.bm-btn`), segmented bars (`.bm-seg-bar`), code plates (`.bm-code-plate`), form inputs (`.bm-input`, `.bm-textarea`, `.bm-select`), outer top corners of the desktop folder tab strip, `.bm-snap-strip`, `FilePeek` drawers, and builder field/readiness/drop boxes.
- **Reading sheets & ledgers (`10px`, `--bm-radius-md`):** `.bm-sheet-box`, `.bm-sheet-box-sky`, `.bm-pager-link`, `.bm-pieces-ledger`, and `.bm-bags-ledger`.
- **Signature assembly instruments (`12px`, `--bm-radius-lg`):** Outer shells of interactive workbenches (`.bm-bench`, `.bm-arch`, `.bm-builder`, `.bm-budget`, and sibling chapter instruments).

Recurring visual motifs include the `14px` masthead stud strip (`width="24" height="14"` repeating SVG), protruding 2-stud and 3-stud brick caps, the isometric 3D brick icon (`36x26` SVG in `.bm-snap-strip`), dashed horizontal and vertical assembly arrows (`stroke-dasharray="4 3"` / `"3 3"` with square-capped heads), and `1.5px` keylines.

### Named Rules
**The Molded-Corner Hierarchy Rule.** Never exceed `12px` (`--bm-radius-lg`) on containers or apply `999px` pill radii to cards, buttons, or badges; step radius down cleanly from `12px` benches to `10px` sheets, `6px` controls, and `4px` bricks/pills.

## Components

Every interactive primitive pairs a `1.5px solid var(--bm-keyline)` border with `150ms` flat transitions and a `2px solid var(--bm-red)` `:focus-visible` ring (`outline-offset: 2px`).

### Buttons
Flat rectangular triggers (`6px` radius, `1.5px solid var(--bm-keyline)`, `min-height: 40px`, `padding: 8px 18px`, `0.9rem` bold `Albert Sans`; `.bm-btn-sm` compacts to `min-height: 32px`, `padding: 5px 12px`, `0.8125rem`).
- **Primary (`.bm-btn-primary`):** `--bm-red` fill with `--bm-sheet` text; hovers to `--bm-red-hover`. Used for the hero CTA and `Download SKILL.md`.
- **Secondary (`.bm-btn-secondary`):** `--bm-sheet` fill with `--bm-ink` text; hovers to `--bm-sky-soft`. Used for alternate routes and step prev/next controls.
- **Dark (`.bm-btn-dark`):** `--bm-ink` fill with `--bm-sheet` text; hovers to `--bm-sky-ink`. Used for playback (`Play all 4 steps`) and copy buttons.
- **Disabled / Active:** `:active` shifts `translateY(1px)`; `:disabled` drops to `opacity: 0.45` with `cursor: not-allowed`.

### Segmented Controls
Molded brick toggle strips (`.bm-seg-bar`, `6px` radius, `1.5px solid var(--bm-keyline)`, `--bm-sheet-tint` track) with `.bm-seg-btn` items (`min-height: 36px`, `padding: 7px 14px`, `0.84rem` weight `600`, `1px solid var(--bm-line-strong)` dividers). Hover fills `--bm-sky-soft`; active neutral tabs invert to `--bm-ink` / `--bm-sheet`; active primary tabs (`.bm-seg-btn-red`) fill `--bm-red` / `--bm-sheet`.

### Chips, Status Pills & 1:1 Parts Boxes
Compact `4px`-radius (`--bm-radius-xs`) `Albert Sans` labels with `tabular-nums`:
- **1:1 Parts Box (`.bm-parts-box`):** `--bm-yellow` fill, `--bm-ink` text, `1.5px solid var(--bm-keyline)`, `padding: 5px 11px`, `0.76rem` weight `800`, `0.03em` tracking.
- **Status Pills (`.bm-pill`):** `min-height: 22px`, `padding: 2px 9px`, `0.74rem` weight `800` across `.bm-pill-red`, `.bm-pill-green`, `.bm-pill-yellow`, `.bm-pill-sky`, and `.bm-pill-neutral`.
- **Inline Step Badges (`.bm-step-inline`):** `min-width: 34px`, `height: 30px`, `padding: 0 9px`, `4px` radius, `1.25rem` `Alumni Sans` weight `800`, `--bm-ink` (or `--bm-red` on `.bm-step-inline-red`) with `--bm-sheet` numerals.

### Cards, Sheets & Wrapping Code Plates
- **Sheet Boxes (`.bm-sheet-box` / `.bm-sheet-box-sky`):** `10px` radius, `1.5px solid var(--bm-keyline)`, `--bm-sheet` (`22px 24px`) or `--bm-sky-soft` (`20px 22px`), tightening to `16px` at `<= 720px`.
- **Code Plates (`.bm-code-plate`):** `6px` radius, `1.5px solid var(--bm-keyline)`, `--bm-code-bg` fill, `--bm-code-ink` `0.8125rem` `JetBrains Mono`, `padding: 14px 16px`. Interactive code preview plates (`.bm-bench-code`, `.bm-budget-code`, `.bm-skill-preview`) enforce `white-space: pre-wrap; word-break: break-word` so long lines wrap cleanly on mobile without clipping.
- **Source File Drawer (`FilePeek.astro`):** Collapsible `<details class="bm-peek">` (`6px` radius, `1.5px` keyline, `--bm-sheet-tint` summary bar with rotating square chevron, `.bm-pill-yellow` `SOURCE` badge, and file path) expanding to a `--bm-sheet` note and scrollable `.bm-code-plate` (`max-height: 320px`).

### Inputs / Fields
Crisp white controls (`.bm-input`, `.bm-textarea`, `.bm-select`) styled with `6px` radius, `1.5px solid var(--bm-keyline)`, `--bm-sheet` ground, `--bm-ink` `0.9375rem` `Albert Sans` (`min-height: 40px`, `padding: 8px 12px`; `.bm-textarea` `min-height: 86px`, `.bm-textarea-sm` `min-height: 60px`, vertical resize). Multi-line trigger descriptions (such as `#sb-desc` in `PstackPromptComposer`) use `<textarea rows="2" class="bm-textarea bm-textarea-sm">` so long triggers never clip horizontally. Placeholders render in `--bm-muted` at `opacity: 1`; native checkboxes (`.bm-check-input`) are `16px × 16px` with `accent-color: var(--bm-red)`.

### Navigation
- **Booklet Folder Tabs (`.bm-folder-tabs`):** Four chapter tabs (`01`–`04` in `Alumni Sans`) in the sky-blue masthead; visited non-active chapters show a green inline SVG checkmark (`.bm-tab-check`) persisted via `localStorage` (`pstack-learn-visited`). Below `720px`, tabs become a gapped `2x2` grid (`gap: 6px`) of `4px`-radius bordered bricks with `box-shadow: inset 0 -3px 0 var(--bm-red)` on `.is-active`.
- **Section Sub-Rail & Mobile Drawer:** Inline `.bm-toc-link` anchors highlighted by `IntersectionObserver` (`--bm-yellow-soft`) above `900px`, switching to `.bm-mobile-toc` below `900px`.
- **Chapter Pager (`.bm-pager`):** `10px`-radius keyline cards (`16px 20px`) linking `Previous bag` (`--bm-sheet`) and `Next bag` (`--bm-yellow-soft`, hovering to `--bm-yellow`).

### Signature Interactive Instruments
- **Step-by-Step Assembly Bench (`PstackPromptBench.astro`):** `12px`-radius interactive laboratory (`156px` 4-brick column + `1fr` stage column, `18px` gap, collapsing to 1 column with a `2x2` brick selector at `<= 820px`). Above the active step card sits `.bm-snap-strip`: an isometric 3D brick SVG + active step label (`.bm-iso-brick`, `--bm-red` in Guided Skill / `--bm-yellow` in Loose Prompt) wired by a horizontal dashed red SVG arrow (`.bm-snap-arrow`, hidden below `520px`) directly into the `TASK` slot. Steps through `01 Router` -> `02 Recipe` -> `03 Tool` -> `04 Check` with `2200ms` playback, clean vs. crowded context meter, and a collapsible `<details class="bm-bench-peek">` raw-file drawer toggling between wrapped plain `SKILL.md` rules and observed terminal logs.
- **4-Layer Brick Stack Explorer (`PstackArchMap.astro`):** `12px`-radius split cutaway (`0.34fr / 0.66fr`, collapsing at `<= 900px`) syncing a top segmented tab strip and `Alumni Sans` `BRICK 01 OF 04` counter with a vertical 4-brick stack (3-stud faces connected by dashed downward arrows, active layer in `--bm-red`, prior layers ghosted in `--bm-ghost`) against a right-hand explanation pane with a soft-yellow analogy box and embedded `FilePeek` drawer.
- **Model & Budget Configurator (`ModelBudgetSimulator.astro`):** `12px`-radius 2-step workbench (`0.46fr / 0.54fr`, collapsing at `<= 900px`) pairing AI app and budget segmented controls with a live generated file path, copy button, wrapped `.bm-budget-code` preview (`white-space: pre-wrap; word-break: break-word`), and collapsible per-role assignment table.
- **Offline `SKILL.md` Brick Builder & Prompt Composer (`PstackPromptComposer.astro`):** `12px`-radius dual-mode workbench (`Build Your Own SKILL.md` vs. `Practice a /poteto-mode Prompt`, `0.48fr / 0.52fr` collapsing at `<= 920px`). Includes starter templates, numbered brick fields (`01`–`04`) with a multi-line `<textarea rows="2">` description field, live `4-BRICK QUALITY CHECK` readiness pills, wrapped live `SKILL.md` preview, one-click `Download SKILL.md` (`Blob`) and copy buttons, and a soft-yellow drop-path selector (`Cursor`, `Claude Code`, `Codex CLI`, `Antigravity`).

## Do's and Don'ts

### Do:
- **Do** author every `pstack` color token in OKLCH from `src/modules/pstack/styles/tokens.css` (`--bm-*`) and preserve strict semantic separation: sky blue for framing, white/tint for reading, brick red for the single active brick or CTA, yellow for `1:1 PARTS` callouts, and bottle green for verified checks.
- **Do** uphold the three-font split: `Alumni Sans` (`--bm-font-display`) for the brand wordmark and step numerals, `Albert Sans` (`--bm-font`) for headings, body prose, and all non-code badges/metadata, and `JetBrains Mono` (`--bm-mono`) exclusively for literal code, commands, file paths, and `SKILL.md` previews.
- **Do** keep surfaces flat with `1.5px solid var(--bm-keyline)` borders and molded corners stepped across `4px`, `6px`, `10px`, and `12px` (using `box-shadow: inset 0 -3px 0 var(--bm-red)` only on active mobile folder tabs).
- **Do** wrap interactive code previews (`white-space: pre-wrap; word-break: break-word`) and use multi-line `<textarea>` fields for skill descriptions so narrow viewports never clip text.
- **Do** preserve all neutral `data-guide-*` hooks in `layout.astro`, `:focus-visible` `2px solid var(--bm-red)` outlines, `prefers-reduced-motion: reduce` overrides, and self-hosted OFL fonts + inline SVG icons so `exports/pstack-field-guide.html` works offline.

### Don't:
- **Don't** import `src/modules/impeccable/` styles, layouts, `--tt-*` tokens, `-8deg` raked plates, or retired Paper & Instruments (`--ks-*`) tokens into `pstack`.
- **Don't** add outer drop shadows, ambient glows, `backdrop-filter: blur(...)`, hard offset shadows (`4px 4px 0`), or `999px` pill cards to `pstack` components.
- **Don't** use `JetBrains Mono` on non-code UI badges, metadata labels, or explanatory prose.
- **Don't** add kickers or eyebrows above headings, flood full reading spreads with yellow or red, or replace inline SVG icons with raw Unicode glyphs.
- **Don't** load external Google Fonts, third-party CDNs, or icon libraries that break `file://` standalone HTML parity.
