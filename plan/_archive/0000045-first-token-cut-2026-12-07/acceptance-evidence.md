# Acceptance evidence - 0000045-first-token-cut

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, no code change outside the test |
| Full suite, clean clone | 172 passed, 0 failed |
| Baseline failures | none new, none inherited |
| Local copy diff | only `.ravintio-manifest` differs |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |

Self-correction cycles: 0.

## Security

No critical or high finding. Overall risk: low. One low and two informational findings, see `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| AC-1 Shorter bodies | verified | 59,864 to 47,764 characters (20.2%), 13 reference files indexed |
| AC-2 One home per rule | verified | Rule ids match `origin/main`, none repeats. `.claude/` copies match |
| AC-3 Suite | verified | 172 passed |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `docs/architecture-overview.md`, `docs/decisions-index.md`, the changelog.
- Cycles: 1, with 2 changelog edits.
- Final `prose-check.mjs` exit code: 0.
