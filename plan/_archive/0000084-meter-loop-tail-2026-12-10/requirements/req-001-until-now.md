---
title: "Requirement: REQ-001 - until-now"
summary: "token-meter.mjs --until now reads the clock."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - until-now

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000084-meter-loop-tail
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter the loop end through its final merge, so the report shows its cost.

## Functional Requirements
- `--until now` sets the window end to the current time.
- Any other value keeps the ISO-8601 parse, and a bad value still exits 2.

## Acceptance Criteria
- [ ] AC-1: Now
  - Given a response after the latest End and before the current time
  - When the agent runs the meter with `--until now`
  - Then the response counts under the post-merge row
- [ ] AC-2: Bad value
  - Given `--until soon`
  - When the agent runs the meter
  - Then it exits 2 with one stderr line

## Dependencies
- None.
