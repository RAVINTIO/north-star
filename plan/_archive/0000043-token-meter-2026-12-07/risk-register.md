---
title: "Risk Register - token-meter"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - token-meter

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000043-token-meter
**Version:** 0.2.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A Claude Code update changes the transcript fields, and the meter reads zero | medium | medium | The script prints the response count, so a zero count shows the break | open |
| R-002 | technical | One response spans several transcript entries, and a naive sum counts it more than once | high | high | Count each `message.id` once. AC-2 tests it | mitigated |
| R-003 | security | Transcripts hold prompts and file text, and output could leak them | low | medium | Print counts only. The test checks that no message text appears | mitigated |
| R-004 | operational | Another session in the same project overlaps the run window and adds tokens | low | medium | The doc page tells the agent to run one session per project during a measured run | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Build-log times and transcript times share one UTC clock | Responses land in the wrong phase | open |
