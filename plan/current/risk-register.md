---
title: "Risk Register - meter-loop-end"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - meter-loop-end

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000065-meter-loop-end
**Version:** 0.19.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | A late `--until` counts the next run's work | medium | medium | The doc names the next run's Pipeline start as the bound | open |
| R-002 | technical | A response at the exact P4 End lands in two rows | low | low | The phase test uses a half-open range, and the row takes only times after the End | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The agent knows when the post-merge work ends | The row holds too much or too little | open |
