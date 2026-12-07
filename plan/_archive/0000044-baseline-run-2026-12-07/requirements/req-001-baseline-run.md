---
title: "Requirement: REQ-001 - baseline-run"
summary: "A one-line text change through the pipeline, metered after the merge as the token baseline."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - baseline-run

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000044-baseline-run
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I run a one-line text change through the pipeline and meter it, so that later cuts have a number to beat.

## Functional Requirements
- `ravintio-north-star/docs/token-meter.md` gains one line under Commands. It says to run the meter on the archived log after the merge to count P4.
- The run changes no other line outside `plan/` and `docs/`, apart from the version and changelog records that ship writes.
- After the merge, the agent runs the meter on the archived build log.
- The agent writes the table to `plan/token-baseline.md` with the feature id, the PR, and the time (ADR-0037).

## Acceptance Criteria
- [ ] AC-1: The doc line
  - Given the meter doc on the branch
  - When the agent runs the prose check and the full suite
  - Then the doc holds the new line under Commands
  - And both checks pass
- [ ] AC-2: A one-line change
  - Given the branch diff against `origin/main`
  - When the agent lists the changed lines under `ravintio-north-star/`
  - Then one added line is in `docs/token-meter.md`, besides the version and changelog records
- [ ] AC-3: The baseline record
  - Given the merged PR and the archived build log
  - When the agent runs the meter on that log
  - Then `plan/token-baseline.md` holds the table with a non-zero response count in P0 to P4
  - But a phase with 0 responses gets a failure note in place of a number

## Dependencies
- `ravintio-north-star/scripts/token-meter.mjs` from 0000043-token-meter.
