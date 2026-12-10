---
title: "Build Log - 0000090-consumer-pack-tests"
summary: "Working record of the pipeline run, maintained by the orchestrator."
---
# Build Log - 0000090-consumer-pack-tests

> Created at discovery (P0). Appended by the orchestrator at each phase boundary. Survives session changes.

## Header

| Field | Value |
|-------|-------|
| Feature ID | `0000090-consumer-pack-tests` |
| Pipeline start | `2026-12-10T04:32:40Z` |
| Tool | `claude-code` |
| Primary model | `primary tier` |
| Cheaper model | `cheaper tier` |
| Run speed | `standard` |

---

## Phase Log

### P0: Discovery

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:32:40Z` |
| End | `2026-12-10T04:35:23Z` |
| Wall clock | `2` |
| Wall clock (s) | `163` |
| Model tier | primary |
| Skills loaded | ravintio-north-star, ravintio-orchestrator |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Baseline: clean clone, 241 passed, 0 failed, 1 skipped (2026-12-10T04:35:22Z)
- Backlog pickup: no open entry (2026-12-10T04:35:22Z)
- Track: standard (one helper and six test files change) (2026-12-10T04:35:22Z)
- Reproduction: scratch consumer repo with setup, 237 passed, 5 failed (2026-12-10T04:35:22Z)
- P0 exchange (behaviour): Q: expected behaviour / A: source-repo tests skip outside the source repo and run inside it (2026-12-10T04:35:22Z)
- P0 exchange (acceptance): Q: acceptance check / A: the full pack suite passes in a scratch consumer repo (2026-12-10T04:35:22Z)
- P0 exchange (version): Q: version bump / A: 0.28.0 to 0.29.0, the minor feature-run default (2026-12-10T04:35:22Z)
- Scope Lock (happy): in a consumer repo the five tests skip with a reason and the suite passes [source: agent] (2026-12-10T04:35:22Z)
- Scope Lock (first-run): a repo with no product.yml counts as a consumer [source: agent] (2026-12-10T04:35:22Z)
- Scope Lock (error): in the source repo a missing doc still fails its test [source: agent] (2026-12-10T04:35:22Z)
- Scope Lock (continuity): not applicable, the tests hold no state [source: agent] (2026-12-10T04:35:22Z)
- Scope Lock complete. All four scenario paths captured. (2026-12-10T04:35:22Z)
- Design confirmed: agent (2026-12-10T04:35:22Z)
- Complete: P0 (2026-12-10T04:35:23Z)

### P1: Plan

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:35:28Z` |
| End | `2026-12-10T04:38:22Z` |
| Wall clock | `2` |
| Wall clock (s) | `174` |
| Model tier | primary |
| Skills loaded | ravintio-plan |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Requirement change: additive: a sixth source-repo test, the archive log check range (REQ-003), and roadmap row 29 (2026-12-10T04:37:26Z)
- Complete: P1 (2026-12-10T04:38:22Z)

### P2: Implement

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:38:27Z` |
| End | `2026-12-10T04:43:48Z` |
| Wall clock | `5` |
| Wall clock (s) | `321` |
| Model tier | primary |
| Skills loaded | ravintio-implement |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- RED: U1 (2026-12-10T04:38:43Z)
- GREEN: U1 (2026-12-10T04:39:04Z)
- Done: U1 (code, inline, none, 2026-12-10T04:39:04Z)
- Tests run: REQ-001: consumer-suite, housekeeping, response-cut, loop-continue, p0-draft, north-star, ci-pack-tests (57 passed) (2026-12-10T04:39:05Z)
- Deviation: REQ-001 tests live in the new consumer-suite.test.mjs, which U1 creates and U3 extends (2026-12-10T04:39:05Z)
- RED: U2 (2026-12-10T04:39:45Z)
- GREEN: U2 (2026-12-10T04:40:38Z)
- Done: U2 (code, inline, none, 2026-12-10T04:40:38Z)
- Tests run: REQ-003: archive-log-check.test.mjs (6 passed). Every archived log in this repo passes (2026-12-10T04:40:38Z)
- Rework: REQ-003 (U2): the existing check 13 test used an archive path, so it now uses plan/current, where check 13 still applies (2026-12-10T04:40:38Z)
- RED: U3 (2026-12-10T04:41:12Z)
- GREEN: U3 (2026-12-10T04:41:56Z)
- Done: U3 (code, inline, none, 2026-12-10T04:41:56Z)
- Tests run: REQ-002: consumer-suite.test.mjs (2 passed). With one skip removed, it failed on that test (2026-12-10T04:41:56Z)
- Rework: REQ-002 (U3): the inner runner inherited NODE_TEST_CONTEXT and ran no test, so the test clears it and asserts a pass count (2026-12-10T04:41:56Z)
- Rework: REQ-002 (U3): the GREEN at 04:41:56Z was wrong, because the test still failed on housekeeping req-003-run-file-ignores. The consumer copy now holds the root .gitignore lines that setup adds (2026-12-10T04:42:41Z)
- Tests run: REQ-002: consumer-suite.test.mjs (2 passed, 0 failed) (2026-12-10T04:42:41Z)
- RED: U4 (2026-12-10T04:42:52Z)
- GREEN: U4 (2026-12-10T04:43:27Z)
- Done: U4 (content, inline, none, 2026-12-10T04:43:27Z)
- Tests run: full suite: 246 passed, 0 failed (2026-12-10T04:43:48Z)
- Complete: P2 (2026-12-10T04:43:48Z)

### P3: Validate and Accept

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:43:53Z` |
| End | `2026-12-10T04:45:07Z` |
| Wall clock | `1` |
| Wall clock (s) | `74` |
| Model tier | primary |
| Skills loaded | ravintio-validate-and-accept |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Tests run: full suite, clean clone: 245 passed, 0 failed, 1 skipped (2026-12-10T04:45:06Z)
- OS gap: local macos, CI ubuntu (2026-12-10T04:45:06Z)
- Docs edit pass: inline, 1 cycle, overview trimmed under 800 words, prose-check exit 0 (2026-12-10T04:45:06Z)
- Complete: P3 (2026-12-10T04:45:07Z)

### P4: Ship

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:45:11Z` |
| End | `2026-12-10T04:46:35Z` |
| Wall clock | `1` |
| Wall clock (s) | `84` |
| Model tier | primary |
| Skills loaded | ravintio-ship |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Self-corrections: 0 (2026-12-10T04:45:23Z)
- Complete: P4 (2026-12-10T04:45:23Z)

- P4 closed: 2026-12-10T04:46:35Z
---

## Summary

| Metric | Value |
|--------|-------|
| Total phases completed | `5` |
| Total wall clock | `13` |
| Total wall clock (s) | `835` |
| Total agents spawned | `0` |
| Total MCP calls | `0` |
| Phases using parallelism | `0` |
| Primary tier agent calls | `0` |
| Cheaper tier agent calls | `0` |
| Self-corrections | `0` |
| Phases skipped | `none` |
- CI duration: 22s (run 48474424917, 2026-12-10T04:46:50Z)
- Merged: PR #38 (2026-12-10T04:46:35Z)
