---
title: "Requirement: REQ-001 - skill-text-move"
summary: "Trigger-only sections of the four phase skill bodies move verbatim into reference files."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - skill-text-move

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000045-first-token-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I load phase skills that hold only the rules a light local run needs, so that each response re-reads fewer tokens.

## Functional Requirements
- Each moved section goes verbatim to `references/` of its skill.
- Each body holds a `## Pack Index` row per reference file that names its trigger.
- A test-pinned section stays in the body.
- `ravintio-north-star/tests/skill-text-move.test.mjs` guards the move.

## Acceptance Criteria
- [ ] AC-1: Shorter bodies
  - Given the four phase skill bodies, which hold 59,864 characters on `origin/main`
  - When the agent counts their characters after the move
  - Then the total is at most 47,891, a cut of at least 20%
  - And each reference file has a Pack Index row in its body
- [ ] AC-2: One home per rule
  - Given the four skills and their reference files
  - When the guard test lists every `rule:` id
  - Then each id occurs once across the body and its references
  - And `diff -rq` finds no difference from the `.claude/skills/` copies
- [ ] AC-3: Suite
  - Given the branch
  - When the full suite runs in a clean clone
  - Then every test passes

## Dependencies
- `plan/token-baseline.md` for the measure of record.
