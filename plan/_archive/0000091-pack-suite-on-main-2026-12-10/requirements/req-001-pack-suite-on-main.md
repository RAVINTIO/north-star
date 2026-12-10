---
title: "Requirement: REQ-001 - pack-suite-on-main"
summary: "The pack-tests job runs on each push as well as on an open or updated PR."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - pack-suite-on-main

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000091-pack-suite-on-main
**Source:** US-001
**Priority:** must-have

## User Story

As a human who imports the pack, I see the suite run on each push to `main`, so no PR guard hides a failure.

## Functional Requirements
- The `pack-tests` job in `ravintio-north-star/hooks/ravintio.yml` runs on a push event.
- It still runs on an open or updated PR, and skips the PR close event.
- `.github/workflows/ravintio.yml` matches the pack file.

## Acceptance Criteria
- [ ] AC-1: Push run
  - Given the pack workflow
  - When the agent reads the `pack-tests` condition
  - Then it holds the push event and the open or updated PR
- [ ] AC-2: Close skip
  - Given the same condition
  - When the agent reads it
  - Then it leaves out the PR close event, and the job keeps `contents: read`
- [ ] AC-3: Live run
  - Given the merge of this feature
  - When the squash lands on `main`
  - Then a `pack-tests` run starts on the squash commit

## Dependencies
- ADR-0064, decision 5.
