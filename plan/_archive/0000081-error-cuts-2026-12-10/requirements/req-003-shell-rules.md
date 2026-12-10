---
title: "Requirement: REQ-003 - shell-rules"
summary: "The boot template names literal git add paths and the zsh word split."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - shell-rules

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000081-error-cuts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meet none of the four errors, so no response goes to a fix.

## Functional Requirements
- The boot template tells the agent to name each `git add` path as a literal.
- It also says that an unquoted `$VAR` does not split in zsh.
- The template stays at or under 4,100 characters.

## Acceptance Criteria
- [ ] AC-1: Shell line
  - Given the boot template
  - When a test reads it
  - Then one line names literal `git add` paths and the zsh word split
- [ ] AC-2: Cap
  - Given the boot template
  - When the body-trim test runs
  - Then the template holds at most 4,100 characters

## Dependencies
- None.
