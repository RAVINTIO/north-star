---
title: "Requirement: REQ-001 - run-start-facts"
summary: "run-start.mjs prints the facts P0 needs."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - run-start-facts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000077-p0-response-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get the P0 facts from `run-start.mjs`, so that I skip the version, archive, and backlog reads.

## Functional Requirements
- After its start lines, `run-start.mjs` prints `Version: {current}, next minor {next}` from `product.yml`.
- It prints `Last archive: plan/_archive/{name}`, the last archive folder by name.
- It prints `Backlog: {ids}` for each open `plan/backlog/{id}-{slug}/` folder, or `Backlog: none open`.
- It prints `Skills inbox: empty`, or the count of `SKILL.md` files in `ravintio-north-star/skills-inbox/`.
- The slug stem is the row slug with any trailing `-{n}` removed. If an archive shares the stem, the script prints `Like run: plan/_archive/{name}` for the newest one.
- After a `Like run:` line, it prints the `p0-draft.mjs` command for the feature and that archive.
- A missing file or folder gives `none` for that fact. The script never fails on a fact.

## Acceptance Criteria
- [ ] AC-1: The facts
  - Given a repo with `version: "0.4.0"`, two archives, one open backlog entry, and an empty inbox
  - When `run-start.mjs` starts a row
  - Then it prints `Version: 0.4.0, next minor 0.5.0`, the last archive, the backlog id, and `Skills inbox: empty`
- [ ] AC-2: A matching run
  - Given a row `0000009-demo-run-3` and archives `0000004-demo-run-2-{date}` and `0000006-other-{date}`
  - When `run-start.mjs` starts the row
  - Then it prints `Like run:` with the `0000004` archive and the `p0-draft.mjs` command
  - But a row with no matching archive prints no `Like run:` line
- [ ] AC-3: No facts
  - Given a repo with no archive, no backlog, and no version
  - When `run-start.mjs` starts a row
  - Then it exits 0 and prints `none` for each missing fact

## Dependencies
- `run-start.mjs` (ADR-0033).
