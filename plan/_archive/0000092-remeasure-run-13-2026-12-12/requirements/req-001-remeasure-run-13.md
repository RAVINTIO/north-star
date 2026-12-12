---
title: "Requirement: REQ-001 - remeasure-run-13"
summary: "A one-line change runs P0 to P4 and its meter record lands after the merge."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - remeasure-run-13

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000092-remeasure-run-13
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter the small run after `/clear`, so that its mean adds a point to the spread.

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
  - Then `plan/token-baseline.md` holds both totals and the change from the baseline, 0000058, 0000072, 0000074, 0000078, 0000086, 0000087, and 0000089
  - And it holds the P0 response count against the 12 in 0000089

## Dependencies
- `token-meter.mjs` with `--until` (ADR-0056), the P0 draft (ADR-0062), and the changes in ADR-0064 to ADR-0071.
