---
title: "Requirement: REQ-001 - response-cut"
summary: "Four rules join pipeline steps into fewer responses, and the baseline command prints TAP."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - response-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000050-response-cut
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I join steps that need no answer between them, so that a run spends fewer responses.

## Functional Requirements
- Rule `phase-load-skill` says to load the phase skill in the same response as the `open` command.
- Rule `p3-commit-reports` says to write the three reports in one response, with one commit per report.
- Rule `ship-ci-wait` and north-star Step 5 item 1 say to run `ci-wait.mjs checks` in the foreground.
- Rule `p0-start-baseline` says to end the background baseline command with `baseline-failures.mjs record`.
- `baselineCommand` in `product.yml` adds `--test-reporter=tap`.
- The `.claude/` copies match the pack files.

## Acceptance Criteria
- [ ] AC-1: The joined steps
  - Given the four rules in the pack and in `.claude/`
  - When the test reads each rule
  - Then each rule names its joined step
  - And `diff -rq` shows only `.ravintio-manifest` apart
- [ ] AC-2: The TAP baseline
  - Given the command that `baseline-command.mjs` prints
  - When the agent runs it and passes the output to `baseline-failures.mjs record`
  - Then `record` exits 0 and writes `None.`
- [ ] AC-3: The suite
  - Given the new test file
  - When the full suite runs in a clean clone
  - Then every test passes

## Dependencies
- `ci-wait.mjs` (ADR-0025) and `baseline-failures.mjs` (ADR-0017).
