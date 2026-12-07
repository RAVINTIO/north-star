---
title: "Story Map - 0000043-token-meter"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000043-token-meter

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Measure a run | Name the build log of the run | US-001 | REQ-001 |
| Measure a run | Find the run's transcripts, subagents included | US-001 | REQ-001 |
| Measure a run | Read the input tokens per phase and in total | US-001 | REQ-001 |
| Compare runs | Compare one run with the baseline | none | gap: out of scope |

## Gaps

- Compare one run with the baseline: roadmap row 2 records the baseline and row 3 compares against it. This feature ships the meter alone.
