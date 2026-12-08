---
title: "Requirement: REQ-001 - inline-small-pass"
summary: "A docs edit pass over fewer than 30 added lines runs inline."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - inline-small-pass

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000063-inline-docs-pass
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I run a small docs edit pass inline, so that a small diff spends no subagent tokens.

## Functional Requirements
- The rule counts added lines with `git diff --numstat origin/{base}` over the changed docs.
- Below 30 lines the agent runs the pass in its own context.
- At 30 lines or more the agent dispatches the fresh-context subagent.

## Acceptance Criteria
- [ ] AC-1: Inline below 30
  - Given the validate skill
  - When the agent reads the docs edit pass
  - Then it runs the pass inline below 30 added lines
- [ ] AC-2: Subagent at 30
  - Given the same rule
  - When the changed docs add 30 lines or more
  - Then it dispatches the fresh-context subagent
- [ ] AC-3: The cap
  - Given the skill bodies
  - When the suite runs
  - Then the body cap test passes
  - And the full suite passes

## Dependencies
- The docs edit pass rule (p3-docs-edit-pass).
