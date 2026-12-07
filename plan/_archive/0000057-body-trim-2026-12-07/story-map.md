---
title: "Story Map - 0000057-body-trim"
summary: "The backbone of activities and steps, with the requirement that covers each step."
---
# Story Map - 0000057-body-trim

> Each row is one step under an activity. The Requirement cell names a requirement or a gap.

## Backbone

| Activity | Step | Story | Requirement |
|----------|------|-------|-------------|
| Trim the text | Cut overexplanation from the 11 skill bodies | US-001 | REQ-001 |
| Trim the text | Cut overexplanation from the boot template | US-001 | REQ-001 |
| Keep the rules | Keep every rule id in its body | US-001 | REQ-001 |
| Free the tests | Drop each assertion that pins cut text | US-001 | REQ-001 |
| Hold the size | Add a cap test for the bodies and the boot template | US-001 | REQ-001 |
| Trim further | Cut reference files and standards | none | gap: out of scope |

## Gaps

- Cut reference files and standards: they load only on a trigger, so the north star's request covers the bodies and `CLAUDE.md` only.
