---
title: "Requirement: REQ-001 - loop-continue"
summary: "A Stop hook blocks the end of a turn while a roadmap row is open."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - loop-continue

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000071-loop-continue
**Source:** US-001
**Priority:** must-have

## User Story

As the human, I want the loop to go on after a status reply, so that no planned row sits idle.

## Functional Requirements
- `hooks/enforcement/loop-continue.mjs` reads the Stop payload from stdin.
- It blocks when `plan/north-star.md` reads `status: active` and `plan/roadmap.md` holds a `planned` or `active` row.
- The block prints `{"decision":"block","reason":...}`, and the reason names the first open row.
- It lets the stop through when `stop_hook_active` is true.
- It lets the stop through when the first line of the last reply holds `Blocked:` or `Question:`.
- It lets the stop through when `plan/current/pause.md` or `plan/current/park.md` exists.
- It exits 0 on every path, and a parse failure prints nothing.
- `setup.sh` and `setup.ps1` wire it under Stop, and the install list names it.
- North-star Step 3 tells the agent to answer a mid-run message with a status line and go on. It also names the `/clear` stop before a re-measure row.

## Acceptance Criteria
- [ ] AC-1: A block
  - Given an active north star and a roadmap with a `planned` row
  - When the hook runs on a reply that starts `03:00 Supervise: Complete:`
  - Then it prints a block decision that names the row
- [ ] AC-2: Silence
  - Given an achieved north star, no open row, `stop_hook_active`, a `Blocked:` or `Question:` reply, or a pause or park file
  - When the hook runs
  - Then it prints nothing and exits 0
- [ ] AC-3: The wiring, the rule, and the suite
  - Given both setup scripts and the north-star skill
  - When the agent reads them and runs the full suite
  - Then both scripts wire `loop-continue.mjs` under Stop, and Step 3 names the rule
  - And the suite passes

## Dependencies
- `read-stdin.mjs` in `hooks/enforcement/`.
