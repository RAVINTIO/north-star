# Verification Report - 0000085-subagent-live-check

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent launched the docs edit pass for ADR-0071 as a background subagent in this session.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Hook result | The hook fed this session's transcript during the wait | verified | Both the `.claude` copy and the pack copy exited 0 with empty stdout |
| REQ-001 AC-2 Resume | The live notification | verified | The notification arrived after 8.6 seconds. The run applied 5 docs edits and went on. The turn did not end, because the subagent finished first |
| REQ-001 AC-3 Regression | `loop-continue.test.mjs` | verified | The live shapes pass the stop before the notification and block it after |
| NFR-001 Hook time | A timed hook run on the 9.7 MB session transcript | verified | 0.10 seconds |

## Finding

The host writes the notification as an `api-request-blob` line. The hand-built tests used `queue-operation` and `user` lines. The hook read the new shape with no change.
