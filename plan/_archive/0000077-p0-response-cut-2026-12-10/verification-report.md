# Verification Report - 0000077-p0-response-cut

## Setup

- The agent cloned the feature branch into the scratchpad and removed its `plan/current/`.
- In the clone it set row 26 to `shipped` and started row 27, `0000078-remeasure-run-9`.
- It then ran the `Draft:` command that `run-start.mjs` printed, and removed the clone.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 The facts | `run-start.mjs` on the clone | verified | It printed `Version: 0.26.0, next minor 0.27.0`, the 0000076 archive, `Backlog: none open`, and `Skills inbox: empty` |
| REQ-001 AC-2 A matching run | `run-start.mjs` on the clone | verified | It printed `Like run:` with the 0000074 archive and the `p0-draft.mjs` command |
| REQ-001 AC-3 No facts | Script test | verified | `none` for each missing fact, exit 0 |
| REQ-002 AC-1 The drafts | `p0-draft.mjs` on the clone | verified | Three drafts name `0000078-remeasure-run-9` and `0.26.0 to 0.27.0`. No `Agent confirmed` line remains |
| REQ-002 AC-2 Review and keep | `p0-draft.mjs` on the clone, and a script test | verified | 13 `Review:` lines, each with an older feature id. The test kept an existing design |
| REQ-002 AC-3 Refusals | Script test | verified | Exit 2 and a `p0-draft:` message on each case |
| REQ-003 AC-1 The usage | `build-log-phase.mjs` with no command | verified | One stderr line with the form of all five commands, exit 2 |
| NFR-001 P0 responses | Row 27 meter | not-verifiable | The ninth re-measure measures it after `/clear` |
| NFR-002 Script time | Timed test | verified | Under 2 seconds |
