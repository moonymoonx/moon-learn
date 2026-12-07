# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 (`output: "static"`) with vanilla CSS, TypeScript modules bundled for interactive controls, self-hosted OFL fonts (`Alumni Sans`, `Albert Sans`, `JetBrains Mono`), and a custom Bun script that exports each multi-page guide into a single standalone offline HTML file.

## Users

Builders, product engineers, and beginners using AI coding tools (Cursor, Claude Code, Codex CLI, OpenCode, Pi, Gemini CLI, and Antigravity) who want clear, interactive documentation explaining how Impeccable and pstack work and how to direct them effectively.

## Product Purpose

Teach the architecture, daily workflow, command/skill vocabulary, and customization patterns of agent skill systems (`impeccable` and `pstack`) inside zero-dependency interactive field guides that run both online via Astro and offline as single downloadable HTML files.

## Positioning

Unlike static Markdown READMEs or prompt cheat sheets, every guide in `moon-learn` freezes real inspected metadata from the underlying skill repositories (`SKILL.md`, playbooks, reference files, detector rules) into interactive benches, source X-rays, simulators, and prompt builders wrapped in Impeccable's **Paper and Instruments** visual system.

## Operating Context

- Desktop reading at wide monitor widths (`1440px` to `1920px`) with a sticky chapter/TOC navigation rail, plus single-column mobile reading at `390px`.
- Offline viewing via double-clicked `impeccable-field-guide.html` and `pstack-field-guide.html` files downloaded directly from GitHub (`file://` protocol compatibility with embedded CSS, IIFE JavaScript, and base64 fonts).

## Capabilities and Constraints

- Confirmed standalone builds with no sibling source checkout required (`src/data/repo-snapshot.json` and `src/data/pstack-snapshot.json`), paired with refresh scripts (`snapshot:refresh`, `snapshot:pstack`) when syncing against local checkouts.
- Confirmed zero external network requests or CDN dependencies at runtime.
- Confirmed user request: add a pstack Field Guide inside `moon-learn` matching the structure and Paper and Instruments design system of the existing Impeccable Field Guide (platform, stack, and offline single-file deliverable inferred directly from the incumbent `moon-learn` architecture).

## Brand Commitments

Preserve the incumbent Paper and Instruments system (`oklch(97.8% 0 0)` neutral paper, `--ks-ink`, `--ks-kinpaku` strictly on hardware LEDs/tags/action arrows, `--ks-patina-deep` on text links/state, pill instrument strips with sliding `.ks-thumb` caps, flat hairline paper panels).

## Evidence on Hand

- `src/data/repo-snapshot.json`: 24 Impeccable commands, 62 detector rules, 22 AI coding tool builds, 70 lines of `SKILL.src.md`.
- Source skills in `/home/antigravity/.agents/skills/`: 60 poteto `pstack` skills (36 workflow skills, 24 `principle-*` skills), 22 playbooks in `poteto-mode/playbooks/`, 123 lines in `poteto-mode/SKILL.md`.
