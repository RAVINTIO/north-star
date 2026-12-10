---
title: "Requirement: REQ-003 - ship-title"
summary: "ship-draft.mjs takes the Feature title from the roadmap row."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - ship-title

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get P0 drafts with the current facts, so P0 needs no fix of a stale fact.

## Functional Requirements
- `ship-draft.mjs --from` sets the changelog `**Feature:**` line to the title of the roadmap row for the feature id.
- With no row, it keeps the line and prints a `Review:` line for it.

## Acceptance Criteria
- [ ] AC-1: Title
  - Given a roadmap row for the feature id
  - When the agent runs the draft mode
  - Then the changelog `**Feature:**` line holds the row title
- [ ] AC-2: No row
  - Given no roadmap row
  - When the agent runs the draft mode
  - Then a `Review:` line names the `**Feature:**` line

## Dependencies
- REQ-001.
