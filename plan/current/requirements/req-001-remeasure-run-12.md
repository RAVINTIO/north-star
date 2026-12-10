---
title: "Requirement: REQ-001 - remeasure-run-12"
summary: "A one-line change runs P0 to P4 and its meter record lands after the merge."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - remeasure-run-12

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000089-remeasure-run-12
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter the small run after `/clear`, so that I can measure the light-run section from 0000088.

## Functional Requirements
- `ravintio-north-star/docs/token-meter.md` gains one line.
- After the merge, `plan/token-baseline.md` gains this run's record.

## Acceptance Criteria
- [ ] AC-1: The line
  - Given the meter doc
  - When the agent adds the line
  - Then the prose check passes
- [ ] AC-2: The suite
  - Given the branch
  - When the agent runs the full suite
  - Then it passes
- [ ] AC-3: The record
  - Given the merged run
  - When the agent meters the archived log with and without `--until`
  - Then `plan/token-baseline.md` holds both totals and the change from the baseline, 0000058, 0000072, 0000074, 0000078, 0000086, and 0000087
  - And it holds the P0 response count against the 15 in 0000087

## Dependencies
- `token-meter.mjs` with `--until` (ADR-0056), the P0 draft (ADR-0062), and the changes in ADR-0064 to ADR-0071.
