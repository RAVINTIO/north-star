# Security Report - p0-draft-facts

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000080-p0-draft-facts
**Version:** 0.31.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/run-facts.mjs`, `p0-draft.mjs`, `ship-draft.mjs`, `run-start.mjs`)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | injection | `scripts/p0-draft.mjs` | The prose check runs with an argument array and no shell | None | mitigated |
| S-002 | informational | path traversal | `scripts/run-facts.mjs` | The readers join fixed `plan/` paths with folder names from `readdirSync` | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A wrong fact in a draft | A malformed archive log | P0 drafts | low | low | Review lines and the agent's read | none |

## Risk register cross-check

- R-001 (fact swap hits a wanted line): mitigated. The script swaps only named lines.
- R-002 (shared start time): mitigated. The folder name breaks the tie.

## Recommendations

1. None before production.
