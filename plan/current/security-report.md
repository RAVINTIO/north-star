# Security Report - ship-draft

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000079-ship-draft
**Version:** 0.31.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/ship-draft.mjs`, ship skill)
**Review Scope:** diff review

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | informational | credential handling | `scripts/ship-draft.mjs` | The credential scan names no value in its message | None | mitigated |
| S-002 | low | injection | `scripts/ship-draft.mjs` | `--pr {file}` writes to any path the agent names | The agent names a scratch path | accepted |
| S-003 | informational | injection | `scripts/ship-draft.mjs` | The script runs `git` and `check-attribution.mjs` with argument arrays, with no shell | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A token reaches a public PR | A pasted token in the changelog | PR body | low | high | The scan refuses six token patterns | other token forms |

## Risk register cross-check

- R-001 (stale fact): mitigated by the `Review:` lines.
- R-002 (credential): mitigated by the scan.
- R-003 (body cap): mitigated. The bodies hold 62,070 characters.

## Recommendations

1. None before production.
