---
title: "Build Log - 0000079-ship-draft"
summary: "Working record of the pipeline run, maintained by the orchestrator."
---
# Build Log - 0000079-ship-draft

> Created at discovery (P0). Appended by the orchestrator at each phase boundary. Survives session changes.

## Header

| Field | Value |
|-------|-------|
| Feature ID | `0000079-ship-draft` |
| Pipeline start | `2026-12-10T04:52:18Z` |
| Tool | `claude-code` |
| Primary model | `primary tier` |
| Cheaper model | `cheaper tier` |
| Run speed | `standard` |

---

## Phase Log

### P0: Discovery

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:52:18Z` |
| End | `2026-12-10T04:53:59Z` |
| Wall clock | `1` |
| Wall clock (s) | `101` |
| Model tier | primary |
| Skills loaded | ravintio-north-star, ravintio-orchestrator |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Baseline: clean clone, 245 passed, 0 failed, 1 skipped (2026-12-10T04:53:51Z)
- Backlog pickup: no open entry (2026-12-10T04:53:51Z)
- Track: standard (one new script and the ship skill text) (2026-12-10T04:53:51Z)
- P0 exchange (behaviour): Q: expected behaviour / A: ship-draft drafts the P4 records from a like run and writes the PR request (2026-12-10T04:53:58Z)
- P0 exchange (acceptance): Q: acceptance check / A: script tests, a live PR mode run at this run's P4, and the skill body cap (2026-12-10T04:53:58Z)
- P0 exchange (version): Q: version bump / A: 0.30.0 to 0.31.0, the minor feature-run default (2026-12-10T04:53:58Z)
- Scope Lock (happy): drafts from the like run, Review lines fixed, one command writes the PR request [source: agent] (2026-12-10T04:53:58Z)
- Scope Lock (first-run): with no like run, the agent writes the records by hand and uses the PR mode [source: agent] (2026-12-10T04:53:58Z)
- Scope Lock (error): the PR mode refuses on attribution or a credential pattern and writes no file [source: agent] (2026-12-10T04:53:58Z)
- Scope Lock (continuity): the drafts sit in plan, so resume detection reads them [source: agent] (2026-12-10T04:53:58Z)
- Scope Lock complete. All four scenario paths captured. (2026-12-10T04:53:58Z)
- Design confirmed: agent (2026-12-10T04:53:58Z)
- Complete: P0 (2026-12-10T04:53:59Z)

### P1: Plan

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:54:03Z` |
| End | `2026-12-10T04:54:59Z` |
| Wall clock | `0` |
| Wall clock (s) | `56` |
| Model tier | primary |
| Skills loaded | ravintio-plan |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Complete: P1 (2026-12-10T04:54:59Z)

### P2: Implement

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:55:03Z` |
| End | `2026-12-10T04:57:42Z` |
| Wall clock | `2` |
| Wall clock (s) | `159` |
| Model tier | primary |
| Skills loaded | ravintio-implement |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- RED: U1 (2026-12-10T04:55:38Z)
- GREEN: U1 (2026-12-10T04:56:21Z)
- Done: U1 (code, inline, none, 2026-12-10T04:56:21Z)
- Tests run: REQ-001, REQ-002: ship-draft.test.mjs (6 passed) (2026-12-10T04:56:21Z)
- Rework: REQ-002 (U1): the refusal fixtures put the bad line outside the body, so they now put it in What changed (2026-12-10T04:56:24Z)
- RED: U2 (2026-12-10T04:56:33Z)
- GREEN: U2 (2026-12-10T04:57:00Z)
- Done: U2 (content, inline, none, 2026-12-10T04:57:00Z)
- Tests run: REQ-003: ship-draft, host-commands, housekeeping, body-trim (20 passed) (2026-12-10T04:57:00Z)
- RED: U3 (2026-12-10T04:57:07Z)
- GREEN: U3 (2026-12-10T04:57:18Z)
- Done: U3 (content, inline, none, 2026-12-10T04:57:18Z)
- Tests run: full suite: 253 passed, 0 failed (2026-12-10T04:57:42Z)
- Complete: P2 (2026-12-10T04:57:42Z)

### P3: Validate and Accept

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:57:48Z` |
| End | `2026-12-10T04:58:28Z` |
| Wall clock | `0` |
| Wall clock (s) | `40` |
| Model tier | primary |
| Skills loaded | ravintio-validate-and-accept |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Tests run: full suite, clean clone: 252 passed, 0 failed, 1 skipped (2026-12-10T04:58:27Z)
- OS gap: local macos, CI ubuntu (2026-12-10T04:58:27Z)
- Docs edit pass: inline, 1 cycle, no edit, prose-check exit 0 (2026-12-10T04:58:28Z)
- Complete: P3 (2026-12-10T04:58:28Z)

### P4: Ship

| Field | Value |
|-------|-------|
| Start | `2026-12-10T04:58:32Z` |
| End | `2026-12-10T04:59:36Z` |
| Wall clock | `1` |
| Wall clock (s) | `64` |
| Model tier | primary |
| Skills loaded | ravintio-ship |
| Agents spawned | `0` |
| MCP calls | `0` |
| Parallel task batches | `0` |
| Notes | `none` |
- Self-corrections: 0 (2026-12-10T04:58:46Z)
- Complete: P4 (2026-12-10T04:58:46Z)

- P4 closed: 2026-12-10T04:59:36Z
---

## Summary

| Metric | Value |
|--------|-------|
| Total phases completed | `5` |
| Total wall clock | `7` |
| Total wall clock (s) | `438` |
| Total agents spawned | `0` |
| Total MCP calls | `0` |
| Phases using parallelism | `0` |
| Primary tier agent calls | `0` |
| Cheaper tier agent calls | `0` |
| Self-corrections | `0` |
| Phases skipped | `none` |
- CI duration: 20s (run 48476029855, 2026-12-10T04:59:52Z)
- Merged: PR #40 (2026-12-10T04:59:36Z)
