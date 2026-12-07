---
title: "Risk Register - context-cut"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - context-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000053-context-cut
**Version:** 0.8.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The agent misses a trigger and skips a moved rule | medium | medium | Each index row names the trigger | open |
| R-002 | technical | A move cuts a range at the wrong place and drops text | low | high | The script copies exact ranges, and the suite runs on the result | open |
| R-003 | operational | The `.claude/skills` copies drift from the pack | low | medium | P3 diffs the trees | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | A trigger-only section can wait for its trigger | The agent misses a rule | open |
