# Verification Report - 0000057-body-trim

## Setup

- No service to start. The change is skill text, the boot template, and tests.
- The agent ran each check on the feature branch, and ran the suite in a clean clone.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| AC-1 The caps | `body-trim.test.mjs`, and a character count of each file | verified | The 11 bodies hold 62,094 characters against a cap of 62,100. `standard-boot.md` holds 4,013 against 4,100 |
| AC-2 The rule ids | A sorted list of `<!-- rule: ... -->` ids from `origin/main` and from the branch, compared with `diff` | verified | 96 ids on each side, no difference |
| AC-3 The suite and the copies | Full suite in a clean clone, `diff -rq` of the skill trees, and `diff -q` of `CLAUDE.md` against the template | verified | 180 passed, 0 failed, 1 skipped. Only `.ravintio-manifest` differs between the trees. `CLAUDE.md` matches |
| NFR-001 Body size | Same as AC-1 | verified | 62,094 characters, 10.9% fewer than 69,711 |
| NFR-002 Boot size | Same as AC-1 | verified | 4,013 characters, 16.8% fewer than 4,826 |
| NFR-003 Rules | Same as AC-2 | verified | 0 ids lost |

## Pinned tests

| Test | Assertion dropped | Check kept |
|------|-------------------|------------|
| `north-star.test.mjs` | The manual branch-reset commands | The close-run wait comes before `branch-reset.mjs` |
| `run-metrics.test.mjs` | `build-log-close.mjs`, `closed_at`, and ship "provisional" | Step 5 names `post-squash.mjs` and never `merged_at` |
| `run-scripts.test.mjs` | `run-archive.mjs` in ship Step 8 | Steps 5 and 6 name `run-archive.mjs` |
| `ship-order.test.mjs` | The CI marker text in Step 5 | Step 5 names `post-squash.mjs` |
