---
title: "Story Map - 0000049-remeasure-run"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000049-remeasure-run

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Run a small change | Change one line of doc text | US-001 | REQ-001 |
| Run a small change | Take the change through P0 to P4 and merge it | US-001 | REQ-001 |
| Compare with the baseline | Meter the archived build log after the merge | US-001 | REQ-001 |
| Compare with the baseline | Add the table and the change to `plan/token-baseline.md` | US-001 | REQ-001 |
| Cut further | Pick the next input source to cut | none | gap: out of scope |

## Gaps

- Pick the next input source to cut: the result of this run decides whether the roadmap needs a new row.
