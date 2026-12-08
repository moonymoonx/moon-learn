---
version: 1
slug: "src-pages-pstack-index-astro"
primary_target: "src/pages/pstack/index.astro"
related_targets: ["src/pages/pstack/anatomy.astro","src/pages/pstack/playbook.astro","src/pages/pstack/make-it-yours.astro"]
---

# Surface Brief: pstack Field Guide

## Mode & Scope
- Mode: `read`
- Scope: Full `pstack` learning module (`src/pages/pstack/{index,anatomy,playbook,make-it-yours}.astro`, `src/modules/pstack/*`, `exports/pstack-field-guide.html`).

## Audience & Job
- Non-engineer builder who has never built an AI agent skill before.
- Wants to understand in plain English what agent skills are, why loose prompts drift, how `pstack` coordinates skills and rules, and how to build and download their own working `SKILL.md`.
- Visual world must feel engaging and memorable without distracting from reading comprehension.

## Constraints
- Code-led Read build path.
- Strict module isolation: zero edits to `src/modules/impeccable/`, `src/pages/impeccable/`, `src/pages/index.astro`, `exports/impeccable-field-guide.html`, or `scripts/export-standalone.mjs`.
- Preserve all 6 neutral `data-guide-*` hooks so offline single-file bundling (`exports/pstack-field-guide.html`) and `bun run verify` pass automatically.
- Self-hosted OFL fonts only (`Alumni Sans`, `Albert Sans`, `JetBrains Mono`), zero external CDN calls, zero runtime dependencies.

## Direction contract
- THESIS: Turn `pstack` from a dry gray engineer reference wiki into a hands-on Step-by-Step Skill Assembly Manual where a first-time builder snaps together one clear piece at a time (`Router -> Recipe -> Tool -> Check`) and leaves with a real downloadable `SKILL.md`. Refuses the default left-sidebar gray documentation template and staff-engineer jargon walls.
- OWN-WORLD: Calm instruction-page sky blue (`oklch(82% 0.075 235)`) framing masthead with subtle geometric stud-grid edge and crisp black keyline borders (`oklch(17% 0.015 240)`), pure-white reading spreads (`oklch(99.5% 0 0)`), brick red (`oklch(48% 0.175 27)`) reserved strictly for the one active brick/step being snapped in and primary CTA, warm inventory yellow (`oklch(86% 0.145 88)`) strictly for `1:1 PARTS` call-out boxes, bottle green (`oklch(42% 0.105 152)`) for verified checks, crisp `Albert Sans` body prose (`64ch`–`70ch`), bold `Alumni Sans` / `Albert Sans` step numerals, and `JetBrains Mono` strictly for file names, commands, and live code.
- STORY: The learner arrives unsure what an agent skill even is, immediately plays with a 4-step Loose Prompt vs. Guided Skill trace in Viewport 1, snaps the 4 layers together in Chapter 2, practices picking starter skills in Chapter 3, and builds and downloads their own working `SKILL.md` in Chapter 4.
- FIRST VIEWPORT: Edge-to-edge sky-blue instruction masthead with `PSTACK FIELD GUIDE`, `All guides` hub link, and 4 booklet folder tabs (`01 What & Why` active in pure white, `02 How Skills Work`, `03 Daily Playbook`, `04 Build Your Own`) above a slim section-jump rail. Below sits a calm pure-white 2-column spread: left column carries `Teach your AI how to work, once`, two plain-English sentences, and brick-red primary button `Try Step 1`; right column carries `STEP 01` interactive assembly bench with a cornered yellow `1:1 PARTS` box (`Router`, `Recipe`, `Tool`, `Check`), ghosted prior bricks, brick-red active brick with dashed SVG arrow, and playable `Loose Prompt` vs. `Guided Skill` trace (`18% clean context` vs. `84% crowded`). Next section (`How the four pieces click together`) peeks cleanly near the fold.
- FORM: Winning catalog challenger `games-toys-physics-play-brick-build-instructions` (beat Assigned #4 on both audience identification and product clarity), `seed:266a1e20a31d2e36`.
- FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
