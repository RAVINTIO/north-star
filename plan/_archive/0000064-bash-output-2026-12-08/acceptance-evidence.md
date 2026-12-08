# Acceptance evidence - 0000064-bash-output

## Checks

| Check | Result |
|-------|--------|
| Library audit | not applicable, no dependency change |
| Lint, typecheck, build | not applicable, the pack has no lint or build step |
| Full suite, clean clone | 197 passed, 0 failed, 1 skipped (the `.claude` copy test, no `.claude` folder in a clone) |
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
| REQ-001 AC-1 The detach | verified | `ravintio-north-star/skills/ravintio-north-star/SKILL.md` Step 5 item 4, and its pin test |
| REQ-001 AC-2 A short merge | not-verifiable | The output exists only after this PR merges. The post-merge record checks it |
| REQ-001 AC-3 The cap | verified | `ravintio-north-star/tests/body-trim.test.mjs` passes |
| NFR-001 Skill body size | verified | 62,090 characters in all |

## Search evidence

No program reported missing.

## Docs edit pass

- Docs:
  - `docs/adr/0055-detach-before-merge.md`
  - `docs/decisions-index.md`
  - `docs/architecture-overview.md`
- Mode: subagent, because the docs add 64 lines.
- Cycles: 1. The subagent split one packed phrase in ADR-0055.
- Final `prose-check.mjs` exit code: 0.
