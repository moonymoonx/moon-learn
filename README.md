# Impeccable Field Guide (`moon-learn`)

Interactive learning guides built with Astro using Impeccable's **Paper and Instruments** visual system, starting with the **Impeccable Field Guide** — an interactive breakdown of the What, Why, and How behind `impeccable-moon` and modular AI skill design.

## Quick Offline Viewing (Zero Install)

Want to read it immediately in any local browser without running Node or a server? Download [`impeccable-field-guide.html`](./impeccable-field-guide.html) (`~914 KB`, self-contained with all 4 chapters, interactive instruments, CSS, JS, and OFL fonts):

- On GitHub, open [`impeccable-field-guide.html`](https://github.com/moonymoonx/moon-learn/blob/main/impeccable-field-guide.html) and click **Download raw file**.
- Or save via terminal:

```bash
curl -fsSL -o impeccable-field-guide.html https://raw.githubusercontent.com/moonymoonx/moon-learn/main/impeccable-field-guide.html
```

Double-click the saved file to open it directly offline.

## Local Development & Commands

This repository bundles its frozen metadata snapshot in [`src/data/repo-snapshot.json`](./src/data/repo-snapshot.json), so building and running it requires no parent `impeccable-moon` checkout.

```bash
bun install
bun run dev                # Start local Astro dev server
bun run build              # Build multi-page static site into dist/
bun run export:standalone  # Rebuild dist/ and bundle single-file impeccable-field-guide.html
```

### Refreshing Metadata from `impeccable-moon`

If commands, rules, or supported tools change in a local clone of `impeccable-moon`, regenerate the snapshot and standalone bundle:

```bash
IMPECCABLE_SOURCE_REPO=../impeccable-moon bun run snapshot:refresh
bun run export:standalone
```

## Bundled Agent Skills

This repository includes the 60 poteto [`pstack`](https://github.com/poteto/pstack) skills under [`.agents/skills/`](./.agents/skills/) (MIT licensed in [`.agents/PSTACK-LICENSE`](./.agents/PSTACK-LICENSE)).
