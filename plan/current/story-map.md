---
title: "Story Map - 0000059-ack-session-id"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000059-ack-session-id

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Start a run | Run `run-start.mjs` | US-001 | REQ-001 |
| Start a run | Write the session id to the ack | US-001 | REQ-001 |
| Start a run | Fall back to the run time when no valid id exists | US-001 | REQ-001 |
| Resume in a new session | Write the new session id by hand | none | gap: out of scope (the rule already covers it) |

## Gaps

- Resume in a new session: rule `p0-start-strict-ack` keeps the hand-written ack for that case.
