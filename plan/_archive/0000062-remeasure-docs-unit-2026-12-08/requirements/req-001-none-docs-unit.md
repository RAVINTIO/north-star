---
title: "Requirement: REQ-001 - none-docs-unit"
summary: "A living docs unit may write none, and check 10 passes it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - none-docs-unit

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000062-remeasure-docs-unit
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I plan a re-measure with a living docs unit that writes none, so that the consistency check passes first time.

## Functional Requirements
- Check 10 passes a unit whose name holds `living docs` and whose Writes cell reads `none`.
- Check 10 still fails a plan with no such unit and no unit that writes under `docs/`.
- The plan skill and `token-meter.md` name the `none` form.

## Acceptance Criteria
- [ ] AC-1: A none docs unit
  - Given a plan whose `U1 (living docs)` row writes `none`
  - When the agent runs `consistency-check.mjs`
  - Then it prints no check 10 finding
- [ ] AC-2: No docs unit
  - Given a plan with no living docs unit and no `docs/` write
  - When the agent runs the check
  - Then it prints the check 10 finding
- [ ] AC-3: The rule text
  - Given the plan skill and `token-meter.md`
  - When the agent reads them
  - Then both name the `none` form
  - And the full suite passes

## Dependencies
- Check 10 in `consistency-check.mjs`.
