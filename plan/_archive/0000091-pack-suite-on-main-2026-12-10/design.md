# Design - 0000091-pack-suite-on-main

## Feature
- Problem: a consumer repo may run `pack-tests` only when a PR changes the pack. A failure then stays hidden until the next pack change. The pack workflow runs no suite on `main`.
- Adoption mode: standard-iterative (signal: pack source beside the 0000090 archive)
- Feature ID: 0000091-pack-suite-on-main
- Discovery: see `plan/current/discovery.md`
- Track: light
- Version: 0.29.0 to 0.30.0 (minor, the feature-run default)

## Product Layer
- User stories:
  - US-001: As a human who imports the pack, I see the suite run on each push to `main`, so no PR guard hides a failure.
- Acceptance criteria confirmed: 3
  - AC-1: The `pack-tests` job runs on an open or updated PR and on a push.
  - AC-2: The job still skips the PR close event and reads the repo only.
  - AC-3: The repo workflow matches the pack file, and the overview names the push run.
- Constraints: the workflow keeps `contents: read` for the job.
- Integrations: GitHub Actions.

## Architecture Layer
- Latency target: the job ends in under 2 minutes.
- Availability target: not applicable
- Scalability target: not applicable
- Security: no auth. The job reads the repo and writes nothing. Data classification: internal.
- Data privacy: no regulated data.
- Observability: the push run shows on the `main` commit.
- Cost boundary: one `if:` line in two workflow copies, one test, and one overview sentence

## Engineering Layer
- Stack: GitHub Actions YAML / node:test / no database / GitHub Actions CI / Build target: local
- Components: `ravintio-north-star`, whose `hooks/ravintio.yml` runs `pack-tests` on a push.
- Data ownership: the pack owns its workflow file. The job owns no data.
- Deployment: ships in the pack. Setup copies the workflow to `.github/workflows/`.
- API versioning: not applicable

## Component Paths
- ravintio-north-star/
- .claude/
- plan/
- docs/
- product.yml

## Scope
- In: the `pack-tests` `if:` line in both workflow copies, its test, and one overview sentence.
- Out: a report of a failed `main` run to the next feature's P0.
- Deferred: nothing deferred.

## Assumptions
- The workflow's `push` trigger covers `main` and `master` already. Impact if wrong: the job never runs on a push.

## Risks
- A failed push run on `main` goes unseen, because no PR waits on it. Likelihood: medium. Impact: low. The red mark shows on the commit.

## Dependencies
- Upstream: the `pack-tests` job and ADR-0064.
- Downstream: none.
- Approved dependencies: none.

## Active Skills
None

## Skill Map
| Requirement | Best-fit Skill | Rationale |
|-------------|----------------|-----------|
| REQ-001 - pack-suite-on-main | ravintio-implement | One workflow line and its test |

## Repo Instructions
None

## Confirmation


Agent confirmed against plan/north-star.md: yes // Date and Time confirmed: 10 Dec 2026 @ 04:48 AM UTC
