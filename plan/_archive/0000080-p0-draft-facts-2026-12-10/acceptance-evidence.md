# Acceptance evidence - 0000080-p0-draft-facts

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 258 passed, 0 failed, 1 skipped (the `.claude` copy test) |
| Full suite after the P3 fix | 259 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |

Self-correction cycles: 1. The swapped adoption line still printed a Review line.

## Security

No critical or high finding. Overall risk: low. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 to AC-3 | verified | A live draft for row 37 named `0000079` as the last archive |
| REQ-002 AC-1 to AC-3 | verified | The live draft held PR #40, `0.31.0`, row 37, and `none open` |
| REQ-003 AC-1 and AC-2 | verified | `ship-draft.test.mjs` |
| NFR-001 Script time | verified | Under 0.3 seconds per test |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `docs/architecture-overview.md`, `docs/decisions-index.md`, and ADR-0066.
- Mode: inline, because the docs add under 30 lines (ADR-0054).
- Cycles: 1, with no edit.
- Final `prose-check.mjs` exit code: 0.
