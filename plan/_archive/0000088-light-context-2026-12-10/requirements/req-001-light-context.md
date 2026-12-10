---
title: "Requirement: REQ-001 - light-context"
summary: "A light run reads one short section in place of the four phase skills."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - light-context

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000088-light-context
**Source:** US-001
**Priority:** must-have

## User Story

As the agent on a light run, I read one short section for P1 to P4, so that each later response re-reads less.

## Functional Requirements
- `orchestrator-light-discovery.md` gains a `## Light run: P1 to P4` section of at most 7,000 characters.
- The section names the draft, marker, check, archive, PR, and merge commands a light run uses.
- `orchestrator-phase-invocation.md` gains a `phase-light-run` rule: a light run reads the section in place of the four phase skills.
- The rule names the fallback: on a failed check, a hook block, or a subagent, load that phase's skill.
- The `.claude/skills` copies match the pack files.

## Acceptance Criteria
- [ ] AC-1: The section
  - Given `orchestrator-light-discovery.md`
  - When the test reads its `## Light run: P1 to P4` section
  - Then the section holds at most 7,000 characters
  - And it names `p0-draft.mjs`, `build-log-mark.mjs`, `prose-check.mjs check`, `run-archive.mjs`, `ship-draft.mjs`, and `ci-wait.mjs`
- [ ] AC-2: The rule
  - Given `orchestrator-phase-invocation.md`
  - When the test reads the `phase-light-run` rule
  - Then it names the light-run section and the four phase skills
  - And it names the fallback to the phase skill
- [ ] AC-3: The caps
  - Given the branch
  - When the agent runs the full suite
  - Then it passes with `body-trim.test.mjs` and `context-cut.test.mjs` unchanged

## Dependencies
- The drafts from ADR-0062 and the phase scripts from ADR-0069.
