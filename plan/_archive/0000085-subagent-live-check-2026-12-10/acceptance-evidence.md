# Acceptance evidence - 0000085-subagent-live-check

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 276 passed, 0 failed, 1 skipped (the `.claude` copy test) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |

Self-correction cycles: 0.

## Security

No critical or high finding. Overall risk: low. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 | verified | The hook exited 0 with no block during the live wait |
| REQ-001 AC-2 | verified | The run resumed on the notification. The turn did not end, because the subagent finished in 8.6 seconds |
| REQ-001 AC-3 | verified | `loop-continue.test.mjs` with the live line shapes |
| NFR-001 Hook time | verified | 0.10 seconds on a 9.7 MB transcript |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs: ADR-0071 and `docs/decisions-index.md`.
- Mode: a background subagent, which this row tests live.
- Cycles: 1, with 5 edits to ADR-0071.
- Final `prose-check.mjs` exit code: 0.
