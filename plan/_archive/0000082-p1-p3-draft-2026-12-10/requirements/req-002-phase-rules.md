---
title: "Requirement: REQ-002 - phase-rules"
summary: "run-start.mjs prints the phase form, and the plan and validate skills name it."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - phase-rules

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000082-p1-p3-draft
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get P1 and P3 drafts from a like run, so each phase writes fewer files by hand.

## Functional Requirements
- After its `Draft:` line, `run-start.mjs` prints that P1 and P3 add `--phase 1` and `--phase 3`.
- The plan skill and the validate skill each name the phase form.
- The skill bodies stay at or under 62,100 characters.

## Acceptance Criteria
- [ ] AC-1: Print
  - Given a like run
  - When the agent runs `run-start.mjs`
  - Then it prints a line that names `--phase 1` and `--phase 3`
- [ ] AC-2: Skills
  - Given the plan and validate skills
  - When a test reads them
  - Then each names `p0-draft.mjs` with its phase

## Dependencies
- REQ-001.
