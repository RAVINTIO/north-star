---
title: "Requirement: REQ-001 - p2-paths"
summary: "Check 10 leaves the P1 manifest and data contract out of the P2 paths."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - p2-paths

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000068-p1-manifest-phase
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I archive a run whose P1 wrote a component manifest, so that ship ends without a false finding.

## Functional Requirements
- The P2 path list excludes `src/*/component.yml` and `src/*/docs/**`.
- The comment above the list names the carve-out and the plan rule behind it.

## Acceptance Criteria
- [ ] AC-1: A P1 manifest
  - Given a commit of `src/demo/component.yml` 90 s before the P2 Start
  - When the agent runs `build-log-check.mjs`
  - Then it reports no P2 finding
- [ ] AC-2: Early P2 code
  - Given a commit of `src/app.js` before the P2 Start
  - When the agent runs the check
  - Then it reports the P2 finding
  - And the full suite passes

## Dependencies
- `build-log-check.mjs` check 10.
