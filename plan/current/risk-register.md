---
title: "Risk Register - p0-response-cut"
summary: "Technical, operational, and security risks with their mitigations."
status: "active"
version: "0.1.0"
---
# Risk Register - p0-response-cut

**Skill:** [plan](../skills/ravintio-plan/SKILL.md) (updated by any agent that identifies a new risk)
**Feature:** 0000077-p0-response-cut
**Version:** 0.27.0
**Overall Risk Level:** low

## Risks

| ID | Category | Description | Likelihood | Impact | Mitigation | Status |
|----|----------|------------|------------|--------|-----------|--------|
| R-001 | technical | A draft carries a stale fact from the earlier run | medium | medium | `Review:` lines name each line with another feature id, and the agent stamps the design again | open |
| R-002 | technical | The cut misses its 18-response target | medium | low | Row 27 measures it, and the report names the gap | open |
| R-003 | technical | The P0 start line pushes a skill body over its cap | low | low | The line goes in a reference file, not a body | open |

## Assumptions Logged as Risks

| ID | Assumption | Impact if Wrong | Status |
|----|-----------|----------------|--------|
| A-001 | Archive folders sort by feature id | `Last archive:` names an older run | open |
