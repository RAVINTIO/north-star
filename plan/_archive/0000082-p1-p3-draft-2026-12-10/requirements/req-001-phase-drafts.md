---
title: "Requirement: REQ-001 - phase-drafts"
summary: "p0-draft.mjs drafts the P1 files and the P3 reports with --phase."
status: "active"
version: "0.1.0"
---
# Requirement: REQ-001 - phase-drafts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md)
**Feature:** 0000082-p1-p3-draft
**Source:** US-001
**Priority:** must-have

## User Story

As the agent, I get P1 and P3 drafts from a like run, so each phase writes fewer files by hand.

## Functional Requirements
- `--phase 1` drafts `story-map.md`, `execution-plan.md`, `scope.md`, `risk-register.md`, `domain-glossary.md`, and each file under `requirements/`.
- `--phase 3` drafts `verification-report.md`, `security-report.md`, and `acceptance-evidence.md`.
- Both apply the id and version swaps, keep existing files, and print the `Review:` lines.
- With no `--phase`, the script drafts P0 as before.

## Acceptance Criteria
- [ ] AC-1: P1
  - Given a like run with P1 files
  - When the agent runs the script with `--phase 1`
  - Then each P1 file and requirement holds the new id and version
- [ ] AC-2: P3
  - Given a like run with P3 reports
  - When the agent runs the script with `--phase 3`
  - Then each report holds the new id
- [ ] AC-3: Refusal
  - Given a like run with no file for the phase, or a phase other than 0, 1, or 3
  - When the agent runs the script
  - Then it exits 2 and writes nothing

## Dependencies
- None.
