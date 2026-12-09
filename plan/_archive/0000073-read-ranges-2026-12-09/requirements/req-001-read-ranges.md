---
title: "Requirement: REQ-001 - read-ranges"
summary: "The boot template tells the agent to read a line range in place of a whole file."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - read-ranges

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000073-read-ranges
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I read a line range in place of a whole file, so that each response re-reads less context.

## Functional Requirements
- `ravintio-north-star/templates/standard-boot.md` holds a `Read ranges` rule that names `grep -n` and a copy through `sed`.
- The template drops the long `Be succinct` wording and the commit grouping sentence.

## Acceptance Criteria
- [ ] AC-1: The rule
  - Given the boot template
  - When the test reads it
  - Then it finds the `Read ranges` rule with `grep -n` and `sed`
- [ ] AC-2: The cap
  - Given the boot template
  - When the body-trim test reads it
  - Then it holds at most 4,100 characters
- [ ] AC-3: The suite
  - Given the branch
  - When the agent runs the full suite
  - Then it passes

## Dependencies
- The boot cap test (ADR-0046).
