# Security Report - first-token-cut

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000045-first-token-cut
**Version:** 0.4.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (four phase skills, their references, `tests/skill-text-move.test.mjs`)
**Review Scope:** diff review, threat model

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | config | ravintio-north-star | Credential and attribution rules in `skills/ravintio-ship/SKILL.md` Step 9 could have moved out of the body. They stayed: `orc-ship-pr-credential-scan` and `shp-pr-attribution-check` are still in the body | None | mitigated |
| S-002 | informational | config | ravintio-north-star | The moved rules keep their text, and the guard test checks one home per rule id | None | mitigated |
| S-003 | informational | injection | ravintio-north-star | The guard test reads pack files only, with no shell call and no input | None | false-positive |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A safety rule stops loading when it applies | Its trigger is unclear | ravintio-north-star | low | medium | Safety rules stay in the bodies. Each Pack Index row names its trigger | none |

## Risk register cross-check

- R-001 (missed rule): open. The Pack Index rows name each trigger.
- R-002 (pinned text): mitigated. The rework rule stayed, and the suite passes.
- R-003 (dropped or doubled rule): mitigated. The ids match `origin/main`.

## Recommendations

1. None before production.
