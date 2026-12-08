# Design System: pstack Field Guide

## Overview

**Visual System: Paper and Instruments**

This design system governs only the `pstack` learning module (`/pstack/*` and `exports/pstack-field-guide.html`), implemented in `src/modules/pstack/styles/tokens.css`, `src/modules/pstack/styles/theme.css`, and `src/modules/pstack/layout.astro`. It remains strictly isolated from sibling modules under `src/modules/`.

## Palette (`tokens.css`)

- **Paper grounds:** `--ks-paper` (`oklch(97.8% 0 0)`), `--ks-paper-raised` (`oklch(99.5% 0 0)`), `--ks-paper-deep` (`oklch(95% 0 0)`), `--ks-gray` (`oklch(92% 0 0)`), `--ks-gray-2` (`oklch(88% 0 0)`).
- **Neutral ink:** `--ks-ink` (`oklch(13% 0 0)`), `--ks-text` (`oklch(22% 0 0)`), `--ks-text-muted` (`oklch(46% 0 0)`), `--ks-text-faint` (`oklch(51% 0 0)`).
- **Kinpaku gold:** `--ks-kinpaku` (`oklch(84% 0.19 80.46)`), `--ks-kinpaku-vivid` (`oklch(87% 0.20 85)`), `--ks-kinpaku-rich` (`oklch(77% 0.13 82)`), `--ks-kinpaku-deep` (`oklch(61% 0.085 78)`), `--ks-on-gold` (`oklch(14% 0.018 95)`).
- **Verdigris patina:** `--ks-patina` (`oklch(70% 0.12 188)`), `--ks-patina-pale` (`oklch(82% 0.07 188)`), `--ks-patina-deep` (`oklch(45% 0.10 190)`), `--ks-patina-ink` (`oklch(41% 0.11 190)`).
- **Warning / failure:** `--ks-vermilion` (`oklch(52% 0.16 35)`).
- **Dark instrument strips:** `--ks-instrument` (`oklch(24% 0 0)`), `--ks-instrument-deep` (`oklch(17% 0 0)`), `--ks-instrument-raised` (`oklch(31% 0 0)`), `--ks-instrument-text` (`oklch(93% 0 0)`).

## Typography & Geometry

- **Fonts:** Bundled OFL `Alumni Sans` (display), `Albert Sans` (prose), and `JetBrains Mono` (code and metrics).
- **Radii:** `--ks-radius-xs: 2px`, `--ks-radius-sm: 3px`, `--ks-radius-md: 8px`, `--ks-radius-btn: 10px`, `--ks-radius-panel: 12px`, `--ks-radius-pill: 999px`.
- **Layout:** Left documentation rail (`.docs-rail`) paired with reading column (`.docs-main`) inside `--ks-shell-max: 1680px`, using hardware-inspired recessed tab tracks (`.ks-thumb`) and dark instrument panels.
