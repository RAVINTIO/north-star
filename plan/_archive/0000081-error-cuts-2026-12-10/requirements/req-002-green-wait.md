---
title: "Requirement: REQ-002 - green-wait"
summary: "build-log-mark.mjs waits for the next second instead of refusing a GREEN."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - green-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000081-error-cuts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meet none of the four errors, so no response goes to a fix.

## Functional Requirements
- Under the real clock, a GREEN in its RED's second waits for the next second, then writes.
- Under `RAVINTIO_MARK_CLOCK`, the script still refuses, so tests can pin the rule.
- The implement rule names the wait.

## Acceptance Criteria
- [ ] AC-1: Wait
  - Given a RED marked by the real clock
  - When the agent marks GREEN at once
  - Then the script exits 0, and the GREEN time is later than the RED time
- [ ] AC-2: Test clock
  - Given a test clock in the RED's second
  - When the agent marks GREEN
  - Then the script exits 2 and the log stays as it was

## Dependencies
- None.
