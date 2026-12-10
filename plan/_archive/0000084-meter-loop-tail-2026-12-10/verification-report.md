# Verification Report - 0000084-meter-loop-tail

## Setup

- No service to start. The agent ran the suite in a clean clone.
- The agent metered the 0000083 archive live with `--until now` in this session.

## Criteria

| Criterion | Method | Outcome | Observation |
|-----------|--------|---------|-------------|
| REQ-001 AC-1 Now | Live meter and `token-meter.test.mjs` | verified | The post-merge row held 15 responses and 3,879,808 tokens, the work after the 0000083 P4 end |
| REQ-001 AC-2 Bad value | Live meter | verified | `--until soon` exited 2 with `token-meter: --until is not a time` |
| REQ-002 AC-1 Section | `loop-tail.test.mjs` | verified | The section names `token-meter.mjs`, `--until now`, and the final merge |
| REQ-002 AC-2 Row | `loop-tail.test.mjs` | verified | The section names the post-merge row |
| NFR-001 Meter time | TAP durations | verified | Each meter test ran under 0.2 seconds |
