---
title: "Requirement: REQ-001 - context-cut"
summary: "Six skill bodies move trigger-only and repeated text into references, under a cap of 53,296 characters."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - context-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000053-context-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I load shorter skill bodies, so that each response re-reads less text.

## Functional Requirements
- The sections that ADR-0043 lists leave the six bodies verbatim, into `references/` files of their skill.
- Each new reference file has a Pack Index row that names its trigger.
- Each rule id keeps one home across the body and its references.
- The `.claude/skills` copies match the pack.

## Acceptance Criteria
- [ ] AC-1: The cap
  - Given the six `SKILL.md` files
  - When the agent counts their characters
  - Then the total is at most 53,296
- [ ] AC-2: The moves
  - Given each new reference file
  - When the agent reads its skill's Pack Index
  - Then a row names the file and its trigger
  - And each rule id appears once across the body and its references
- [ ] AC-3: The suite
  - Given the branch
  - When the full suite runs, and `diff -rq` compares the pack and `.claude/skills`
  - Then the suite passes, and only `.ravintio-manifest` differs

## Dependencies
- ADR-0038 and its test `skill-text-move.test.mjs`.
