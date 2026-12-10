---
title: "Risk Register - error-cuts"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - error-cuts

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000081-error-cuts
**Version:** 0.33.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The wait hides a GREEN marked with no check run | low | low | The implement rule still asks for the check | open |
| R-002 | technical | The boot line pushes the template over its cap | medium | low | Trim other boot lines in the same unit | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A wait of under 1 s per GREEN costs less than a refused call | A slower P2 | open |
