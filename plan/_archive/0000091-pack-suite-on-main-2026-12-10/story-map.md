---
title: "Story Map - 0000091-pack-suite-on-main"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000091-pack-suite-on-main

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Catch a pack failure | Push a squash to `main` | US-001 | REQ-001 |
| Catch a pack failure | See the `pack-tests` result on the commit | US-001 | REQ-001 |
| Catch a pack failure | Hear of a red `main` run in the next P0 | none | gap: out of scope (no story asks for it) |

## Gaps

- A report of a red `main` run in the next P0.
