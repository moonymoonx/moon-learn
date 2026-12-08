# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 (`output: "static"`) with vanilla CSS, TypeScript modules bundled for interactive controls, self-hosted OFL fonts (`Alumni Sans`, `Albert Sans`, `JetBrains Mono`), a central module registry (`src/platform/registry.ts`), and a theme-agnostic Bun script (`scripts/export-standalone.mjs`) that exports each registered learning module into a single standalone offline HTML file under `exports/`.

## Users

Builders, product engineers, and beginners using AI coding tools (Cursor, Claude Code, Codex CLI, OpenCode, Pi, Gemini CLI, and Antigravity) who want clear, interactive field guides covering agent skill systems and engineering playbooks.

## Product Purpose

Host independent, visually distinct interactive learning modules under one static platform hub (`/`) while compiling each module cleanly into a zero-dependency downloadable HTML file (`exports/<id>-field-guide.html`).

## Positioning

Unlike static Markdown READMEs or prompt cheat sheets, every module in `moon-learn` freezes real inspected metadata from its underlying repository (`SKILL.md`, playbooks, reference files, detector rules) into interactive benches, source X-rays, simulators, and prompt builders. Each module owns its own visual world inside `src/modules/<id>/` without cross-module style coupling.

## Operating Context

- Desktop reading at wide monitor widths (`1440px` to `1920px`), plus single-column mobile reading at `390px`.
- Platform catalog at `/` routing into `/impeccable` and `/pstack`, plus future modules registered in `src/platform/registry.ts`.
- Offline viewing via double-clicked HTML bundles in `exports/` (`file://` protocol compatibility with embedded CSS, IIFE JavaScript, and per-module base64 fonts).

## Capabilities and Constraints

- Confirmed standalone builds with no sibling source checkout required (`src/modules/impeccable/data/repo-snapshot.json` and `src/modules/pstack/data/pstack-snapshot.json`), paired with `bun run snapshot <id|all>`.
- Confirmed zero external network requests or CDN dependencies at runtime.
- Confirmed automated module isolation enforced by `bun run check:modules` (`scripts/check-modules.mjs`) preventing cross-module imports and validating neutral `data-guide-*` export hooks across all layouts.

## Brand Commitments

- **Platform Hub (`/`):** Neutral, legible directory shell (`src/pages/index.astro`) reading directly from `LEARNING_MODULES` with zero CSS imported from any module.
- **Impeccable Module (`/impeccable/*`, `exports/impeccable-field-guide.html`, `src/modules/impeccable/DESIGN.md`):** **Raked Timetable Slide-Rack** (`rw-timetable-slide-rack`) with lit goldenrod light-table bed (`--tt-goldenrod`), dark tinted-glass carbon-slate slides (`--tt-slate`), opaque bible-ivory reading panes (`--tt-ivory`), `-8deg` raked compact plates with `+8deg` counter-sheared labels, `0px` to `2px` corners, and semantic vermilion vs. bottle-green state cells.
- **pstack Module (`/pstack/*`, `exports/pstack-field-guide.html`, `src/modules/pstack/DESIGN.md`):** **Step-by-Step Skill Assembly Manual** (`games-toys-physics-play-brick-build-instructions`) with instruction-page sky-blue stud-grid masthead (`--bm-sky`), 4 booklet folder tabs opening seamlessly onto pure-white reading sheets (`--bm-sheet`), warm inventory yellow `1:1 PARTS` boxes (`--bm-yellow`), crisp black keyline bricks where only the active piece lights up in brick red (`--bm-red`), bottle-green proof checks (`--bm-green`), and an offline-capable `SKILL.md` brick builder.

## Evidence on Hand

- `src/modules/impeccable/data/repo-snapshot.json`: 24 Impeccable commands, 62 detector rules, 22 AI coding tool builds, 70 lines of `SKILL.src.md`.
- `src/modules/pstack/data/pstack-snapshot.json`: 60 poteto `pstack` skills (36 workflow skills, 24 `principle-*` skills), 22 playbooks in `poteto-mode/playbooks/`, 122 lines in `poteto-mode/SKILL.md`.
