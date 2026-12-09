# Security Report - loop-continue

**Skill:** [validate-and-accept](../skills/ravintio-validate-and-accept/SKILL.md)
**Feature:** 0000071-loop-continue
**Version:** 0.22.0

> It is advisory - the review makes no code changes. All findings require human review before action.

## Summary

**Overall Risk Assessment:** low
**Components Reviewed:** ravintio-north-star (`hooks/enforcement/loop-continue.mjs`, `setup.sh`, `setup.ps1`, `scripts/install-lifecycle.mjs`)
**Review Scope:** diff review, threat model, P2 reviewer findings

## Findings

| ID | Severity | Category | Component | Description | Recommendation | Status |
|----|----------|----------|-----------|-------------|----------------|--------|
| S-001 | low | availability | `hooks/enforcement/loop-continue.mjs` | A hook that always blocks would keep a turn open | Let every stop with `stop_hook_active` through | mitigated |
| S-002 | low | data-exposure | `hooks/enforcement/loop-continue.mjs` | The block reason quotes a roadmap feature id | None. The id is in the repo already | mitigated |
| S-003 | informational | config | `setup.sh`, `setup.ps1` | The wiring adds one advisory Stop hook. The launcher fails open | None | mitigated |

## Dependency Audit

| Package | Current Version | Known CVEs | Severity | Action Required |
|---------|----------------|------------|----------|----------------|
| none added | n/a | none | low | none |

## Threat Model

| Threat | Attack Vector | Affected Component | Likelihood | Impact | Existing Mitigation | Gap |
|--------|--------------|-------------------|------------|--------|--------------------|----|
| A turn can never end | A hook that blocks every stop | loop-continue | low | high | `stop_hook_active`, a `Blocked:` or `Question:` line, and the pause and park files | none |
| A hook crash blocks the agent | Bad JSON or an unreadable file | loop-continue | low | medium | Exit 0 with no output on every error path, advisory launcher | none |

## Risk register cross-check

- R-001 (blocks forever): mitigated by S-001.
- R-002 (blocks a wanted stop): mitigated. The second stop, a pause file, or a park file passes.
- R-003 (body cap): mitigated. The bodies stay under 62,100 characters.

## Recommendations

1. None before production.
