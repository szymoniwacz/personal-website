# Stage 13 bootstrap and Agent Goal index

Prepared 2026-12-05. Authority: D-025/D-026, owner's local-only bootstrap/backlog brief. Baseline:
main `15c959563cb59dfff6b299d48f7dc754b49f8dae`, merged PR #8, verified remotely.
This record owns bootstrap evidence, requirement coverage and the goal index;
GitHub issues own each goal's acceptance criteria. No implementation starts here.

## Definition and readiness

The accepted requirements/blueprint/addendum supply project definition; their
content is reconciled rather than repeating an owner interview. All 26 contract
areas have explicit statuses. README/AGENTS describe the product, vision/glossary
are customized, existing MIT/copyright/owner are retained, and the project-owned
TypeScript/Astro profile is selected. No product-scaffold files exist.

Canonical greenfield bootstrap permits real commands to be deferred to the first
scaffold-producing goal. G01 owns supported version selection, locked installation,
actual local preview/build/test/lint/typecheck commands, compatibility evidence and
applicable product CI before handoff/subsequent goals. No package is installed or
placeholder command/scaffold created merely to satisfy this gate.

The [requirements readiness table](../../.ai/docs/project-requirements.md#project-readiness)
is the authoritative current gate. Local preparation checks can pass without
product validation; bootstrap completion still requires human review of its PR.
G01 waits for that review/merge and a separate explicit local instruction. The
owner's stage 13 authorization does not cancel the current “no implementation yet”
stop. Later goals require merged predecessor outcomes and fresh preflight.

## Local audit and existing controls

| Evidence / check | Finding |
|---|---|
| Default branch and research baseline | PR #8 merged; local main matches 15c9595; no existing Agent Goal issues found in all-state repository search before drafting |
| Product code and test coverage | No package manifest/lockfile, src/public application or product tests in tracked files; P0/P1 capabilities are MISSING, confirmed by repository inventory, not inferred from a failed test |
| Compatibility/runtime | UNKNOWN until G01 actually installs/pins/builds/checks supported versions; supplied isolated npm DNS failure is not repository failure or incompatibility |
| Private workflow runtime | Doctor reports ready, materialized entry and initialized private submodule available; revision b7c383d; no workflow update performed |
| Existing CI | adapter-contract on push/PR only; preserve it. Bootstrap adds no executor, schedule, permission change or deployment job |
| Branch controls | GitHub API reports main unprotected (404 Branch not protected). Signed branches, reviewed PRs and human merge are project policy, not a claim of enforced protection; no settings changed |
| License/ownership | Existing MIT License / Copyright 2026 Szymon Iwacz retained; asset/claim/private workflow permissions are separate |
| Local checks | PASS: doctor, adapter contract tests, shell syntax, scoped links/anchors, requirement/dependency coverage, bootstrap-marker/scope review and workflow leak checks. Independent review found no blocking issues. Product checks not run; no implementation |

Audit recommendation: CONTINUE with bootstrap/backlog only. REQ-001–014 and
REQ-017–024 are MISSING as implemented capabilities; no website is delivered.
REQ-015/016 are DEFERRED P2, intentionally excluded. Professional facts/rights,
rendered accessibility/performance, participant readiness and observed usefulness
are still release/validation gates, not failures of a fixture-only foundation.
No audit alone authorizes execution or supplies missing evidence.

## Agent Goal index

The eight goals retain G01–G08 order, with the previous goal as an explicit
scheduling dependency; additional reused-interface dependencies are listed.
Dependencies mean verified outcomes merged into main, not merely closed issues.
Every issue also waits for bootstrap review/merge and a separate local start.
No Project Execution issue is created. Controlled backlog configuration stays
unchanged; eight creations are explicitly owner-requested, not automatic cycles.

| Goal | Requirements owned or verified | Direct prerequisites | Issue / status |
|---|---|---|---|
| G01 Foundation | REQ-018, REQ-021, REQ-022, REQ-023, REQ-024 | Bootstrap review/merge | [G01 #9](https://github.com/szymoniwacz/personal-website/issues/9) — open, not started |
| G02 Design system | REQ-001, REQ-008, REQ-010, REQ-019, REQ-020, REQ-022 | G01 | [G02 #10](https://github.com/szymoniwacz/personal-website/issues/10) — open, not started |
| G03 Content core | REQ-001, REQ-002, REQ-003, REQ-004, REQ-006, REQ-007, REQ-009, REQ-018, REQ-019, REQ-022, REQ-024 | G02 | [G03 #11](https://github.com/szymoniwacz/personal-website/issues/11) — open, not started |
| G04 Writing and locales | REQ-005, REQ-008, REQ-017, REQ-018, REQ-019, REQ-021, REQ-024 | G03 | [G04 #12](https://github.com/szymoniwacz/personal-website/issues/12) — open, not started |
| G05 Search and curated GitHub snapshots | REQ-003, REQ-011, REQ-012, REQ-018, REQ-019, REQ-021, REQ-022, REQ-024 | G04 | [G05 #13](https://github.com/szymoniwacz/personal-website/issues/13) — open, not started |
| G06 Playground | REQ-013, REQ-018, REQ-019, REQ-020, REQ-021, REQ-022, REQ-024 | G05 | [G06 #14](https://github.com/szymoniwacz/personal-website/issues/14) — open, not started |
| G07 Evidence navigator | REQ-014, REQ-018, REQ-019, REQ-021, REQ-022, REQ-024 | G06, G05, G03 | [G07 #15](https://github.com/szymoniwacz/personal-website/issues/15) — open, not started |
| G08 Integration quality and stage 14 handoff | REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013, REQ-014, REQ-017, REQ-018, REQ-019, REQ-020, REQ-021, REQ-022, REQ-023, REQ-024 | G07, G01, G02, G03, G04, G05, G06 | [G08 #16](https://github.com/szymoniwacz/personal-website/issues/16) — open, not started |

All eight issues were deduplicated against current repository state before each
creation and read back with exact title/body/dependency matches. They have no
execution command comments, assignees or automation/delegation markers. They are
backlog only; none is closed by the bootstrap PR.

G08 verifies all P0/P1 requirements and produces a stage 14 readiness report,
not participant-study execution or launch approval. G03/G04 can complete safe
fixture-tested capabilities while reporting absent approved content/CV/translation
as explicit partial requirements/release gates. No false claim of full release
completion is allowed. Larger playground labs and actual LLM remain deferred.

## Execution and release boundaries

Local agent execution only; no remote command comments, trusted delegation marker,
Project Execution issue, cloud executor/automation setup or concurrent delegation.
Existing GitHub validation CI remains ordinary PR validation. A later owner local
instruction selects one issue; dependency and implementation-readiness checks
must pass before any product work, with signed reviewed PR/human merge.

No P3/DG/HYP closeout, outreach/collection, purchases, unapproved factual content,
private sources/assets, publication waiver or implementation in this bootstrap.
D-022 domain operation/hosting cost/provider/deployment returns after building and
before launch. Participant research retains DG-02 readiness and explicit authority.
Historical “stage 13 not authorized/no issues” statements in imported records
remain snapshots; D-025 now authorizes preparation only. No evidence is upgraded.


## G01 execution follow-up

Bootstrap PR #17 merged as `274fb2e`; a separate explicit local instruction now
starts [G01 #9](https://github.com/szymoniwacz/personal-website/issues/9) under D-027.
The historical bootstrap status/command deferral above describes that earlier PR.
Current scaffold commands, evidence and compatibility limits live in
[foundation evidence](../foundation.md). G01 is implemented for PR review; it is
not merged here. G02–G08 remain unstarted and dependency-gated. No cloud execution,
auto-merge, deployment, empirical closeout or real-content clearance follows.
