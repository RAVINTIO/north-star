---
title: "Requirement: REQ-003 - phase-usage"
summary: "build-log-phase.mjs prints the argument form of each command."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - phase-usage

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000077-p0-response-cut
**Source:** US-003
**Priority:** should-have

## User Story

As the agent, I read the argument form of each `build-log-phase.mjs` command from its usage, so that one call shows it.

## Functional Requirements
- With no command or an unknown command, `build-log-phase.mjs` prints one stderr line that holds the argument form of each command.
- Each usage line names the command and its arguments: `init`, `open`, `close`, `line`, and `summary`.
- The script still exits 2 and changes no file.

## Acceptance Criteria
- [ ] AC-1: The usage
  - Given a build log
  - When `build-log-phase.mjs dance` runs
  - Then stderr holds the argument form of `line {text}` and `open {n} --skills {list}`
  - And the script exits 2 and changes no file

## Dependencies
- `build-log-phase.mjs` (ADR-0029).
