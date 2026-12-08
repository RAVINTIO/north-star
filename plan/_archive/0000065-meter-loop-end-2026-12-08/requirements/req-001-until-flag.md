---
title: "Requirement: REQ-001 - until-flag"
summary: "The meter counts post-merge responses up to --until in their own row."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - until-flag

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000065-meter-loop-end
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter the post-merge work with --until, so that a re-measure counts the whole run.

## Functional Requirements
- `--until {ISO-8601}` moves the window end to that time.
- Responses after the latest End count under a `post-merge` row.
- A missing, bad, or early `--until` refuses with exit 2.

## Acceptance Criteria
- [ ] AC-1: Post-merge row
  - Given a log whose P4 ends at 10:00 and a response at 10:05
  - When the agent runs the meter with `--until` 10:10
  - Then it prints a `post-merge` row with 1 response
- [ ] AC-2: No flag
  - Given the same log and response
  - When the agent runs the meter with no `--until`
  - Then it skips the response
- [ ] AC-3: Bad flag
  - Given an `--until` that is missing, not a time, or before the latest End
  - When the agent runs the meter
  - Then it refuses with exit 2
  - And the full suite passes

## Dependencies
- `token-meter.mjs` (0000043).
