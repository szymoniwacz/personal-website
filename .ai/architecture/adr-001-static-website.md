# ADR-001 — Static website with isolated local enhancements

Current preparation boundary: D-025/D-026 now authorize local bootstrap/backlog
only, documented in the [bootstrap record](../../docs/planning/stage13-bootstrap.md).
The architecture remains unimplemented; G01 owns actual scaffold/version/command
checks after bootstrap review/merge and a separate explicit local instruction.
Historical decision/evidence scopes below remain unchanged.

Date: 2026-12-04. Status: selected delegated design baseline under D-018/D-021;
not implemented, benchmarked, compatibility-tested or a deployment decision.

## Context and decision

The core is evidence-rich bilingual content with optional local interactivity.
Select Astro static output, strict TypeScript, semantic HTML/custom CSS and small
native enhancements. Detailed layout, data flow, schema, tooling intent and safe
simulation design have one authority: [blueprint §12](../../docs/planning/preimplementation-blueprint.md#12-technical-architecture).
[REQ-001–024 and VAL-007–013](../docs/project-requirements.md) own acceptance.

## Alternatives and consequences

The blueprint compares Rails (owner expertise, unnecessary core server/database),
Next.js (capable but broader than the selected static need) and plain HTML
(repeated templates/localization/validation effort). Selection is a delegated
trade-off, not measured superiority. Static output is portable and normal builds
are offline after dependency installation. Reviewed public snapshots and a local
search/FAQ avoid a live API. Native deterministic demos avoid arbitrary execution;
prepared Ruby output is labelled, synthetic analytics is never professional proof.
No runtime LLM, private corpus, credentials, database or visitor account is needed.

Rights/accuracy approval applies before public Git as well as generated output.
A build approval flag cannot make a confidential source safe. Versions, package
compatibility and actual commands must be checked at separately authorized
bootstrap. Product CI and manual accessibility/performance checks are planned;
existing adapter CI is retained. No deployment job or provider is selected.

## Revisit and gates

Revisit if actual content workflows, evaluated tasks, safe demo needs or measured
budgets contradict this choice. A future real backend/demo or LLM needs separate
requirements, security/privacy/cost review and an ADR. Domain operation, hosting
costs/provider and deployment remain D-022 deferrals after building and before
stage 15; stage 13 authority and project readiness are still required.

Evidence: SRC-097 plus SRC-098–102 and reused SRC-022/025, indexed in the
[source map](../../docs/research/p3-research-index.md#preimplementation-blueprint-import-2026-12-04).
Documentation checks are not a full API audit, prototype or runtime proof.

## SRC-103 verification refinement

D-023/D-024 retain this architecture and G01–G08 order. Official static-builder
adapter guidance is SRC-108; it does not prove a supported local package/runtime
combination. The [addendum](../../docs/planning/research-validation-addendum.md)
reports an isolated Node v22.16.0/npm 10.9.2 registry lookup failing with EAI_AGAIN
and no listed cached Astro package; neither was rerun on this repository. No
installation/build or incompatibility is established. After separate stage 13
authority, merge and bootstrap readiness, G01 must select supported versions,
lock dependencies and record actual fixture-only build/typecheck/tests before
later product tasks. No provider/production configuration is needed for that
local check; D-022 and all publication/collection gates remain.

Blueprint §12/G06 and REQ-013 now include two small prepared query/migration
educational examples, not real database execution or migration safety proof.
REQ-014 stays deterministic. G02 token checks and VAL-010 actual component states
follow the addendum's bounded calculations; no rendered prototype was produced.
