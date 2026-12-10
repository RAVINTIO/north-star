---
title: "Requirement: REQ-003 - ship-skill-text"
summary: "Ship Steps 1, 6, and 9 name the script, and the skill bodies stay under their cap."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - ship-skill-text

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000079-ship-draft
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I draft the changelog and build report from a like run, so P4 takes fewer responses.

## Functional Requirements
- Ship Step 1 runs the draft mode when `run-start.mjs` printed a `Like run:` line.
- Ship Step 9 writes the request with the PR mode.
- The skill bodies hold no more than 62,100 characters, and the local copy matches.

## Acceptance Criteria
- [ ] AC-1: Draft step
  - Given the ship skill
  - When the agent reads Step 1
  - Then it names `ship-draft.mjs` with `--from`
- [ ] AC-2: PR step
  - Given the ship skill
  - When the agent reads the request-file rule
  - Then it names `ship-draft.mjs` with `--pr`, the Write tool, and `pulls --input {file}`
- [ ] AC-3: Cap and copy
  - Given the pack skills and `.claude/skills/`
  - When the suite runs the body cap test and the agent diffs the trees
  - Then both pass

## Dependencies
- REQ-001 and REQ-002.
