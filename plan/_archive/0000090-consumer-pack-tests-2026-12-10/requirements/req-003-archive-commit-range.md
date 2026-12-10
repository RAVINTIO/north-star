---
title: "Requirement: REQ-003 - archive-commit-range"
summary: "The log check reads only an archived run's own commits."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-003 - archive-commit-range

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000090-consumer-pack-tests
**Source:** US-001
**Priority:** must-have

## User Story

As a human who imports the pack, I run `pack-tests` in my repo, so that CI goes green without the source repo's docs.

## Functional Requirements
- For a log outside `plan/current/`, checks 10 and 13 of `build-log-check.mjs` end their commit range early.
- The range ends at the commit that added the log at its own path.
- When that commit is the one that added the log, the range is empty and both checks skip.
- A log at `plan/current/` keeps the range to `HEAD`.

## Acceptance Criteria
- [ ] AC-1: Squash archive
  - Given an archive that one commit added, and a later run's commit to `plan/current/risk-register.md`
  - When the agent checks the archived log
  - Then it reports no Early Complete finding
- [ ] AC-2: Unsquashed archive
  - Given a run whose artefacts and archive sit in their own commits, and a later run's commit
  - When the agent checks the archived log
  - Then it compares only the run's own commits
- [ ] AC-3: Current log
  - Given a log at `plan/current/build-log.md` with an early Complete line
  - When the agent checks it
  - Then it still reports the finding

## Dependencies
- None.
