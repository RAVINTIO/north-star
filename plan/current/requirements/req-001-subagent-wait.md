---
title: "Requirement: REQ-001 - subagent-wait"
summary: "The loop-continue hook lets a stop through while a launched subagent has no notification."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - subagent-wait

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000076-subagent-wait
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I end a turn while a subagent runs, so that the wait costs no extra response.

## Functional Requirements
- `hooks/enforcement/loop-continue.mjs` reads the transcript at `transcript_path` once.
- A pending subagent is a tool result that opens with `Async agent launched` and whose tool-use id no later `<task-notification>` names.
- The hook lets the stop through while one or more pending subagents exist.
- Every other path keeps the 0000071 behaviour.
- The hook skips an unparsable transcript line. A missing transcript holds no pending subagent.
- The hook standard and the architecture overview name the pass.

## Acceptance Criteria
- [ ] AC-1: A pending subagent
  - Given an active north star, an open row, and a transcript with an `Async agent launched` result and no notification
  - When the hook runs on a `Resuming:` reply
  - Then it prints nothing and exits 0
- [ ] AC-2: The block holds
  - Given an active north star and an open row
  - When the transcript holds a launch with its notification, or no launch
  - Then the hook prints a block decision that names the row
- [ ] AC-3: The docs and the suite
  - Given the hook standard and the architecture overview
  - When the agent reads them and runs the full suite
  - Then both name the pending subagent pass
  - And the suite passes

## Dependencies
- `loop-continue.mjs` (0000071).
