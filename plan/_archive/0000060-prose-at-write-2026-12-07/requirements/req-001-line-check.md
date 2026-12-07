---
title: "Requirement: REQ-001 - line-check"
summary: "build-log-phase.mjs line refuses a line that breaks a prose rule."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - line-check

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000060-prose-at-write
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I see a prose breach in a build-log line before the script writes it, so that no commit block follows.

## Functional Requirements
- `build-log-phase.mjs line` runs `checkText` on the line it would write.
- If the line breaks a rule, the script exits 2 with one stderr line per breach and writes nothing.

## Acceptance Criteria
- [ ] AC-1: A breach
  - Given a line of 30 words
  - When the agent runs `build-log-phase.mjs line`
  - Then the script exits 2 and names `sentence-length`
  - And the log stays unchanged
- [ ] AC-2: A clean line
  - Given the line `Track: light.`
  - When the agent runs the command
  - Then the script writes it as before

## Dependencies
- `checkText` from `hooks/enforcement/prose-rules.mjs`.
