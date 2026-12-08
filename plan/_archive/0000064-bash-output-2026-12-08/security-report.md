# Security Report - bash-output

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000064-bash-output
**Version:** 0.18.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`skills/ravintio-north-star/SKILL.md`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | config | `skills/ravintio-north-star/SKILL.md` Step 5 | The detach is a local git step. It changes no remote state and no merge guard shape | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| Work left on a detached HEAD | A commit after the detach | Step 5 | low | low | Step 5 item 6 checks out the next branch before any commit | none |

## Risk register cross-check

- R-001 (detached HEAD confuses a step): mitigated by item 6.
- R-002 (gh still pulls): open until this run's merge shows the output.

## Recommendations

1. None before production.
