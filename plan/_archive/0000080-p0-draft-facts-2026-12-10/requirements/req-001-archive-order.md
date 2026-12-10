---
title: "Requirement: REQ-001 - archive-order"
summary: "run-start.mjs orders archives by their Pipeline start."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - archive-order

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get P0 drafts with the current facts, so P0 needs no fix of a stale fact.

## Functional Requirements
- `scripts/run-facts.mjs` exports `archivesByStart()`, which orders archive folders by the `Pipeline start` in each build log.
- An archive with no readable start sorts by its folder name, before the archives that have one.
- `run-start.mjs` prints `Last archive:` and `Like run:` from that order.

## Acceptance Criteria
- [ ] AC-1: Start order
  - Given archive `0000009-b` that started after archive `0000010-a`
  - When the agent runs `run-start.mjs`
  - Then `Last archive:` names `0000009-b`
- [ ] AC-2: Like run
  - Given two like runs in the same order
  - When the agent runs `run-start.mjs`
  - Then `Like run:` names the one that started last
- [ ] AC-3: No start
  - Given an archive with no `Pipeline start`
  - When the agent runs `run-start.mjs`
  - Then the script still prints its facts

## Dependencies
- None.
