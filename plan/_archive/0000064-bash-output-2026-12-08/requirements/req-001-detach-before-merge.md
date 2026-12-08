---
title: "Requirement: REQ-001 - detach-before-merge"
summary: "Step 5 detaches HEAD before the merge, so gh prints no pulled file list."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - detach-before-merge

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000064-bash-output
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I detach HEAD before the merge, so that gh prints no pulled file list.

## Functional Requirements
- Step 5 item 4 runs `git checkout -q --detach` before the merge command.
- The merge command still runs on its own, with no pipe.

## Acceptance Criteria
- [ ] AC-1: The detach
  - Given north-star Step 5
  - When the agent reads item 4
  - Then it detaches HEAD before the merge
- [ ] AC-2: A short merge
  - Given this run's PR
  - When the agent merges it after the detach
  - Then the output holds no file list
- [ ] AC-3: The cap
  - Given the skill bodies
  - When the suite runs
  - Then the body cap test passes
  - And the full suite passes

## Dependencies
- North-star Step 5.
