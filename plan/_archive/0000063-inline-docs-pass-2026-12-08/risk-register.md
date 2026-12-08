---
title: "Risk Register - inline-docs-pass"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - inline-docs-pass

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000063-inline-docs-pass
**Version:** 0.17.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | The agent reviews its own prose and misses its own habits | medium | low | `prose-check.mjs` still runs on every changed doc | open |
| R-002 | technical | The skill line passes the body size cap | medium | low | Cut an equal number of characters from the same section | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | An inline pass suffices for fewer than 30 added lines | Small docs keep a few more style faults | open |
