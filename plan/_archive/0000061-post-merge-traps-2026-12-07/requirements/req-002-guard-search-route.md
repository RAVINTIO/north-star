---
title: "Requirement: REQ-002 - guard-search-route"
summary: "The merge-guard message names a search route that works with no Grep tool."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-002 - guard-search-route

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000061-post-merge-traps
**Source:** US-002
**Priority:** must-have

## User Story

As the agent, I get a search route from the merge guard that works here, so that a read trips it once at most.

## Functional Requirements
- The guard message says to use the Grep tool, or a read whose text names no merge command.
- Rule `ob-hook-merge-guard` says the same.

## Acceptance Criteria
- [ ] AC-1: The message
  - Given a blocked command
  - When the guard prints its message
  - Then the message names both search routes
- [ ] AC-2: The rule and the suite
  - Given the hook standard
  - When the agent runs the full suite
  - Then the rule matches the message
  - And the suite passes

## Dependencies
- `merge-guard.mjs`.
