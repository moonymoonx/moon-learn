# Field Guides (`moon-learn`)

Interactive learning modules built with Astro static pages and bundled into standalone offline HTML files. Each learning path owns its own visual world, components, metadata snapshot, and design system doc under `src/modules/<id>/`, while sharing one central registry and one platform hub at `/`.

## Learning Modules

| Module | Web Path | Visual System | Offline Bundle |
|---|---|---|---|
| **Impeccable Field Guide** | `/impeccable` | Raked Timetable Slide-Rack | [`exports/impeccable-field-guide.html`](https://github.com/moonymoonx/moon-learn/blob/main/exports/impeccable-field-guide.html) |
| **pstack Field Guide** | `/pstack` | Step-by-Step Skill Assembly Manual | [`exports/pstack-field-guide.html`](https://github.com/moonymoonx/moon-learn/blob/main/exports/pstack-field-guide.html) |

## Offline Field Guides (Zero Install)

Every standalone HTML file bundles all chapters, interactive instruments, styles, scripts, and only the OFL fonts declared in that module's manifest. Save a file and double-click it to read offline.

```bash
curl -fsSL -o impeccable-field-guide.html https://raw.githubusercontent.com/moonymoonx/moon-learn/main/exports/impeccable-field-guide.html
curl -fsSL -o pstack-field-guide.html https://raw.githubusercontent.com/moonymoonx/moon-learn/main/exports/pstack-field-guide.html
```

## Local Development and Commands

This repository tracks frozen metadata snapshots inside each module's `data/` folder, so local builds need no external skill repositories.

```bash
bun install
bun run dev                  # Start local Astro dev server (hub at /, modules at /<id>)
bun run build                # Build the multi-page static site into dist/
bun run export:all           # Build dist/ and export every registered module into exports/
bun run export impeccable    # Build dist/ and export one module by id
bun run check:modules        # Enforce module import walls, layout hooks, and export parity
bun run verify               # Run export:all followed by check:modules
bun run snapshot all         # Refresh frozen metadata snapshots from local skill checkouts
```

## Repository Layout

```text
src/
  platform/                  # Shared non-visual code (registry, types, paths, controls, font helper)
  modules/
    impeccable/              # manifest.ts, layout.astro, styles/, components/, data/, DESIGN.md
    pstack/                  # manifest.ts, layout.astro, styles/, components/, data/, DESIGN.md
  pages/
    index.astro              # Platform hub listing every module from src/platform/registry.ts
    impeccable/              # Thin Astro routes for the Impeccable module
    pstack/                  # Thin Astro routes for the pstack module
exports/                     # Standalone single-file HTML bundles (zero runtime deps)
scripts/
  export-standalone.mjs      # Theme-agnostic offline bundler driven by registry + data-guide-* hooks
  check-modules.mjs          # Structural check enforcing module boundaries and hook contracts
  refresh-snapshot.mjs       # Unified snapshot refresher (impeccable, pstack, or all)
```

## Adding a New Learning Module

1. Create `src/modules/<id>/` with `manifest.ts`, `layout.astro`, `DESIGN.md`, `styles/`, `components/`, and `data/`. Put the five neutral hooks on `layout.astro`: `data-guide-chrome`, `data-guide-main`, `data-guide-toc`, `data-guide-footer`, `data-guide-nav="<slug>"`, plus `data-guide-hub` on the link back to `/`.
2. Add thin route pages under `src/pages/<id>/` and register the manifest in `src/platform/registry.ts`.
3. Run `bun run verify` to build the hub and routes, export `exports/<id>-field-guide.html`, and verify module isolation.
