---
title: "Story Map - 0000071-loop-continue"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000071-loop-continue

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Run the loop | Write a status reply mid-run | US-001 | REQ-001 |
| Run the loop | Go on with the next row in the same turn | US-001 | REQ-001 |
| Stop the loop | End with a `Blocked:` or `Question:` line | US-001 | REQ-001 |
| Stop the loop | Pause or park the run | US-001 | REQ-001 |
| Stop the loop | Ask to stop in chat with no pause file | none | gap: out of scope (`stop_hook_active` lets the second stop through) |

## Gaps

- A chat stop with no pause file: the hook blocks once, and the agent then stops.
