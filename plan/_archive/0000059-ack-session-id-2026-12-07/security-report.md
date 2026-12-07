# Security Report - ack-session-id

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000059-ack-session-id
**Version:** 0.12.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`scripts/run-start.mjs`, `tests/run-scripts.test.mjs`, the orchestrator reference), `docs/adr/0049-ack-session-id.md`
**Review Scope:** diff review, threat model

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | injection | `scripts/run-start.mjs` | The script writes an environment value into a tracked file. The allowlist `^[A-Za-z0-9-]{1,80}$` blocks newlines, path characters, and markup | None | mitigated |
| S-002 | informational | data-exposure | `plan/.orchestrator-ack` | The ack commits a session id. It is not a credential, and 0000058 committed one by hand | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A crafted variable writes text into the repo | The process environment | `run-start.mjs` | low | low | The allowlist | none |

## Risk register cross-check

- R-001 (host lacks the variable): mitigated by the fallback.
- R-002 (crafted variable): mitigated by the allowlist, see S-001.
- R-003 (test leak): mitigated. Each test sets the variable.

## Recommendations

1. None before production.
