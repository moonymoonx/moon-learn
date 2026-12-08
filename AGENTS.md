<!-- skill-packs:start -->
## Skill packs: pstack + Impeccable

This repo gives coding agents two skill packs. Use them instead of improvising.

**pstack** (engineering rigor, by Poteto, <https://github.com/cursor/plugins/tree/main/pstack>) and
**Impeccable** (frontend design, by Paul Bakaus, <https://impeccable.style>).

### How each agent gets them

| Agent | Where the skills come from | One-time step |
|---|---|---|
| Claude Code | `.claude/settings.json` registers two marketplaces pinned to a commit: `cursor-plugins` (pstack) and `impeccable` | Trust the folder, then run `claude plugin install pstack@cursor-plugins --scope project` and `claude plugin install impeccable@impeccable --scope project` (or `--scope user` once for every repo) |
| Gemini CLI, Antigravity, Jules | Copied into `.agents/skills/` (read natively by all three; listed in `skills-lock.json`) | None. Refresh with `npx skills update` |

In Claude Code, pstack skills are typed `/pstack:<name>` and Impeccable as `/impeccable ...`. In Gemini CLI and Antigravity they are `/<name>`.
Antigravity has its own built-in `/swarm`; if it wins over pstack's, read `.agents/skills/swarm/SKILL.md` and follow it.
pstack names Cursor tools; for Antigravity, <https://github.com/backnotprop/pstack/blob/main/docs/harness/antigravity.md> maps them.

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
