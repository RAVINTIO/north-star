---
title: "Story Map - 0000044-baseline-run"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000044-baseline-run

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Run a small change | Change one line of doc text | US-001 | REQ-001 |
| Run a small change | Take the change through P0 to P4 and merge it | US-001 | REQ-001 |
| Record the baseline | Meter the archived build log after the merge | US-001 | REQ-001 |
| Record the baseline | Write the table to `plan/token-baseline.md` | US-001 | REQ-001 |
| Compare runs | Compare a later run with the baseline | none | gap: out of scope |

## Gaps

- Compare a later run with the baseline: roadmap row 3 owns it.
