---
title: "Risk Register - p1-manifest-phase"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - p1-manifest-phase

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000068-p1-manifest-phase
**Version:** 0.15.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A docs-only P2 that touches only the carved-out paths loses the start check | low | low | P2 always commits code or tests elsewhere | open |
| R-002 | operational | Repos that copied the old check keep the bug | medium | medium | Setup copies the fixed script on the next update | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | P2 always commits outside `src/*/component.yml` and `src/*/docs/` | Check 10 skips P2 for that run | open |
