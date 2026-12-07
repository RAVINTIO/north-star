---
title: "Requirement: REQ-001 - body-trim"
summary: "The skill bodies and the boot template lose overexplanation, under a cap, with every rule id kept."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - body-trim

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000057-body-trim
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I load a boot file and skill bodies without overexplanation, so that each response re-reads less text.

## Functional Requirements
- The 11 skill bodies and `templates/standard-boot.md` lose four kinds of text (ADR-0046):
  - role paragraphs and lines that restate a rule nearby
  - change history and ADR cites
  - descriptions of what a script or hook does
  - stale lines that no step uses
- Every `<!-- rule: ... -->` marker stays in its body.
- A test that pins cut text drops that assertion. It keeps any check of a rule that remains.
- A new cap test holds the bodies and the boot template at their new size.
- The local `.claude/skills` copies and `CLAUDE.md` match the pack.

## Acceptance Criteria
- [ ] AC-1: The caps
  - Given the trimmed pack
  - When the cap test runs
  - Then the 11 bodies hold at most 62,100 characters
  - And `standard-boot.md` holds at most 4,100
- [ ] AC-2: The rule ids
  - Given the rule ids in the bodies on `origin/main`
  - When the agent lists the rule ids in the trimmed bodies
  - Then both lists match
- [ ] AC-3: The suite and the copies
  - Given the trimmed pack and the edited tests
  - When the full suite runs in a clean clone
  - Then it passes, no test reads cut text, and each `.claude/skills` copy matches its pack file

## Dependencies
- The context cut from 0000053-context-cut (ADR-0043).
