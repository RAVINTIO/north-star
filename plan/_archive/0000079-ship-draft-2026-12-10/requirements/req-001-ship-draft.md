---
title: "Requirement: REQ-001 - ship-draft"
summary: "The draft mode writes the changelog and the build report sections from a like run."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - ship-draft

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000079-ship-draft
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I draft the changelog and build report from a like run, so P4 takes fewer responses.

## Functional Requirements
- `ship-draft.mjs {feature-id} --from plan/_archive/{run}` reads the like run's changelog and archived build report.
- It writes `plan/changelog/{feature-id}-{date}.md` with the id, slug, version, date, and a pending PR line swapped in.
- It writes `plan/current/build-report.md` from the like run's agent sections, the text before `## Workflow governance`.
- It keeps a file that exists, and prints a `Review:` line for each draft line that names another id.

## Acceptance Criteria
- [ ] AC-1: Changelog draft
  - Given a like run with a changelog
  - When the agent runs the draft mode
  - Then the changelog holds the new id, version, and date, and a pending PR line
- [ ] AC-2: Build report draft
  - Given the like run's archived build report
  - When the agent runs the draft mode
  - Then `build-report.md` holds its agent sections and no governance section
- [ ] AC-3: Keep and review
  - Given a changelog that exists and a draft line that names another id
  - When the agent runs the draft mode
  - Then it keeps the file and prints a `Review:` line

## Dependencies
- The id swap in `p0-draft.mjs` (ADR-0062).
