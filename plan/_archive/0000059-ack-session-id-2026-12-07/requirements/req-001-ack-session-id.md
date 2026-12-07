---
title: "Requirement: REQ-001 - ack-session-id"
summary: "run-start.mjs writes the session id to the ack when the environment holds a valid one."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - ack-session-id

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000059-ack-session-id
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I start a run with an ack that holds the session id, so that the strict-mode banner stays silent.

## Functional Requirements
- `run-start.mjs` reads `CLAUDE_CODE_SESSION_ID`.
- If the value matches `^[A-Za-z0-9-]{1,80}$`, the script writes it to `plan/.orchestrator-ack`.
- Otherwise the script writes the run time, as before.
- Rule `p0-start-strict-ack` says that `run-start.mjs` writes the ack, and that the agent writes it by hand only after a session change.

## Acceptance Criteria
- [ ] AC-1: A valid id
  - Given `CLAUDE_CODE_SESSION_ID` holds a valid id
  - When the agent runs `run-start.mjs`
  - Then the ack holds that id
- [ ] AC-2: No valid id
  - Given the variable is empty or holds a character outside the allowlist
  - When the agent runs `run-start.mjs`
  - Then the ack holds the run time
- [ ] AC-3: The rule and the suite
  - Given the orchestrator reference
  - When the agent reads rule `p0-start-strict-ack` and runs the full suite
  - Then the rule names `run-start.mjs` as the writer
  - And the suite passes

## Dependencies
- `run-start.mjs` from ADR-0033.
