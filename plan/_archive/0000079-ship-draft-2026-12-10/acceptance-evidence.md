# Acceptance evidence - 0000079-ship-draft

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 252 passed, 0 failed, 1 skipped (the `.claude` copy test, no `.claude` folder in a clone) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |
| Local copy diff | only `.ravintio-manifest` differs |

Self-correction cycles: 0.

## Security

No critical or high finding. Overall risk: low. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 to AC-3 | verified | A live draft from the 0000078 archive |
| REQ-002 AC-1 to AC-3 | verified | `ship-draft.test.mjs`. This run's P4 uses the PR mode live |
| REQ-003 AC-1 to AC-3 | verified | `ship-draft.test.mjs`, `body-trim.test.mjs`, and a tree diff |
| NFR-001 Script time | verified | Under 0.2 seconds per test |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: `docs/architecture-overview.md`, `docs/decisions-index.md`, ADR-0065, and the ship skill.
- Mode: inline, because the docs add under 30 lines (ADR-0054).
- Cycles: 1, with no edit.
- Final `prose-check.mjs` exit code: 0.
