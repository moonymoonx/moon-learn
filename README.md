# Field Guides (`moon-learn`)

Interactive field guides built with Astro on the Paper and Instruments design system. This repository publishes two self-contained guides that open in any browser with zero install.

## Offline Field Guides (Zero Install)

Both standalone HTML files bundle all chapters, interactive instruments, styles, scripts, and OFL fonts. Save either file and double-click it to read offline.

### 1. pstack Field Guide (`pstack-field-guide.html`)

Covers poteto's `pstack` workflow across 4 chapters and 9 interactive instruments.

- Open [`pstack-field-guide.html`](https://github.com/moonymoonx/moon-learn/blob/main/pstack-field-guide.html) on GitHub and click **Download raw file**.
- Or save it from a terminal.

```bash
curl -fsSL -o pstack-field-guide.html https://raw.githubusercontent.com/moonymoonx/moon-learn/main/pstack-field-guide.html
```

### 2. Impeccable Field Guide (`impeccable-field-guide.html`)

Covers `impeccable-moon` and modular AI skill design across 4 chapters and 8 interactive instruments.

- Open [`impeccable-field-guide.html`](https://github.com/moonymoonx/moon-learn/blob/main/impeccable-field-guide.html) on GitHub and click **Download raw file**.
- Or save it from a terminal.

```bash
curl -fsSL -o impeccable-field-guide.html https://raw.githubusercontent.com/moonymoonx/moon-learn/main/impeccable-field-guide.html
```

## Local Development and Commands

This repository tracks frozen metadata snapshots under `src/data/`. Local builds need no external skill repositories.

```bash
bun install
bun run dev                # Start the local Astro dev server
bun run build              # Build the multi-page static site into dist/
bun run export:all         # Rebuild dist/ and export both offline HTML guides
bun run export:pstack      # Export standalone pstack-field-guide.html
bun run export:standalone  # Export standalone impeccable-field-guide.html
```

## Refreshing Snapshots

Run the snapshot commands when upstream skill files, commands, or rules change.

```bash
bun run snapshot:pstack    # Refresh the pstack metadata snapshot
bun run snapshot:refresh   # Refresh the impeccable-moon metadata snapshot
```

Run `bun run export:all` afterward to update both standalone HTML files.
