# Acceptance evidence - 0000053-context-cut

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, no code change |
| Full suite, clean clone | 178 passed, 0 failed, 1 skipped (the `.claude` copy test, no `.claude` folder in a clone) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Local copy (`diff -rq`) | only `.ravintio-manifest` differs |
| Docs check (`docs-check.mjs ship`) | exit 0 |

Self-correction cycles: 0.

## Security

No critical or high finding. Overall risk: low. Two low findings and one informational finding, see `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| AC-1 The cap | verified | The six bodies hold 53,192 characters, against a cap of 53,286 |
| AC-2 The moves | verified | 30 of 30 moved ranges sit verbatim in their references, and `context-cut.test.mjs` passes |
| AC-3 The suite | verified | Clean clone: 178 passed, 0 failed, 1 skipped |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `docs/adr/0042-context-cut-rows.md`, `docs/adr/0043-context-cut-moves.md`, `docs/architecture-overview.md`, and `docs/decisions-index.md`.
- Cycles: 1. Three wording fixes, one in each of the first three docs.
- Final `prose-check.mjs` exit code: 0.
