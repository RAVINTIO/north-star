---
title: "Requirement: REQ-001 - remeasure-run-2"
summary: "A one-line text change through the pipeline, metered after the merge and compared with the token baseline."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - remeasure-run-2

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000051-remeasure-run-2
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meter one more one-line change, so that I can compare the response cut with the baseline.

## Functional Requirements
- `ravintio-north-star/docs/token-meter.md` gains one line under Commands. It says that each re-measure adds a section below the baseline.
- `docs/architecture-overview.md` gains a data ownership row for `plan/token-baseline.md`.
- The run changes no other line outside `plan/` and `docs/`, apart from the version and changelog records that ship writes.
- After the merge, the agent runs the meter on the archived build log.
- The agent adds a re-measure section to `plan/token-baseline.md` with the table and the change from the baseline and from 0000049 (ADR-0039).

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
- [ ] AC-3: The re-measure record
  - Given the merged PR and the archived build log
  - When the agent runs the meter on that log
  - Then `plan/token-baseline.md` holds the run's table and its change from the baseline total and from 0000049
  - But a phase with 0 responses gets a failure note in place of a number

## Dependencies
- `ravintio-north-star/scripts/token-meter.mjs` from 0000043-token-meter.
- The baseline in `plan/token-baseline.md` from 0000044-baseline-run.
- The response cut from 0000050-response-cut.
