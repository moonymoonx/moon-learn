---
name: Impeccable Field Guide
description: Raked Timetable Slide-Rack visual system for the Impeccable Field Guide routes and standalone bundle.
colors:
  goldenrod: "oklch(76.5% 0.155 84)"
  goldenrod-lit: "oklch(81.5% 0.152 86)"
  goldenrod-deep: "oklch(67.5% 0.145 81)"
  tick-rail: "oklch(73.2% 0.148 83)"
  station-surface: "oklch(78.5% 0.15 84)"
  gold-on-dark: "oklch(83% 0.155 86)"
  vermilion: "oklch(46% 0.17 29)"
  vermilion-wash: "oklch(46% 0.17 29 / 0.11)"
  vermilion-on-dark: "oklch(71% 0.165 29)"
  vermilion-fill: "oklch(44% 0.17 29)"
  bottle: "oklch(38% 0.08 152)"
  bottle-wash: "oklch(38% 0.08 152 / 0.12)"
  bottle-on-dark: "oklch(74% 0.13 152)"
  bottle-fill: "oklch(37% 0.085 152)"
  carbon: "oklch(17.5% 0.015 215)"
  slate: "oklch(21.5% 0.02 215)"
  slate-glass: "oklch(21.5% 0.02 215 / 0.92)"
  slate-ledge: "oklch(14% 0.015 215)"
  slate-raised: "oklch(28.5% 0.021 215)"
  slate-ink: "oklch(94.5% 0.015 88)"
  slate-muted: "oklch(76% 0.018 88)"
  slate-rule: "oklch(93% 0.025 88 / 0.16)"
  slate-edge: "oklch(93% 0.025 88 / 0.3)"
  ivory: "oklch(93.2% 0.028 88)"
  ivory-deep: "oklch(88.8% 0.032 86)"
  ivory-hover: "oklch(86% 0.038 86)"
  ivory-ink: "oklch(17.5% 0.015 215)"
  ivory-muted: "oklch(39% 0.016 215)"
  rule: "oklch(17.5% 0.015 215 / 0.22)"
  rule-heavy: "oklch(17.5% 0.015 215)"
  bed-grid-line: "oklch(17.5% 0.015 215 / 0.09)"
  focus-light: "oklch(17.5% 0.015 215)"
  focus-dark: "oklch(83% 0.155 86)"
typography:
  display-hero:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "clamp(3.6rem, 6vw, 5.85rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "-0.015em"
  display:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "clamp(3.1rem, 5.2vw, 5.1rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "clamp(2rem, 3.1vw, 2.95rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.01em"
  title-plate:
    fontFamily: "\"Alumni Sans\", \"Albert Sans\", Arial, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.3
  body-lead:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1.09375rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-small:
    fontFamily: "\"Albert Sans\", \"Helvetica Neue\", Arial, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  mono-code:
    fontFamily: "\"JetBrains Mono\", ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.58
  label:
    fontFamily: "\"JetBrains Mono\", ui-monospace, Menlo, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
rounded:
  none: "0px"
  xs: "2px"
spacing:
  shell-gutter: "32px"
  shell-gutter-mobile: "16px"
  band-y: "44px"
  band-y-mobile: "32px"
  pane-pad: "24px 28px"
  pane-pad-mobile: "18px 16px"
  slide-pad: "18px 20px"
  bench-pad: "14px"
  grid-gap: "16px"
  grid-gap-lg: "20px"
  btn-pad: "8px 18px"
  btn-compact-pad: "5px 12px"
  bed-grid: "48px"
components:
  button-primary:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.goldenrod-lit}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.btn-pad}"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.slate-raised}"
    textColor: "{colors.ivory}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.carbon}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.btn-pad}"
    height: "40px"
  button-outline-hover:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.carbon}"
  button-gold:
    backgroundColor: "{colors.goldenrod-lit}"
    textColor: "{colors.carbon}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.btn-compact-pad}"
    height: "32px"
  button-gold-hover:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.carbon}"
  tab-strip:
    backgroundColor: "{colors.ivory-deep}"
    textColor: "{colors.ivory-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 14px"
    height: "34px"
  tab-item-active:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.goldenrod-lit}"
  tab-item-dark-active:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.carbon}"
  nav-station:
    backgroundColor: "{colors.station-surface}"
    textColor: "{colors.carbon}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "3px 9px 3px 3px"
  nav-station-active:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.carbon}"
  cell-fail:
    backgroundColor: "{colors.vermilion-fill}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 9px"
    height: "22px"
  cell-pass:
    backgroundColor: "{colors.bottle-fill}"
    textColor: "{colors.ivory}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 9px"
    height: "22px"
  cell-tag:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.goldenrod-lit}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: "2px 9px"
    height: "22px"
  input-text:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ivory-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
    height: "40px"
  pane-ivory:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.ivory-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "{spacing.pane-pad}"
  slide-slate:
    backgroundColor: "{colors.slate-glass}"
    textColor: "{colors.slate-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "{spacing.slide-pad}"
---

# Design System: Impeccable Field Guide

## Overview

**Creative North Star: "The Raked Timetable Slide-Rack"**

The Impeccable Field Guide renders software craft documentation as a physical dissection table rather than a neutral SaaS handbook. Every route rests on a lit goldenrod light-table bed scored by a 48px architectural hair-grid, establishing high ambient clarity where condensed carbon display lettering sits directly on the brass-gold surface. Interactive benches, X-rays, and prompt assemblers mount as dark tinted-glass carbon-slate slides with specular top highlights and a weighted bottom ledge, while long-form comparisons and ledgers open on opaque bible-ivory prose panes capped by heavy carbon headers.

Compact controls—primary buttons, masthead navigation plates, and segmented instrument tabs—shear at `-8deg` with `+8deg` counter-sheared labels (`--rake` / `--unrake`), giving interactive triggers the unmistakable geometry of mechanical timetable plates while keeping reading panes strictly rectangular. Every color value uses perceptual OKLCH tuned for high contrast across light beds, ivory sheets, and dark slate instruments, with zero external CDN requests or runtime dependencies so online Astro routes and the standalone offline `impeccable-field-guide.html` export share identical fidelity.

**Split Visual Authority:** This design system governs only the Impeccable Field Guide module: `/impeccable`, `/impeccable/anatomy`, `/impeccable/playbook`, `/impeccable/craft-a-skill`, and `exports/impeccable-field-guide.html`, implemented in `src/modules/impeccable/styles/tokens.css`, `src/modules/impeccable/styles/theme.css`, and `src/modules/impeccable/layout.astro`. The sibling `pstack` module (`/pstack/*` and `exports/pstack-field-guide.html`) remains strictly isolated on the **Paper & Instruments** system (`src/modules/pstack/styles/tokens.css`, `src/modules/pstack/styles/theme.css`, `src/modules/pstack/layout.astro`). Never cross-import CSS, layouts, or components across `src/modules/<id>/` boundaries.

**Key Characteristics:**
- Lit goldenrod light-table bed (`oklch(76.5% 0.155 84)`) paired with a fixed 48px hairline SVG grid (`oklch(17.5% 0.015 215 / 0.09)`).
- Three-material plane separation: goldenrod bed for section framing, opaque bible-ivory panes for reading and ledgers, and translucent carbon-slate slides (`backdrop-filter: blur(8px)`) for interactive instruments.
- Raked `-8deg` compact action plates and segmented tab strips with `+8deg` upright text labels above `640px`, flattening cleanly to `0deg` grids on mobile.
- Knife-sharp `0px` corners across buttons, containers, and inputs (`2px` strictly on semantic status cells).
- Self-hosted OFL typography pairing condensed `Alumni Sans` uppercase display headings with neutral `Albert Sans` prose and tabular `JetBrains Mono` telemetry.

## Colors

A warm goldenrod architectural canvas anchored by deep blue-slate carbon neutrals and strict vermilion/bottle-green diagnostic states.

### Primary
- **Lit Goldenrod** (`oklch(76.5% 0.155 84)`, `--tt-goldenrod`): Core page canvas and sticky masthead ground that holds section display titles without enclosure cards.
- **Lit Highlight Goldenrod** (`oklch(81.5% 0.152 86)`, `--tt-goldenrod-lit`): Upper-left radial light-table hotspot (`22% 18%`), brand stamp resting surface, active navigation plate text, primary button label ink, and text selection highlight.
- **Deep Goldenrod** (`oklch(67.5% 0.145 81)`, `--tt-goldenrod-deep`): Outer vignette of the bed gradient and scrollbar track ground.
- **Tick-Rail Ochre** (`oklch(73.2% 0.148 83)`): Slightly recessed sticky chapter station rail (`.tt-tick-rail`) separating the primary masthead from page content.
- **Station Chip Gold** (`oklch(78.5% 0.15 84)`): Resting station plate surface inside the horizontal tick-rail before hover or active ivory selection.
- **Gold on Dark** (`oklch(83% 0.155 86)`, `--tt-gold-on-dark` / `--tt-focus-dark`): High-contrast amber-gold reserved for telemetry readouts, dark table headers, inline `code` on slate, active X-ray line numbers, SVG flow buses, and dark-surface focus outlines.

### Secondary
- **Vermilion Ink** (`oklch(46% 0.17 29)`, `--tt-vermilion`): Light-surface failure text in contrast rows (`>= 4.5:1` AA on ivory).
- **Vermilion Wash** (`oklch(46% 0.17 29 / 0.11)`, `--tt-vermilion-wash`): Subtle rose-terracotta tint behind beginner habit comparison columns.
- **Vermilion on Dark** (`oklch(71% 0.165 29)`, `--tt-vermilion-on-dark`): Dark-slide failure counter (`7 FAIL`), wrong drill option border, and targeted-verb outline indicator.
- **Vermilion Fill** (`oklch(44% 0.17 29)`, `--tt-vermilion-fill`): Solid status cell background for `FAIL`, `AI TELL`, `Deprecated`, `MISMATCH`, and station `03` with ivory ink.
- **Bottle Green Ink** (`oklch(38% 0.08 152)`, `--tt-bottle`): Light-surface verified craft text, repository reference paths, glossary location lines, and visited station checkmarks.
- **Bottle Green Wash** (`oklch(38% 0.08 152 / 0.12)`, `--tt-bottle-wash`): Subtle sage tint behind Impeccable architecture comparison columns.
- **Bottle Green on Dark** (`oklch(74% 0.13 152)`, `--tt-bottle-on-dark`): Dark-slide clean counter (`0 FAIL · 7 PASS`), progressive-disclosure playbook budget segment, live folder target path, and blueprint summary readout.
- **Bottle Green Fill** (`oklch(37% 0.085 152)`, `--tt-bottle-fill`): Solid status cell background for `PASS`, `QUALITY`, `CONFIRMED`, pressed verb keys, checked checkboxes, drill score pills, and station `04` with ivory ink.

### Neutral
- **Carbon Ink** (`oklch(17.5% 0.015 215)`, `--tt-carbon` / `--tt-ivory-ink` / `--tt-rule-heavy` / `--tt-focus-light`): Universal structural anchor—`h1`/`h2` display headings, `1px`/`1.5px`/`2px`/`3px` architectural rules, primary button fill, full-width telemetry strip, footer band, code plate ground, and light-surface focus ring.
- **Carbon Slate** (`oklch(21.5% 0.02 215)`, `--tt-slate`): Dark instrument table headers, `TimetableFilePeek` expanded body, default station code badge, and base hue for translucent slide panels.
- **Tinted-Glass Slate** (`oklch(21.5% 0.02 215 / 0.92)`): Translucent slide surface on `.tt-slate-slide` paired with `backdrop-filter: blur(8px)` so the goldenrod hair-grid dims softly behind interactive instruments.
- **Slate Ledge** (`oklch(14% 0.015 215)`): Weighted `4px` bottom border under `.tt-slate-slide` anchoring dark floating plates.
- **Raised Slate** (`oklch(28.5% 0.021 215)`, `--tt-slate-raised`): Hover and active line states inside dark slides, primary button hover fill, naive-prompt budget track fill, and active SVG diagram modules.
- **Slate Ink** (`oklch(94.5% 0.015 88)`, `--tt-slate-ink`): Warm off-white body and code foreground on dark slate and carbon plates.
- **Slate Muted** (`oklch(76% 0.018 88)`, `--tt-slate-muted`): Secondary labels, telemetry keys, unselected dark tabs, and inactive X-ray line numbers.
- **Slate Rule** (`oklch(93% 0.025 88 / 0.16)`, `--tt-slate-rule`): Hairline internal partitions inside dark slides and telemetry strips.
- **Slate Edge** (`oklch(93% 0.025 88 / 0.3)`, `--tt-slate-edge`): Crisp perimeter border on dark slides, dark tab strips, code plates, and SVG module frames.
- **Bible Ivory** (`oklch(93.2% 0.028 88)`, `--tt-ivory`): Opaque warm reading pane ground, specimen stage surface, form inputs, active dark-strip tabs, and chapter pager cards.
- **Deep Bible Ivory** (`oklch(88.8% 0.032 86)`, `--tt-ivory-deep`): Zebra-striped table rows, inline `code` fills on light panes, resting light tab-strip background, collapsed `TimetableFilePeek` header, and empty-search callouts.
- **Ivory Row Hover** (`oklch(86% 0.038 86)`): Interactive hover tint across command and detector ledger rows.
- **Ivory Muted** (`oklch(39% 0.016 215)`, `--tt-ivory-muted`): Secondary labels, specimen metadata bars, placeholder text, and pager direction headers on ivory surfaces.
- **Hairline Rule** (`oklch(17.5% 0.015 215 / 0.22)`, `--tt-rule`): Soft divider between horizontal sections, table rows, and callouts on light grounds.
- **Bed Grid Line** (`oklch(17.5% 0.015 215 / 0.09)`): Fixed `48px` architectural grid stroke drawn by `#tt-hair-grid` across the goldenrod canvas.

### Named Rules
**The Surface-Separated Semantic Contrast Rule.** Semantic vermilion and bottle-green tokens never cross brightness planes: light ivory panes strictly pair with dark-ink tokens (`--tt-vermilion` and `--tt-bottle`) or solid ivory-text badges (`--tt-vermilion-fill` and `--tt-bottle-fill`), while dark slate slides strictly pair with high-luminance tokens (`--tt-vermilion-on-dark`, `--tt-bottle-on-dark`, and `--tt-gold-on-dark`) to guarantee AA `>= 4.5:1` legibility.

**The Chromatic Restraint Rule.** The goldenrod hue owns only the light-table bed, masthead navigation plates, and high-visibility dark-mode accents (`--tt-gold-on-dark`); never wash large ivory reading panes in yellow or introduce purple/indigo accents outside the synthetic slop-specimen demo.

## Typography

**Display Font:** `"Alumni Sans"` (bundled OFL `fonts/alumnisans.ttf`, variable `100–900`, fallback `"Albert Sans", Arial, sans-serif`)
**Body Font:** `"Albert Sans"` (bundled OFL `fonts/albertsans.ttf`, variable `100–900`, fallback `"Helvetica Neue", Arial, system-ui, sans-serif`)
**Label/Mono Font:** `"JetBrains Mono"` (bundled OFL `fonts/jetbrainsmono.ttf`, variable `100–800`, fallback `ui-monospace, Menlo, Consolas, monospace`)

**Character:** Condensed, tightly tracked `Alumni Sans` uppercase headlines act like stamped timetable headers, counterbalanced by calm `Albert Sans` prose and crisp tabular `JetBrains Mono` for command paths, byte measurements, and rule IDs.

### Hierarchy
- **Display Hero** (`800`, `clamp(3.6rem, 6vw, 5.85rem)`, `0.86` line-height, `-0.015em` tracking, uppercase): Reserved exclusively for `.tt-hero-title` on `/` so the opening thesis locks into the first viewport without wrapping tall.
- **Display** (`800`, `clamp(3.1rem, 5.2vw, 5.1rem)`, `0.88` line-height, `-0.015em` tracking, uppercase): Chapter opener `h1` across `/anatomy`, `/playbook`, and `/craft-a-skill`.
- **Headline** (`700`, `clamp(2rem, 3.1vw, 2.95rem)`, `0.94` line-height, `-0.01em` tracking, uppercase): Major section `h2` band headings inside both the goldenrod bed and ivory sheets.
- **Title Plate** (`700`, `1.42rem`–`1.75rem`, `0.95`–`1` line-height, uppercase): Condensed `Alumni Sans` titles for the `.tt-brand-stamp` (`1.42rem`), `.tt-pager-title` / `.form-title` (`1.55rem`), `.xray-note-title` (`1.6rem`), and `.layer-title` (`1.75rem`).
- **Title** (`700`, `1.0625rem`, `1.3` line-height): `Albert Sans` `h3` headings for path columns, glossary terms, and cadence steps inside ivory panes.
- **Body Lead** (`400`, `1.09375rem` on chapter openers with `1.55` line-height and `68ch` max measure; `1.03125rem` on hero thesis with `1.52` line-height and `44ch` max measure): High-priority introductory paragraphs set directly on the goldenrod bed.
- **Body** (`400`, `1rem`, `1.6` line-height, `66ch` max measure): Standard reading prose across ivory panes and section descriptions, with `.tt-small` (`0.875rem`, `1.5` line-height) for secondary table/callout copy.
- **Mono Code** (`400`–`600`, `0.8125rem`, `1.58` line-height): Code blocks (`pre`), terminal commands, and source inspector lines (`0.8rem`).
- **Label** (`700`, `0.72rem`–`0.76rem`, `1.2` line-height, `0.04em`–`0.05em` tracking, uppercase, `.tt-tabular`): Navigation plates (`0.72rem`), tabs (`0.72rem`), status cells (`0.72rem`), table headers (`0.75rem`), and action buttons (`0.76rem`).

### Named Rules
**The Condensed-Uppercase Display Rule.** Every `Alumni Sans` heading (`h1`, `h2`, and title plates) renders uppercase with tight line-height (`0.86`–`1.0`) and never drops below `-0.015em` tracking; body copy and dense multi-sentence descriptions stay strictly in `Albert Sans`.

**The Tabular Instrument Mono Rule.** Use `JetBrains Mono` with `font-variant-numeric: tabular-nums` (`.tt-tabular`) strictly for measurements, line numbers, rule IDs, CLI syntax, and compact plate labels—never as decorative prose body text.

## Layout

Pages sit inside a centered `.tt-shell` container (`max-width: 1440px`, `padding-inline: 32px` on desktop and `16px` at `<= 760px`) above a fixed `48px` hair-grid backdrop. Sticky top chrome (`.tt-top-chrome`, active above `640px`) stacks two horizontal rails: a `50px`-minimum masthead (`IMPECCABLE FIELD GUIDE` brand stamp, 4-plate primary navigation strip, version pill, and cross-guide switch link) above a `36px`-minimum calibrated chapter tick-rail (`01 OVERVIEW` through `04 CRAFT` connected by hairlines, an inline section jump strip at `>= 1180px`, and a `2px` scroll-progress bar driven by `scaleX()`). Below `1180px`, section links collapse into a `.tt-mobile-toc` `<details>` drawer at the top of `<main>`.

On `/`, the first viewport uses `.tt-hero-fold` (`min-height: min(calc(100svh - 90px), 800px)`) with a `0.41fr / 0.59fr` `.tt-hero-stage` split (`gap: clamp(20px, 3vw, 36px)`) pairing hero copy on the left with `SlopCraftBench` on the right, anchored across the fold by a 4-column `.tt-carbon-bar.tt-fold-telemetry` strip. Inner chapters (`/anatomy`, `/playbook`, `/craft-a-skill`) open with `.tt-chapter-opener` (`34px` top, `28px` bottom, `1.5px solid var(--tt-carbon)` rule) containing the `h1`, `.tt-opener-lead`, and a 4-column `.tt-telemetry-strip`. Subsequent sections stack inside `.tt-band` containers (`44px` vertical padding on desktop, `32px` below `640px`, separated by `1px solid var(--tt-rule)`), alternating full-width dark `.tt-slate-slide` instruments (`18px 20px` padding; `14px` on `SlopCraftBench`) and `.tt-ivory-pane` reading sheets (`24px 28px` padding; `18px 16px` below `640px`). Major two-column grids (`.bench-grid`, `.xray-grid`, `.workbench-grid`) collapse to single columns at `<= 960px`, `.tt-hero-stage` and ledger tables collapse at `<= 1060px`, and 4-column telemetry strips break into `2x2` grids at `<= 820px`.

### Named Rules
**The Bed-Anchored Opener Rule.** Chapter titles, hero theses, and 4-column telemetry strips sit directly on the lit goldenrod bed rather than inside enclosing ivory cards; cards are reserved for structured reading sheets and multi-control instrument slides.

## Elevation & Depth

This system uses a **hybrid plane model** pairing hard architectural borders (`1px`–`4px`) with restrained, directional carbon shadows (`--tt-shadow-slide` and `--tt-shadow-pane`) plus subtle `backdrop-filter: blur(8px)` translucency strictly on `.tt-slate-slide` interactive boards. Reading panes remain flat against the bed with a `3px` carbon top bar and subtle lift, while floating slate slides add specular top/bottom edge highlights (`inset 0 1px 0` / `inset 0 -1px 0`) and a `4px` dark bottom ledge (`oklch(14% 0.015 215)`) to feel like heavy glass-and-slate instrument trays seated over the grid. Interactive feedback relies on crisp background inversions (`140ms cubic-bezier(0.22, 1, 0.36, 1)`) and `1px` active button press (`translateY(1px)`) rather than expanding hover shadows.

### Shadow Vocabulary
- **Slate Slide Tray** (`.tt-slate-slide` — `box-shadow: inset 0 1px 0 oklch(96% 0.02 88 / 0.34), inset 0 -1px 0 oklch(96% 0.02 88 / 0.12), 0 10px 24px oklch(17.5% 0.015 215 / 0.3), 0 24px 48px oklch(17.5% 0.015 215 / 0.2)`): Applied to every dark instrument slide (`SlopCraftBench`, `ArchitectureMap` schematic, `ContextBudgetMeter`, `SkillXRay` code pane, `InstinctDrill`, `CommandFinder` / `RuleExplorer` toolbars, `SkillPromptBuilder` outputs, and syntax switcher). Token `--tt-shadow-slide` defines the reusable base elevation (`inset 0 1px 0 oklch(95% 0.02 88 / 0.22), 0 8px 20px oklch(17.5% 0.015 215 / 0.26), 0 22px 44px oklch(17.5% 0.015 215 / 0.18)`).
- **Ivory Reading Pane** (`--tt-shadow-pane` — `box-shadow: 0 2px 6px oklch(17.5% 0.015 215 / 0.08), 0 10px 24px oklch(17.5% 0.015 215 / 0.1)`): Subtle grounding shadow beneath `.tt-ivory-pane` sheets so opaque paper sits cleanly above the goldenrod hair-grid.

### Named Rules
**The Specular-Ledge Slide Rule.** Only `.tt-slate-slide` interactive instruments carry tinted-glass `backdrop-filter: blur(8px)`, dual inset specular hairlines, and a `4px` bottom ledge; ivory panes, buttons, and table rows stay opaque and crisp without blur or heavy drop shadows.

## Shapes

The Raked Timetable Slide-Rack rejects soft rounded SaaS containers in favor of **knife-sharp orthogonal geometry** (`--tt-radius: 0px`) tempered only by microscopic `2px` corners (`--tt-radius-xs`) on compact semantic status cells. Directional energy comes from the **raked parallelogram plate** (`.tt-rake` applying `transform: skewX(-8deg)` paired with `.tt-unrake` applying `transform: skewX(8deg)` on an inner `inline-flex` label wrapper). At `<= 640px`, `--rake` and `--unrake` both reset to `0deg` inside `:root` so multi-column mobile grids align cleanly flush against container edges. Borders are explicit `1px` to `3px` solid carbon or translucent slate edges rather than borderless floating surfaces.

### Named Rules
**The Compact-Only Rake Rule.** Apply `--rake` (`-8deg`) exclusively to compact single-line triggers—action buttons (`.tt-btn`), masthead `.tt-nav-strip`, segmented `.tt-tab-strip`, and drill option plates—and always wrap inner text in `.tt-unrake` (`+8deg`) so labels stay upright; never shear multi-line prose panes, tables, inputs, or full-width slides.

**The Zero-Pill Corner Rule.** Keep `--tt-radius: 0px` across every button, input, tab strip, slide, and reading pane (`2px` `--tt-radius-xs` maximum on `.tt-cell-*` badges); rounded pills and `8px`+ rounded boxes belong solely to the synthetic slop simulation inside `SlopCraftBench`.

## Components

Every UI primitive couples crisp `1px` borders with instant `140ms` (`--tt-fast`) high-contrast state inversions and `2px` high-visibility focus outlines (`--tt-focus-light` on light surfaces, `--tt-focus-dark` inside dark plates).

### Buttons
Solid or outline rectangular plates (`--tt-radius: 0px`) typically raked `-8deg` with upright `+8deg` labels and square-capped inline SVG arrows (`stroke-width="2"`, `stroke-linecap="square"`).
- **Shape:** Knife-sharp rectangle (`0px` radius), `min-height: 40px` (`32px` on `.tt-btn-compact`), `1px solid` carbon border (`--tt-carbon`).
- **Primary (`.tt-btn-primary`):** Solid carbon background (`--tt-carbon`) with lit-goldenrod text (`--tt-goldenrod-lit`), `padding: 8px 18px` (`5px 12px` compact), `0.76rem` uppercase bold `JetBrains Mono` (`0.72rem` compact).
- **Hover / Focus / Active:** Transitions in `140ms cubic-bezier(0.22, 1, 0.36, 1)`; hover shifts primary to `--tt-slate-raised` with `--tt-ivory` text, active depresses `translateY(1px)`, and `:focus-visible` renders a `2px solid` outline at `2px` offset.
- **Secondary / Ghost / Dark-Surface Variants:** `.tt-btn-outline` uses transparent background with carbon ink and fills `--tt-ivory` on hover; `.tt-btn-ivory` starts on `--tt-ivory` and inverts to `--tt-carbon` / `--tt-ivory` on hover; `.tt-btn-gold` uses `--tt-goldenrod-lit` fill with carbon ink and shifts to `--tt-ivory` on hover for high visibility inside dark slate slides.

### Chips
Compact `2px`-radius (`--tt-radius-xs`) status cells and sequence tags rendered in `0.72rem` bold uppercase `JetBrains Mono` (`min-height: 22px`, `padding: 2px 9px`).
- **Style:** Three authoritative fills: `.tt-cell-fail` (`--tt-vermilion-fill` with `--tt-ivory` ink), `.tt-cell-pass` (`--tt-bottle-fill` with `--tt-ivory` ink), and `.tt-cell-tag` (`--tt-carbon` with `--tt-goldenrod-lit` ink).
- **State:** Static diagnostic or sequence markers inside tables, detector rows, briefs, and blueprint headers; never clickable pills.

### Cards / Containers
Two strict container archetypes prevent flat-gray SaaS uniformity across long-form pages.
- **Corner Style:** Strictly `0px` (`--tt-radius`).
- **Background:** `.tt-ivory-pane` uses opaque `--tt-ivory`; `.tt-slate-slide` uses `oklch(21.5% 0.02 215 / 0.92)` with `backdrop-filter: blur(8px)`.
- **Shadow Strategy:** Grounded `--tt-shadow-pane` on ivory sheets; `--tt-shadow-slide` plus dual specular inset hairlines on slate slides (see Elevation & Depth).
- **Border:** `.tt-ivory-pane` combines `1px solid var(--tt-carbon)` with a heavy `3px solid var(--tt-carbon)` top rule; `.tt-slate-slide` combines `1px solid var(--tt-slate-edge)` with a weighted `4px solid oklch(14% 0.015 215)` bottom ledge.
- **Internal Padding:** `24px 28px` on `.tt-ivory-pane` (`18px 16px` mobile, or `0` when housing edge-to-edge multi-column timetables like `.tt-path-board`); `18px 20px` on standard `.tt-slate-slide` instruments (`14px` on `SlopCraftBench`).

### Inputs / Fields
Sharp, opaque bible-ivory form controls designed for instant readability inside both ivory forms and dark filter toolbars.
- **Style:** `0px` radius, `1px solid var(--tt-carbon)` border, `--tt-ivory` background, `--tt-ivory-ink` text (`0.9375rem` `Albert Sans`), `min-height: 40px`, `padding: 8px 12px`; placeholders render in `--tt-ivory-muted` at `opacity: 1`. Custom checkboxes (`.tt-checkbox`) use `18px × 18px` `0px`-radius squares with `1.5px solid var(--tt-carbon)` stroke that fill `--tt-bottle-fill` with a rotated ivory CSS checkmark when checked.
- **Focus:** Inherits global `2px solid` focus ring (`--tt-focus-dark` gold inside `.tt-slate-slide` toolbars, `--tt-focus-light` carbon inside ivory forms) with `2px` offset.

### Navigation
Dual-rail timetable navigation plus raked segmented tab strips (completely separate from `pstack` sliding `.ks-thumb` tracks).
- **Masthead & Tick-Rail:** `.tt-brand-stamp` (`2px solid var(--tt-carbon)`, `--tt-goldenrod-lit`, `Alumni Sans 800`), `.tt-nav-strip.tt-rake` (4 bordered `32px`-tall plates inverting to `--tt-carbon` / `--tt-goldenrod-lit` on `.is-active`), `.tt-tick-rail` (`01`–`04` station badges in `carbon`, `slate-raised`, `vermilion-fill`, `bottle-fill` with green SVG checkmarks once visited via `localStorage`), and inline `.tt-toc-wrap` jumps (`>= 1180px`) collapsing to `.tt-mobile-toc` below `1180px`.
- **Raked Tab Strips (`.tt-tab-strip.tt-rake`):** Bordered horizontal strip of `.tt-tab` buttons (`min-height: 34px`, `padding: 6px 14px`, `1px` dividers) inverting to `--tt-carbon` / `--tt-goldenrod-lit` on light surfaces or `--tt-ivory` / `--tt-carbon` inside `.tt-slate-slide` containers; collapses into a 2-column or 3-column grid below `640px`.

### Signature Components
- **Specimen Dissection Board (`SlopCraftBench.astro`):** Viewport-1 dark-slate dual-pane laboratory pairing a live synthetic specimen stage (toggling `Default AI Slop` vs. `Impeccable Craft` or individual `/distill`, `/quieter`, `/typeset`, `/clarify` keys) against 7 clickable `antipatterns.json` detector hit rows (`FAIL` / `PASS`) and a live diagnosis bar.
- **Timetable Source Drawer (`TimetableFilePeek.astro`):** Collapsible `<details>` ledger row (`42px` `--tt-ivory-deep` summary bar with rotating square chevron and carbon `SOURCE` tag) expanding into a dark `--tt-slate` note header and `--tt-carbon` scrollable code plate (`max-height: 360px`).
- **Source X-Ray (`SkillXRay.astro`):** 6-zone architectural selector bar (`L1–L70`) synchronized with a scrollable carbon-slate line listing (gold indicator squares and tabular line numbers) and a sticky bible-ivory commentary pane (`top: 108px`).

## Do's and Don'ts

### Do:
- **Do** keep all Impeccable Field Guide routes (`/`, `/anatomy`, `/playbook`, `/craft-a-skill`, `impeccable-field-guide.html`) strictly on `TimetableLayout.astro`, `src/styles/timetable-tokens.css`, and `src/styles/timetable.css`.
- **Do** author every design token in OKLCH from `timetable-tokens.css` (`--tt-*`) and pair foreground/background tokens from matching brightness planes (`--tt-vermilion` / `--tt-bottle` on ivory; `--tt-vermilion-on-dark` / `--tt-bottle-on-dark` / `--tt-gold-on-dark` on slate).
- **Do** frame compact action plates, nav strips, and tab strips with `.tt-rake` (`-8deg`) + `.tt-unrake` (`+8deg`) above `640px`, and drop `--rake`/`--unrake` to `0deg` on small screens.
- **Do** keep corners sharp at `0px` (`--tt-radius: 0px`) across panes, buttons, and inputs, reserving `2px` (`--tt-radius-xs`) solely for `.tt-cell-fail`, `.tt-cell-pass`, and `.tt-cell-tag` status cells.
- **Do** theme browser surfaces (`::selection`, `caret-color`, custom scrollbars, `:focus-visible`, `.tt-tabular` numerals) from the `--tt-*` palette and rely solely on bundled OFL fonts (`Alumni Sans`, `Albert Sans`, `JetBrains Mono`) and inline square-cap `<svg>` icons.

### Don't:
- **Don't** import `src/styles/tokens.css`, `src/styles/global.css`, `src/layouts/BaseLayout.astro`, or `.ks-thumb` instrument strips into Impeccable pages—keep `pstack` (`/pstack/*`, `pstack-field-guide.html`) strictly isolated on Paper & Instruments.
- **Don't** place multi-line prose, tables, inputs, `.tt-ivory-pane` sheets, or `.tt-slate-slide` containers inside `.tt-rake` skew transforms.
- **Don't** introduce kickers or eyebrows above headings, rounded `8px`+ cards, pill buttons, purple/indigo accents, or hard offset neobrutalist shadows (`4px 4px 0`) into production UI surfaces (save slop patterns strictly for the synthetic specimen inside `SlopCraftBench`).
- **Don't** load external Google Fonts, icon libraries, or CDN scripts that break `file://` standalone HTML parity.
- **Don't** replace semantic SVG icons with Unicode glyph arrows/checkmarks or use `JetBrains Mono` as long-form reading copy.
