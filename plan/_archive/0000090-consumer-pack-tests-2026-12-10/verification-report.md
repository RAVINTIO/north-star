# Verification Report - 0000090-consumer-pack-tests

## Setup

- The agent copied the pack into a scratch consumer repo, ran `setup.sh claude-code`, and committed it.
- The consumer repo had `product.yml` with `id: "consumer-demo"` and `baselineCommand: "pnpm test"`.
- Before the fix, `node --test ravintio-north-star/tests/*.test.mjs` there gave 237 passed and 5 failed.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Consumer skip | Pack suite in the scratch consumer repo | verified | Exit 0: 240 passed, 0 failed, 6 skipped. Each skip reads "reads a file of the pack's source repo" |
| REQ-001 AC-2 Source run | Full suite in this repo | verified | 246 passed, 0 failed, 0 skipped. The six tests ran |
| REQ-001 AC-3 The flag | `consumer-suite.test.mjs:11` | verified | Only `id: "ravintio-north-star"` gives true |
| REQ-002 AC-1 Consumer suite | `consumer-suite.test.mjs:29` | verified | Passes. With one skip removed, it failed on that test |
| REQ-002 AC-2 No recursion | Consumer run output | verified | The nested copy skipped the test and the outer run ended in about 12 seconds |
| REQ-002 AC-3 The standard | File read | verified | `testing-standards.md:58` holds the `tests-source-repo-only` rule |
| REQ-003 AC-1 Squash archive | `archive-log-check.test.mjs:61` | verified | Clean. The old check reported `Early Complete: P4` on the same repo |
| REQ-003 AC-2 Unsquashed archive | `archive-log-check.test.mjs:69` | verified | Clean. The old check reported `Early Complete: P1` from a later run's commit at 06:00 |
| REQ-003 AC-3 Current log | `archive-log-check.test.mjs` check 13 test | verified | A log at `plan/current/` still reports `Early Complete: P4` |
| NFR-001 Consumer suite time | TAP duration | verified | About 12 seconds, under the 60-second target |
| Archived logs | `build-log-check.mjs` on each `plan/_archive/*/build-log.md` | verified | Every log passes |
