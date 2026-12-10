---
title: "Requirement: REQ-001 - confirm-stamp"
summary: "build-log-phase.mjs confirm writes the design stamp and the confirmed line."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - confirm-stamp

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000081-error-cuts
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I meet none of the four errors, so no response goes to a fix.

## Functional Requirements
- `build-log-phase.mjs confirm` appends the confirmation line to `plan/current/design.md`, with the time in `DD MMM YYYY @ HH:MM AM` form.
- The script builds the time in code, so the locale can't change it.
- It also writes `Design confirmed: agent ({time})` under the P0 block.
- The P0 gate reference names the command.

## Acceptance Criteria
- [ ] AC-1: Stamp
  - Given a design with no confirmation line
  - When the agent runs `confirm` at 2026-12-10T17:05:00Z
  - Then the design ends with `Date and Time confirmed: 10 Dec 2026 @ 05:05 PM UTC`
  - And the log holds `Design confirmed: agent (2026-12-10T17:05:00Z)`
- [ ] AC-2: Refusal
  - Given no design, or a design that holds the line
  - When the agent runs `confirm`
  - Then it exits 2 and writes nothing
- [ ] AC-3: Locale
  - Given `LC_ALL=fi_FI.UTF-8`
  - When the agent runs `confirm`
  - Then the stamp still reads `AM` or `PM`

## Dependencies
- None.
