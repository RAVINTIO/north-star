---
title: "Risk Register - read-ranges"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - read-ranges

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000073-read-ranges
**Version:** 0.24.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | operational | The agent misses a text rule with no hook | medium | low | Row 24 measures the reads | open |
| R-002 | technical | A cut removes a rule the agent still needs | low | low | Orchestrator Hard Limit 8 keeps the grouping rule | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | The agent follows a boot rule without a hook | Row 24 shows no fall in Bash output | open |
