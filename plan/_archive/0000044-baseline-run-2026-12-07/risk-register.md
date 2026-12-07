---
title: "Risk Register - baseline-run"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - baseline-run

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000044-baseline-run
**Version:** 0.3.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | Another session in the project overlaps the run window and adds tokens | low | medium | The run uses one session | open |
| R-002 | technical | The meter runs before the merge and leaves out P4 | low | medium | ADR-0037 runs it on the archived log after the merge | mitigated |
| R-003 | technical | A transcript format change makes a phase read 0 responses | medium | medium | AC-3 records a failure note in place of a number | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The meter reads the current transcript format | Phases read 0 responses | open |
