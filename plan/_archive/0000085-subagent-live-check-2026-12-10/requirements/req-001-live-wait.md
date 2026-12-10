---
title: "Requirement: REQ-001 - live-wait"
summary: "A run ends a turn while a background subagent works, and a test keeps the real line shapes."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - live-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000085-subagent-live-check
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I end a turn while a background subagent works, so the wait costs no response.

## Functional Requirements
- The run launches the docs edit pass as a background subagent.
- Before the turn ends, the agent feeds the hook a Stop payload with this session's transcript.
- The turn ends while the subagent works. The run resumes on its notification.
- A regression test copies the real launch and notification line shapes, with no message text.

## Acceptance Criteria
- [ ] AC-1: Hook result
  - Given a launched subagent with no notification
  - When the agent feeds the hook this session's transcript
  - Then the hook exits 0 and writes nothing to stdout
- [ ] AC-2: Resume
  - Given the turn ended during the wait
  - When the notification arrives
  - Then the run records the result and goes on
- [ ] AC-3: Regression
  - Given the real line shapes
  - When the regression test runs the hook on them
  - Then it passes the stop before the notification and blocks it after

## Dependencies
- None.
