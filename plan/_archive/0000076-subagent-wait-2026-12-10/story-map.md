---
title: "Story Map - 0000076-subagent-wait"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000076-subagent-wait

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Wait on a subagent | Launch a background subagent | US-001 | REQ-001 |
| Wait on a subagent | End the turn while it runs | US-001 | REQ-001 |
| Wait on a subagent | Resume on its notification | US-001 | REQ-001 |
| Wait on a background command | End the turn while a Bash command runs | none | gap: out of scope (a long-lived server would let every stop through) |

## Gaps

- A background Bash wait: the hook blocks it as before.
