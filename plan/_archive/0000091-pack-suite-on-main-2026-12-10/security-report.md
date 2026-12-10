# Security Report - pack-suite-on-main

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000091-pack-suite-on-main
**Version:** 0.30.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`hooks/ravintio.yml`), `.github/workflows/ravintio.yml`
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | data exposure | `hooks/ravintio.yml` `pack-tests` | The push run keeps `contents: read`, `persist-credentials: false`, and no secret | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A push run gains write access | A changed job permission | `pack-tests` | low | medium | A test pins `contents: read` and no `: write` | none |

## Risk register cross-check

- R-001 (unseen red run): accepted. The red mark shows on the commit.
- R-002 (ci-wait confusion): mitigated. The push run uses the squash commit, not the PR head.

## Recommendations

1. None before production.
