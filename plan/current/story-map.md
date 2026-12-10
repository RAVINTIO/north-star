---
title: "Story Map - 0000090-consumer-pack-tests"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000090-consumer-pack-tests

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Run pack tests in a consumer repo | Import the pack and run setup | US-001 | REQ-002 |
| Run pack tests in a consumer repo | Run `pack-tests` in CI | US-001 | REQ-001 |
| Run pack tests in the source repo | Run the source-repo checks | US-001 | REQ-001 |
| Run pack tests in the source repo | Guard against a new source-repo test | US-001 | REQ-002 |
| Run pack tests in a consumer repo | Check the archived logs | US-001 | REQ-003 |
| Run pack tests on `main` | Catch a failure that a PR guard hides | none | gap: out of scope (roadmap row 29) |

## Gaps

- A pack suite run on `main`: roadmap row 29.
