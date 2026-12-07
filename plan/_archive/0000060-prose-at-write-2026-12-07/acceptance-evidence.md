# Acceptance evidence - 0000060-prose-at-write

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 190 passed, 0 failed, 1 skipped (the `.claude` copy test, no `.claude` folder in a clone) |
| Baseline failures | none new, none inherited |
| Archetype gates | none installed, exit 0 |
| Docs check (`docs-check.mjs ship`) | exit 0 |
| Local copy diff | only `.ravintio-manifest` differs |


Self-correction cycles: 0. Rework: 3 lines (two U2 test fixes and one overview trim).

## Security

No critical or high finding. Overall risk: low. The P2 review found a symlink escape (S-001, medium), and the improvement cycle fixed it. See `plan/current/security-report.md`.

## Execution evidence

| Criterion | Outcome | Evidence |
|-----------|---------|----------|
| REQ-001 AC-1 A breach | verified | A 26-word line exited 2, and the log hash stayed the same |
| REQ-001 AC-2 A clean line | verified | `Track: light.` exited 0 |
| REQ-002 AC-1 A breach | verified | The hook named `docs/x.md:1003 sentence-length: 30 words` |
| REQ-002 AC-2 Silence | verified | 7 hook tests, including a symlink out of `cwd` |
| REQ-002 AC-3 Wiring and suite | verified | Two setup runs gave the same PostToolUse wiring |
| NFR-001 Hook time | verified | 91 ms on 1,003 lines |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs:
  - `docs/adr/0050-prose-at-write.md`
  - `docs/decisions-index.md`
  - `docs/architecture-overview.md`
- Cycles: 1. The subagent found no prose problem and changed nothing.
- Final `prose-check.mjs` exit code: 0.
