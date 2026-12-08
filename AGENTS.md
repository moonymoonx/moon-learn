<!-- skill-packs:start -->
## Skill packs: pstack + Impeccable

This repo uses two skill packs. **The skills are not committed** (to keep the repo small). They are fetched at session start into `.agents/skills/` (git-ignored):
The list of packs lives in one central place: [moonymoonx/skill-registry](https://github.com/moonymoonx/skill-registry) (`skill-packs.txt`). Add a pack there once and every repo gets it on its next session. A repo can add or override packs with its own `skill-packs.local.txt`.

- **pstack** (engineering rigor, by Poteto, <https://github.com/cursor/plugins/tree/main/pstack>)
- **Impeccable** (frontend design, by Paul Bakaus, <https://impeccable.style>)

### How each agent gets them
| Agent | How |
|---|---|
| Claude Code (local) | `.claude/settings.json` registers the two plugin marketplaces, pinned to a commit. First time: trust the folder, then `claude plugin install pstack@cursor-plugins` and `claude plugin install impeccable@impeccable` (once per machine). |
| Gemini CLI, Antigravity (local) | Claude's SessionStart hook does not run for them. Run `bash scripts/fetch-skill-packs.sh` once per clone (about 20 s), or ask the agent to run it. It fills `.agents/skills/`. |
| Antigravity cloud (remote agents) | `.agents/environment.json` runs `bash scripts/fetch-skill-packs.sh` in each new remote conversation. |
| Jules | Paste `bash scripts/fetch-skill-packs.sh` into the repo's environment setup (Configuration > Initial Setup) and click Run and Snapshot. Jules itself only documents reading `AGENTS.md`, so treat skill use by Jules as unverified. |
| Manual | `bash scripts/fetch-skill-packs.sh` |

If `.agents/skills/` is empty, run the fetch script before relying on a skill.

### When to use which
pstack:
- `sharpen`: a prompt or task is vague. Make it deeper, not bigger, before starting.
- `architect`: sketch types and module shape before writing non-trivial code.
- `tdd`: only when asked for a failing or regression test, or the bug has a cheap local test target.
- `blast-radius`: before shipping a change, find what it could break elsewhere and prove it with real code.
- `interrogate`: adversarial multi-model review of a change or design.
- `arena`: several competing attempts at one hard artifact, then merge the best parts.
- `swarm`: fan out parallel workers, get one report.
- `correct`: turn mistakes agents keep repeating here into lints, types or tests.
- `no-comments`: strip low-value code comments.
- `show-me-your-work`: keep a decision log (TSV) for long or unattended runs.
- `create-verification-skill`: generate a skill that drives this app like a user to prove a change works.
- `unslop`: cut AI tells from prose.
- `poteto-mode` and `principle-*`: the house style and the engineering principles behind the rest.

Impeccable (run `/impeccable init` once per project to write PRODUCT.md and DESIGN.md):
- `/impeccable craft` or `shape`: build or plan a new UI.
- `/impeccable critique` then `audit`: review an existing UI (design quality, then accessibility and performance).
- `/impeccable polish`, `typeset`, `colorize`, `animate`, `bolder`, `quieter`, `distill`, `harden`, `clarify`, `adapt`, `optimize`: targeted improvements.
- Skip it for backend-only work.
<!-- skill-packs:end -->

## GitHub shipping workflow

At the end of every task, decide the right GitHub path using `/poteto-mode` judgment, execute safe reversible steps directly, and state your recommendation clearly:

| Change type | Default action | Verification required first |
|---|---|---|
| Verified bug fix, doc update, polish pass, or small single-module edit | Merge and push straight to `main`. | `bun run verify` (plus `bun run verify:pstack` for `pstack` or shared platform edits) green. |
| Full visual redesign, new learning module, shared platform refactor, or high-impact layout shift | Push a feature branch and open a GitHub Pull Request targeting `main` with a clear summary and verification results. | `bun run verify`, module checks, and relevant visual/E2E gates green. |
| Exploratory prototype, spike, or `/arena` comparison | Keep on a local branch only until the user picks a direction. | Local build or prototype check confirming it runs. |
| Out-of-scope bug, future module idea, or multi-session redesign brief | Open a GitHub Issue instead of expanding the current diff. | Clear repro steps or goal statement. |

Never force-push shared branches or delete remote history without explicit user approval.

