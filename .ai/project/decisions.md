# Project Decisions

Record approved project direction separately from unresolved choices. Initial
approval comes from the owner's project context initialization brief, not from
completed research or discovery.

## Decisions

| ID | Approved decision | Basis |
|---|---|---|
| D-001 | Adopt the vision and long-term outcomes in [Product Context](product-context.md). | Owner's product vision. |
| D-002 | Use a research-driven, evidence-based process before committing to product, design, or technical choices. | Owner's project principles. |
| D-003 | Explicitly distinguish verified facts, hypotheses, recommendations, open questions, and approved decisions. | Owner's evidence requirements. |
| D-004 | Prioritize authenticity, credibility, usability, accessibility, maintainability, privacy, and performance. | Owner's quality priorities. |
| D-005 | Never invent achievements or personal information; never expose private information or private AI workflow files. | Owner's authenticity and privacy constraints. |
| D-006 | Write project documentation in English; website language strategy remains open. | Owner's documentation constraint. |
| D-007 | Follow the phase order in the [Roadmap](roadmap.md), keeping later choices open until relevant discovery is complete. | Owner's roadmap and open-decision constraints. |
| D-008 | Limit this task to the three requested project context files; exclude website implementation, technology selection, implementation issues, and reusable workflow changes. | Owner's explicit task scope. |
| D-009 | After context initialization is merged, prepare a separate Research & Discovery Plan PR and update roadmap/context links. This authorizes planning documentation, not research execution or product/technical choices. Keep that PR open for review. | Owner's follow-up research-planning brief. |
| D-010 | Execute P0 public-source preparation and P1 literature/official-guidance research under the merged PR #2 plan, using Essential research and selective Extended investigation for consequential uncertainty. Do not initiate paid purchases, external outreach or personal data collection. | Owner's research-execution brief, 2026-12-02. Execution scope and pending closeout: [research record](../../docs/research/research-execution.md). |
| D-011 | Approve the bounded P0/P1 Essential research closeout and accept documented literature access limitations for this phase only. Preserve all outstanding literature gaps for targeted investigation before dependent positioning, personal branding and visual design decisions. Authorize self-correcting-review auto-merge for PR #3 only, local main update and repository verification; do not start P2 or subsequent phases. | Owner's explicit closeout approval and PR #3 merge authorization, 2026-12-02; [closeout](../../docs/research/research-execution.md#closeout-against-the-approved-plan). |
| D-012 | Execute P2 Website Benchmark using Essential research with selective extensions for experienced Senior/Staff Engineers, Ruby developers and independent product builders. Perform public website research, update evidence/context/roadmap, validate and independently review, then create a review-ready PR. Do not merge, start P3, approve product choices or implement the website. | Owner's P2 brief and 2026-12-04 resume; [benchmark report](../../docs/research/website-benchmark.md). |
| D-013 | Approve the bounded P2 Essential benchmark closeout and accept its documented limitations for this phase only. Preserve outstanding literature and benchmark gaps before dependent decisions. Authorize self-correcting-review auto-merge for PR #4 only and synchronization of local main; do not start P3. | Owner's explicit closeout approval and PR #4 merge authorization, 2026-12-04; [limitations](../../docs/research/website-benchmark.md#limitations-and-closeout). |
| D-014 | Import the owner-approved P3 handoff: accept questionnaire proposals, goal/interest ratings and corrections as owner preferences and candidate directions, retain all evidence gaps and add Interactive Engineering Playground to the candidate backlog only. Initial domain szymon.iwacz.pl selected; no initial ruby.pl integration; English primary / Polish secondary preferred pending validation. Authorize documentation/roadmap updates, validation, independent review, signed commit, push and a review-ready PR only. Do not merge, imply full P3 completion, begin outreach/collection or start P4. | Owner import brief and supplied handoff, 2026-12-04; [SRC-043 provenance and P3 status](../../docs/research/product-discovery.md), [responses](../../docs/research/discovery-responses.md). |
| D-015 | Import all three supplied P3 research documents into docs/research after privacy review, preserve evidence/limitations and owner decisions, reconcile source IDs, update gaps/hypotheses/indexes/context, validate, independently review, commit, push and open one PR. Preserve unrelated untracked files. Do not merge, close P3 or start P4; no outreach, new private-data collection, purchases, publication approval or product/technology selection implied. | Owner's explicit three-document import brief, 2026-12-04; [import provenance/source index](../../docs/research/p3-research-index.md). |
| D-016 | Import professional-evidence-register.md into docs/research after privacy review, reconcile evidence IDs, record the owner-approved preparation scope, update relevant P3 documentation/gaps, validate, independently review, commit, push and open one PR. Preserve unrelated files. Do not merge, close P3 or start P4; no fresh private collection, outreach, website publication or product selection is authorized. | Owner's explicit import brief, 2026-12-04; [SRC-096 provenance](../../docs/research/p3-research-index.md#professional-evidence-register-import-2026-12-04). |
| D-017 | Accept all nine categories for further content preparation, none excluded: employment history and roles; former employer names; non-confidential commercial project descriptions; public GitHub projects; open-source contributions; AI use in software development; certificates and distinctions; education; community activity and mentoring. Each item still requires accuracy, confidentiality, publication wording and rights verification. This does not authorize publication, private employer artifacts or third-party disclosure, content architecture, case-study priority or a later phase. | Owner approval reported in supplied SRC-096 section 2, 2026-12-04, recorded at owner's request in D-016. Original approval conversation was not supplied or independently checked. |
| D-018 | Import SRC-097 as a reversible delegated planning baseline for stages 6–12 (P3–P9), reconcile requirements/evidence/design/architecture, validate, independently review, sign commits, push and open one PR. Delegation permits choices despite explicitly retained evidence gaps; it does not close empirical P3, test hypotheses, waive D-011/D-013 limitations or D-017 publication gates, authorize stage 13, collection/outreach, purchases, deployment or merge. Earlier phase prohibitions in D-014–D-016 describe those completed import tasks; this is the new bounded planning authority. | Owner's current import/resume brief and supplied [SRC-097 blueprint](../../docs/planning/preimplementation-blueprint.md), 2026-12-04; earlier delegation conversation reported in source, not independently inspected. |
| D-019 | Select the blueprint's working positioning, priorities, English-root/Polish-secondary core, information architecture and editorial engineering-journal UX direction as reversible design choices. Preserve owner ratings and distinguish editorial identity/headline from verified professional titles or final public copy. | Delegated stage 7/9/10/11 choices, [blueprint sections 7, 9–11](../../docs/planning/preimplementation-blueprint.md); DG-01/03/05/06/08 remain open. |
| D-020 | Adopt REQ-001–REQ-024 (BP-R01–BP-R24) with P0 core, P1 enhanced first release and P2 gated extensions; VAL-007–VAL-013 are unexecuted acceptance plans. WCAG 2.2 AA and field CWV are targets; asset budgets are provisional engineering constraints. No capability is delivered and no audience efficacy is validated. | Delegated stage 8 baseline, [canonical requirements](../docs/project-requirements.md); original FC/Q references retained. |
| D-021 | Select Astro static output, strict TypeScript, semantic HTML/custom CSS and small native enhancements; no core server/database/auth, mandatory remote API or runtime AI. Playground and evidence navigator use deterministic local data with text fallbacks; live execution and LLM require separate gates. Exact versions and commands await authorized bootstrap. | Delegated stage 12 decision, [ADR-001](../architecture/adr-001-static-website.md), blueprint §12; publication/rights and private workflow boundaries unchanged. |
| D-022 | Defer domain operation/ownership/DNS, hosting/provider selection, actual hosting costs and budget, production configuration and deployment until after building, returning with the owner before stage 15 launch. Retain D-014's initial domain szymon.iwacz.pl and no initial ruby.pl integration. No domain control, free-tier eligibility, paid commitment or deployment readiness is assumed. | Owner's explicit current deferral and SRC-097; does not block this documentation task or mandate deployment before local building. Stage 13 still needs separate authority/readiness. |
| D-023 | Import SRC-103 into existing PR #8 at matched head 83aff8c, reconcile affected documentation, validate, independently review, sign a forward commit and push. Preserve D-001–D-022, source/claim/requirement/hypothesis IDs, research limitations and publication gates. Distinguish supplied private-material synthesis and failed npm probe from fresh public-source checks and recalculated token ratios. No merge, deployment, stage 13 code, outreach/collection or purchase. | Owner's explicit import/resume brief and [addendum](../../docs/planning/research-validation-addendum.md), 2026-12-04; earlier private analysis is reported, not independently inspected. |
| D-024 | Under delegated design authority, refine REQ-013/G06 with two small prepared educational examples (Rails query/eager-loading and migration sequencing); retain existing demos, priority and G01–G08 order. Select contrast-safe button foregrounds, essential-border candidate, underlined inline links and adjacent-color focus checks from the addendum. Link RV-01–RV-10 desk scenarios and token/build checks to VAL-007/008/010/011. No user-tested design or live database/migration guarantee; larger labs stay optional. | SRC-103 sections 2–5; [requirements](../docs/project-requirements.md), [blueprint](../../docs/planning/preimplementation-blueprint.md); all eight HYP remain empirically untested. D-022 operational deferrals remain; separate stage 13 authority after merge and bootstrap readiness still required. |
| D-025 | Authorize stage 13 preparation now: complete local readiness-safe project bootstrap and create G01–G08 Agent Goal issues with dependencies, requirement traces and acceptance criteria. No implementation starts in this task. No Project Execution issue, cloud executor setup/trigger, automatic delegation, merge, deployment, outreach/collection or purchase. Later goal execution requires a separate explicit local instruction, merged bootstrap and prerequisite verification. | Owner's explicit stage 13 authorization and local-only bootstrap/backlog brief; baseline main 15c9595, merged PR #8. |
| D-026 | Retain existing MIT License and Copyright 2026 Szymon Iwacz for covered repository material; owner remains maintainer, with third-party/private/claim rights separate. Select project-owned personal-website TypeScript/Astro profile. Use canonical greenfield exception: defer real website commands, supported/pinned versions, scaffold and applicable product checks to G01; no placeholder packaging. Retain signed reviewed branches, human merge and existing adapter CI; no branch-protection or automation changes. | Existing LICENSE, accepted ADR-001/REQ baseline and bootstrap task; [bootstrap record](../../docs/planning/stage13-bootstrap.md), [active profile](../stack-profiles/personal-website.md). |

## Open decisions

D-018–D-022 update current status without rewriting historical D-001–D-017.
Delegated design choices are decided for planning and remain reversible; empirical
questions and publication approvals are still unresolved. The
[requirements status table](../docs/project-requirements.md#project-decision-status)
owns area-by-area coverage.

| Decision area | Current status | Remaining gate / return trigger |
|---|---|---|
| Target audience and positioning | Delegated working direction, D-019; owner priorities preserved | DG-01/08 and VAL-007; no observed hiring efficacy; claim/title wording needs VAL-008 |
| Domain operation | Deferred, D-022; D-014 domain selection unchanged | Owner after build, before launch: ownership/DNS, configuration and costs |
| Language strategy | EN root / PL core parity selected, D-019/020 | Translation correctness/capacity and evaluator language evidence; VAL-009 |
| Content and information architecture | Candidate content treatment and route structure selected, D-019 | Every factual item and asset needs accuracy, attribution, confidentiality, wording and rights; D-017/VAL-008 |
| Functionality / first release | REQ-001–024 P0/P1 selected, P2 gated, D-020 | Separate stage 13 authority/readiness; no content or behavior delivered |
| Visual identity | Editorial journal tokens/layout baseline, D-019 | Contrast/accessibility and component validation, asset rights and evaluator tasks; no final visual assets produced |
| Technology stack | Static Astro/TS baseline, D-021, ADR-001 | Supported versions, compatibility and actual commands at authorized bootstrap |
| Hosting, budget and deployment | Deferred, D-022 | Owner after build and before stage 15; no provider, quote, production configuration or deployment job |
| Publication and collection | Not authorized by delegation | Item-level rights/accuracy before public distribution, including Git; DG-02 before any participant collection |

## Research and recommendation status

Public-source findings are recorded in the
[literature evidence register](../../docs/research/literature-evidence.md).
The [synthesis](../../docs/research/literature-synthesis.md) proposes research
recommendations and untested hypotheses; no audience, positioning, product,
numeric quality target or technical architecture choice is approved by this work.
The owner approved the bounded P0/P1 Essential closeout and phase-limited
literature access gaps (D-011). All outstanding literature gaps remain queued
before dependent positioning, personal branding and visual design decisions.
P2 public-site observations and proposed REC-007–REC-012/HYP-004 are now recorded
in the [benchmark report](../../docs/research/website-benchmark.md). The owner
approved its bounded Essential closeout and accepted the documented
limitations for this phase only (D-013). Outstanding gaps remain open for targeted
investigation before dependent decisions. D-014 now authorizes the bounded
[P3 response import](../../docs/research/product-discovery.md), not empirical
completion or P4. Owner interests and accepted proposals do not establish
audience findings, professional claims or approved release requirements.
Preserve the distinction between evidence, proposals and approved decisions.

D-015 extends the P3 documentation record with a partial artifact audit, bounded
secondary audience research and feasibility/pilot proposals. It does not revise
D-014 owner preferences or D-011/D-013 phase-limited gap acceptance. No new
positioning, budget, provider, quality-target or release decision is approved.

D-016 adds the claim-level professional evidence register without replacing prior
records or decisions. D-017 records preparation categories, not claim-level
publication permissions. Candidate narratives and case studies remain proposals;
all P3 gaps, untested hypotheses and later-phase gates remain in force.

## Current delegated planning update

D-018–D-022 distinguish selected design direction from empirical support. Historical
statements above that no product/technology choice was approved describe the
P0–P3 imports at their dates. Current choices and explicit deferrals are recorded
above; the imported research is not retroactively upgraded. HYP-001–HYP-008 remain
untested. No P3 closeout, publication, stage 13 or merge is approved here.

## Research validation addendum update

D-023/D-024 add bounded source and mathematical/desk checks to the planning
baseline; they do not amend any D-001–D-022 row. D-020's future product checks
remain unexecuted even though specified palette pairs were recalculated.
PE-027/034 gain narrow public support only; rights, credentials and other claims
remain gated. A reported npm DNS failure in a separate environment is not Astro
incompatibility or this repository's test result. Foundation readiness is still
pending: G01 must resolve versions and run actual fixture-only build/typecheck/tests
under separate authority after merge. Domain, cost and deployment investigations
are not prerequisites to that local foundation; they remain D-022 release gates.

## Stage 13 preparation status

D-025 supersedes earlier task-scoped “stage 13 not authorized” statements only
for bootstrap and backlog preparation. Those historical decisions and supplied
source records remain unchanged. D-026 records current project choices; readiness
is for G01's synthetic-fixture scaffold, subject to bootstrap human review/merge
and a separate local start instruction. All product requirements remain undelivered;
no HYP/DG closes and no individual claim/asset gains permission. D-022 operational
deferrals and DG-02 collection readiness remain. [Goal index](../../docs/planning/stage13-bootstrap.md)
records all eight issue references and the ordered dependency chain.


## G01 local foundation execution

| ID | Decision | Basis / boundary |
|---|---|---|
| D-027 | Execute Agent Goal #9 locally after merged bootstrap #17, validate, independently review and open one signed PR. Pin Node 22.23.5/npm 10.9.9 and Astro 7.4.14 with TS 5.9.3 (supported check peer range), exact tools and lockfile. Use synthetic registry/locale routes, no raw HTML, and ordinary Ubuntu 24.04 product validation CI with adapter boundary retained and no permission expansion. | Owner's explicit local instruction, 2026-12-05; [foundation evidence](../../docs/foundation.md) records official sources, actual commands, macOS 12 compatibility/support limits and unavailable local browsers. No auto-merge/deployment, G02–G08 start, publication waiver, empirical closeout or provider selection. |

D-027 supersedes prior “not started/no scaffold” status only for G01. Historical
D-001–D-026 and source/requirement IDs remain intact. Foundation tests do not
resolve full VAL/RV/HYP acceptance or real claim/asset rights.


## G02 local design system execution

| ID | Decision | Basis / boundary |
|---|---|---|
| D-028 | Execute Agent Goal #10 locally after merged bootstrap #17 and G01 #19; implement the selected editorial tokens/layouts with synthetic EN/PL fixtures, native theme/menu enhancements, token/axe/browser checks and bounded gzip budgets. Validate, review and open one signed PR. | Owner's explicit local instruction, 2026-12-05. [Design-system evidence](../../docs/design-system.md) records dependency evidence, control behavior, test scope and manual/platform limits. Human merge; no auto-merge, deployment, G03–G08 start, rights waiver or empirical closeout. |

D-028 extends current implementation authority only for G02. D-001–D-027 and all
source/requirement IDs remain intact. Missing manual screen-reader/zoom and release
checks are retained; token/axe results do not prove WCAG conformance.


## G03 local content core execution

| ID | Decision | Basis / boundary |
|---|---|---|
| D-029 | Execute Agent Goal #11 locally after merged bootstrap #17 and G02 #20; implement synthetic content templates and source/contribution/release checks, validate, review and open one signed PR. | Owner's explicit local instruction, 2026-12-05. [Content-core evidence](../../docs/content-core.md) records capabilities and remaining gates. Human merge; no auto-merge, deployment, G04–G08 start, factual publication approval or empirical closeout. |

The content registry remains deliberately synthetic-only until a separately
reviewed extension can carry item-level factual/source/rights approval records.
No approved PDF, bio, photo or direct contact value exists in product data.
REQ-007 remains a release blocker. D-001–D-028 and all existing IDs are preserved.


## G04 local writing and locale execution

| ID | Decision | Basis / boundary |
|---|---|---|
| D-030 | Execute Agent Goal #12 locally after merged bootstrap #17 and G03 #21; implement synthetic writing/templates, explicit translation states and shared release-route metadata/RSS/sitemap with reserved preview.invalid fixture origin and noindex. Validate, review and open one signed PR. | Owner's explicit local instruction, 2026-12-05. [Writing/locales evidence](../../docs/writing-locales.md) records editing and remaining gates. Human merge; no auto-merge, deployment, G05–G08 start, factual publication approval, production configuration or empirical closeout. |

D-001–D-029 and existing requirement/source IDs remain intact. Missing real
articles, approved translations/CV variants, editorial capacity, manual access
checks and production metadata remain content-dependent release gates.

## G05 local execution

| ID | Decision | Evidence / boundary |
|---|---|---|
| D-031 | Execute Agent Goal #13 locally after merged bootstrap #17 and G04 #22 with passing PR/main CI. Add release-only EN/PL local search, portfolio filters and offline reviewed GitHub snapshot preparation. Keep the public repo allowlist/cache empty until item-level clearance; no live network adapter, token, schedule or cloud job. Validate, review and open one signed PR. | Owner's explicit local instruction, 2026-12-05; [search/snapshots evidence](../../docs/search-snapshots.md). Human merge only; no auto-merge, deployment, G06–G08 start, factual publication approval or empirical closeout. |


## G06 local execution

| ID | Decision | Authority and boundary |
|---|---|---|
| D-032 | Execute Agent Goal #14 locally after bootstrap #17 and G05 #23 merged with passing PR/main CI. Add six bounded EN/PL educational playground examples, complete static explanations and on-request local controls, deterministic tests and separate optional asset measurements. | Owner’s explicit local instruction, 2026-12-05; [playground evidence](../../docs/playground.md). Validate, review and open one signed PR; human merge only. No auto-merge, deployment, live execution/network, G07–G08 start, factual publication approval or empirical closeout. |


## G07 local execution

| ID | Decision | Authority and boundary |
|---|---|---|
| D-033 | Execute Agent Goal #15 locally after merged bootstrap #17, G03 #21, G05 #23 and G06 #24 on main `75557e9` with passing post-merge CI. Implement a deterministic EN/PL FAQ navigator over approved public synthetic excerpts with explicit source/limitation, ambiguity, unknown, unavailable and static fallback states. | Owner’s explicit local instruction, 2026-12-05; [navigator evidence](../../docs/evidence-navigator.md). Validate, review and open one signed PR for human merge. No auto-merge, deployment, G08 start, factual publication approval, LLM/provider/tool dependency or empirical closeout. REQ-015 stays separately gated. |


## G08 local integration

| ID | Decision | Authority and boundary |
|---|---|---|
| D-034 | Execute Agent Goal #16 locally after bootstrap #17 and G01–G07 #19–25 merged into main `8be99d8` with passing PR/main CI. Integrate and validate, independently review, and open one signed PR. Localize search types with stable filter values; apply saved theme using one source-verified local synchronous head asset, without inline code; retain aligned Playwright 1.64.1 pins after stable-bundle reassessment. | Owner’s explicit local instruction, 2026-12-05; [integration and stage 14 handoff](../../docs/integration-readiness.md). Human merge only. No auto-merge, deployment, outreach/collection, publication clearance, empirical closeout or operational/provider decisions. All prior IDs and gates persist. |


## G09 local professional-content support

| ID | Decision | Authority and boundary |
|---|---|---|
| D-035 | Execute Goal #27 locally after #16 / PR #26 merged with passing checks. Reconcile G09–G14 as the planned factual-content sequence, extend the chronology/case schema and publication validation, retain month precision and ongoing work, and align case routes with blueprint `/experience/[slug]/`. | Owner's explicit local instruction, 2026-12-05. The supplied local review input explicitly disclaims publication approval; no individual clearance was established, so no candidate chronology or case copy is committed or released. [Professional-content evidence](../../docs/professional-content.md) records capabilities and gates. Validate, independently review, signed PR, human merge only. No later-goal execution, automatic delegation, auto-merge, participant collection or deployment. |

D-001–D-034 and all REQ/VAL/HYP/source/claim IDs retain their historical scope.
D-029's synthetic-only restriction is extended only for individually cleared
factual chronology/cases; the checked-in corpus still contains synthetic fixtures
only. Preparation delegation never authorizes publication.


## G09 item-level publication follow-up

| ID | Decision | Authority and boundary |
|---|---|---|
| D-036 | Resume Goal #27 in existing PR #33 and publish the individually authorized EN/PL EXP-01–12 and CASE-05 slices after accuracy, confidentiality and rights checks. Reverify the three public PRs, validate, independently review and push a signed forward commit. | Owner's explicit local publication/start instruction, 2026-12-05, superseding D-035's initial omission disposition for these items only. [Review disposition and source evidence](../../docs/professional-content.md#publication-disposition) records owner-reported chronology, bounded public patch evidence and unknown contribution splits. No raw input/CV/private locators, CASE-01–04, unsupported claims, merge or deployment. |

D-001–D-035 and all existing IDs retain their historical scope. Separate factual
input and synthetic fixture files pass through one core validation/release
registry. No blanket publication approval, later-goal start or operational gate
is inferred from this item-level follow-up.


## G10 local project portfolio publication

| ID | Decision | Authority and boundary |
|---|---|---|
| D-037 | Execute Goal #28 locally after G08 #26 and G09 #33 merged into main `daa61ee` with passing prerequisite PR checks. Publish individually authorized PROJ-01–06, OSS-01–02 and eight reviewed public snapshots; use unknown project periods and explicit PR artifact months, truthful project maturity and exact source URLs. | Owner's explicit publication/start instruction, 2026-12-05, subject to accuracy/confidentiality/rights/translation checks. [Portfolio evidence](../../docs/project-portfolio.md) records item dispositions, immutable public sources, contribution limits and actual anonymous capture provenance. No raw input, optional numerical benchmark card, package version, Durly snapshot, awards, other commercial material, later-goal execution, automatic delegation, auto-merge or deployment. Signed PR; independent review and human merge. |

D-001–D-036 and all existing requirement/source/claim IDs retain their historical
scope. D-029/D-035 factual support is extended only for these individually
cleared project/contribution records; it grants no blanket publication waiver.


## G11 local personal identity publication

| ID | Decision | Authority and boundary |
|---|---|---|
| D-038 | Execute/resume Goal #29 locally after G08 #26 and G10 #34 merged into main `03893c9` with passing PR/main checks. Publish individually authorized ID-01–06 in EN/PL, using a narrow identity/source registry, factual home/About, explicit featured order and text-only layout. | Owner's explicit publication/start and resume instructions, 2026-12-05. [Identity evidence](../../docs/personal-identity.md) records bounded source/translation/confidentiality/rights review. Biography, principles and education remain owner-reported; organizer evidence confirms only named coach listings. No raw input, photos, private interests/contact values, unverified credentials/awards, later-goal execution, automatic delegation, auto-merge or deployment. Signed independently reviewed PR; human merge. |

D-001–D-037 and all historical REQ/VAL/PE/SRC/HYP IDs retain their scope.
Item-specific authorization does not supply independent credential/employment,
personality, teaching-outcome, audience or full release verification.


## G12 local CV and direct contact publication

| ID | Decision | Authority and boundary |
|---|---|---|
| D-039 | Execute Goal #30 locally after G08 #26 and G11 #35 merged into main `140d59d` with passing prerequisite/main checks. Publish only individually authorized CV-01–05 and CONTACT-01–03 in EN/PL after bounded accuracy/confidentiality/rights/translation checks. One released-record projection and semantic renderer serve HTML and locally generated, audited PDF; exact hash/text/source validation binds committed artifacts to the current projection in offline CI. | Owner's explicit publication and local start instruction, 2026-12-05. [CV/contact evidence](../../docs/public-cv-contact.md) records dispositions, source/format limits, tool/font licensing and actual checks. No raw input, other private fields, forms, tracking, new runtime dependencies, production origin, indexing, later-goal execution, automatic delegation, auto-merge or deployment. Signed independently reviewed PR; human merge. |

D-001–D-038 and historical acceptance/source/claim IDs retain their scope. The
cleared version resolves the missing-source/asset part of REQ-007; manual,
empirical, P2, DG-02 and D-022 gates remain separate.


## G13 local editorial publication

| ID | Decision | Authority and boundary |
|---|---|---|
| D-040 | Execute Goal #31 locally after G08 #26 and G12 #36 merged into main `c28946d` with passing prerequisite and post-merge checks. Publish individually authorized ART-01–03 as three EN/PL pairs with exact source relationships, original AI-assisted provenance, owner-adopted byline and actual editorial dates. Website publication dates remain unset until authorized launch; factual writing output excludes synthetic regression fixtures. | Owner's explicit publication/local-start instruction, 2026-12-05, subject to accuracy/confidentiality/rights checks. [Editorial evidence](../../docs/editorial-content.md) records bounded source/translation review, dates, editing/withdrawal and validation. No raw input, private workflow details, external test rerun, later-goal execution, automatic delegation, auto-merge, indexing or deployment. Signed independently reviewed PR; human merge. |

D-001–D-039 and all historical REQ/VAL/PE/SRC/HYP IDs retain their scope.


## G14 local factual integration

| ID | Decision | Authority and boundary |
|---|---|---|
| D-041 | Execute Goal #32 locally against main `0d66dcc` after G08 #26 and G13 #37 merged with passing applicable checks, including actual post-merge predecessor CI. Integrate the cleared corpus, isolate career/component fixtures from public output, rebuild deterministic factual FAQ, and refine readability while preserving approved meaning. Correct CV-02's PostgreSQL classification as commercial owner-reported experience and regenerate the equivalent CV pair. | Owner's explicit local start, editorial-refinement and PostgreSQL correction authority, 2026-12-05, subject to accuracy, confidentiality and rights checks. [Factual integration report](../../docs/factual-integration.md) records the disposition, executed evidence and remaining stage 14 gates. No new employer-specific technology, metric, publication source, private input, collection, P2 service, production config or deployment. Signed independently reviewed PR and remote CI; human review/merge only. |

D-001–D-040 and prior REQ/VAL/HYP/PE/SRC/claim IDs retain their historical
meaning. D-022 operational decisions remain deferred; factual technical
integration does not constitute stage 14 empirical or accessibility acceptance.


## V01 factual preview audit

| ID | Decision | Authority and boundary |
|---|---|---|
| D-042 | Execute Goal #39 locally after G14 #38 merged as `677a3be` and its actual post-merge CI passed. Inspect factual EN/PL desktop/mobile views in both themes and fix evidenced spacing, metadata/hierarchy and action-target defects while preserving cleared meaning. | Owner's explicit local Goal Executor start, 2026-12-05. [V01 audit](../../docs/factual-preview-audit.md) records rendered environments, reproducible findings, RV-01–10 desk inspection and remaining manual/empirical gates. Signed push, PR, minimal issue comments and remote CI authorized; independent review and human merge required. No participant evidence/collection, new factual claim, production config, auto-merge or deployment. |

D-001–D-041, canonical REQ/VAL/RV/HYP text and prior approvals retain their
historical meaning. D-022 and P2 remain deferred; stage 14 is not closed.


## V02 content, attribution and localization audit

| ID | Decision | Authority and boundary |
|---|---|---|
| D-043 | Execute Goal #40 locally after G14 #38 and predecessor #45 merged into main `88e965e` with actual passing post-merge CI. Audit the entire released factual corpus and EN/PL HTML/PDF parity; refine previously cleared wording and consolidate redundant cautions while retaining substantive evidence limits. | Owner's explicit local start and meaning-preserving editorial/localization authority, 2026-12-05. [V02 audit](../../docs/content-localization-audit.md) records item dispositions, source scope, format/withdrawal checks and maintenance triggers. CV version 2026-12-05.2 and exact PDFs remain unchanged. Signed independently reviewed PR and remote CI; human review/merge. No private input, new claim/asset, outreach/collection, P2 service, production config, auto-merge or deployment. |

D-001–D-042 and all canonical REQ/VAL/RV/HYP/PE/SRC/claim IDs retain their
historical meaning. Stage 14 manual/empirical gates, DG-02 and D-022 stay open.


## V03 accessibility validation and remediation

| ID | Decision | Authority and boundary |
|---|---|---|
| D-044 | Execute Goal #41 locally after G14 #38 and predecessor #46 merged into main `ae74f98` with actual passing post-merge CI. Assess factual EN/PL accessibility, correct reproduced enlarged-text summary overflow, preserve regressions and prepare reproducible manual checks. | Owner's explicit canonical local Goal Executor start, 2026-12-05. [V03 evidence](../../docs/accessibility-validation.md) records environments, findings and pending human checks including both PDFs. Signed push, PR, minimal issue comments and remote CI authorized; independent review and human merge required. No WCAG/PDF/UA certification, empirical acceptance, private input, new claims/assets, outreach/collection, auto-merge or deployment. |

D-001–D-043, canonical REQ/VAL/RV/HYP text and existing approvals retain their
historical meaning. Human-only listening, browser-UI zoom/native contrast and
physical-device checks remain pending until performed; DG-02 and D-022 stay open.


## V04 technical, privacy and performance verification

| ID | Decision | Authority and boundary |
|---|---|---|
| D-045 | Execute Goal #42 locally after G14 #38 and predecessor #47 merged into main `020dc73` with actual passing post-merge CI. Reverify factual behavior, safe output/privacy boundaries, offline determinism and payload/lab budgets; repair reproduced output-gate bypasses and ineffective optional-module recovery. | Owner's explicit canonical local Goal Executor start and verified technical/security/privacy/performance fix authority, 2026-12-06. [V04 evidence](../../docs/technical-verification.md) records actual environments, probes, dependency/runtime/output/PDF checks and lab methodology. Existing approved static/public-only design is enforced; no new auth, trust, contact, factual-content or production boundary. Signed independently reviewed PR and remote CI; human review/merge. No production security, field CWV, manual accessibility or empirical acceptance, private input, outreach/collection, auto-merge or deployment. |

D-001–D-044, canonical REQ/VAL/RV/HYP text and existing approvals retain their
historical meaning. V03 human checks, DG-02, P2 and D-022 stay open.


## V05 evaluator study preparation

| ID | Decision | Authority and boundary |
|---|---|---|
| D-046 | Execute Goal #43 locally after G14 #38 and predecessor #48 merged into main `cc630fe` with actual passing post-merge CI. Prepare a neutral evaluator protocol against the factual preview, preserving RV/HYP history, with disconfirmation criteria, blank private-use schemas and a proposed DG-02 owner checklist. | Owner's explicit canonical local Goal Executor start, 2026-12-06. [V05 protocol](../../docs/evaluator-study-protocol.md) is preparation only: timing, consent/notice, accommodations, storage/access, backups, retention/deletion, capacity and withdrawal remain proposed and unverified. Signed independently reviewed PR and remote CI; human review/merge. No recruitment, contact, participant collection/records, private setup changes, auto-merge or deployment. |

D-001–D-045, canonical acceptance text and all REQ/VAL/RV/HYP/source IDs retain
historical meaning. DG-02 remains BLOCKED until owner approves the protocol and
verifies private setup; separate explicit authority is required for recruitment
and collection, including pilot. All HYP remain untested; stage 14 is not closed.


## V06 stage 14 acceptance evidence and launch-readiness handoff

| ID | Decision | Authority and boundary |
|---|---|---|
| D-047 | Execute Goal #44 locally after G14 #38 and V05 #49 merged into main `22a0654` with actual passing post-merge CI. Consolidate each REQ/VAL/RV/HYP's actual evidence and remaining limits, gate owners/triggers/decisions and the stage 15 discussion under D-022. | Owner's explicit canonical local Goal Executor start, 2026-12-06. [V06 acceptance record](../../docs/stage14-acceptance.md) is a human decision input, not stage 14 acceptance or release authority. Signed independently reviewed PR and remote CI; human review/merge. No native human accessibility/evaluator result is invented; no field metrics, private input, collection, outreach, provider/domain configuration, purchases, indexing, deployment or auto-merge. |

D-001–D-046, canonical acceptance text and all historical IDs/clearances retain
their meaning. Stage 14 acceptance is pending, all HYP untested, DG-02 blocked,
field CWV unknown and REQ-015/016 deferred P2. Stage 15 requires a separate
explicit owner release instruction after D-022 operational decisions and the
recorded acceptance gates; this execution and its PR merge grant none.


## Recruiter-first visual redesign

| ID | Decision | Authority and boundary |
|---|---|---|
| D-048 | Execute local Goal #51: premium minimalist EN/PL portfolio presentation, recruiter-first hero and selected work, five primary navigation links and secondary footer tools, refined light/dark typography and editorial layouts. | Owner's explicit local redesign brief, 2026-12-06. Preserve cleared facts, evidence semantics, accessibility/privacy, static/no-JS access and preview safeguards. Validate and independently review one signed PR through CI; human review/merge. No deployment, release, new claims/assets/dependencies, participant work or empirical success claim. [Design record](../../docs/recruiter-redesign.md). |


## R01 readability-first design specification

| ID | Decision | Authority and boundary |
|---|---|---|
| D-049 | Execute local Goal #53 after #51 / PR #52 merged into main `5c853e3` with passing actual post-merge CI. Record the owner's delegated single Product Portfolio / Signature 2D direction, applying the latest readability-first refinement, with concrete annotated desktop/mobile mockups. | Explicit local owner start, 2026-12-06. [R01 specification](../../docs/readability-first-design.md) records layout, typography, palette, states, asset fallbacks and EN/PL references. Signed independently reviewed PR and remote CI authorized; human review/merge. No production redesign, fabricated evidence, new factual claim, later-goal execution, acceptance of R05, release, deployment or auto-merge. Existing factual, CV/contact, privacy/noindex, native/manual/empirical and stage 14 gates remain binding. |

## R02 authentic project visual materials

| ID | Decision | Authority / evidence and bounds |
|---|---|---|
| D-050 | Execute local Goal #54 after R01 #53 / PR #58 merged into main `7c21a15` with passing actual post-merge CI. Prepare authentic local synthetic PulseLens / Feedback Inbox captures and original readable EN/PL 2D assets, with exact inventory, rights/provenance, passive-markup and payload checks. | Explicit owner start and signed push/PR/comments/remote-CI authority, 2026-12-06. [R02 evidence](../../docs/project-visual-assets.md) records pinned sources, isolated demos, actual capture environment, responsive crops, full-size views and retained limits. Assets remain outside production output pending later integration; final subjective acceptance remains R05. Human review/merge, no auto-merge, deployment, later-goal execution, private asset clearance or new factual claims. Existing corpus, CV/contact, preview/noindex and manual/empirical/operational gates remain binding. |

## R03 homepage implementation

| ID | Decision | Authority / evidence and bounds |
|---|---|---|
| D-051 | Execute local Goal #55 after R02 #54 / PR #59 merged into main `891c0bf` with passing post-merge CI. Implement merged R01 composition and reviewed R02 assets, including the chart crop and original Feedback Inbox delivery graphic corrections in the issue. | Explicit local owner start, 2026-12-07; signed push, PR, trace comments and remote CI authorized. [R03 implementation](../../docs/homepage-design.md) records exact production assets, source/rights scope and rendered evidence. Human review/merge and R05 subjective visual acceptance remain required. No auto-merge, deployment, later-goal execution, new dependency or factual claim. Existing CV/contact, source/claim, preview/noindex and native/manual/empirical/operational gates remain binding; unrelated `mise.toml` untouched. |

## R04 supporting-page implementation

| ID | Decision | Authority / evidence and bounds |
|---|---|---|
| D-052 | Execute local Goal #56 after R03 #55 / PR #60 merged into main `c0eb26e` with passing actual post-merge CI. Apply merged R01–R03 to the supporting portfolio using exact reviewed assets, distinct project narratives, complete vertical chronology and readable secondary pages. | Explicit local owner start, 2026-12-07; signed push, PR, issue traces, independent review and remote CI authorized. [R04 evidence](../../docs/supporting-page-design.md) records layouts and the exact extended asset/route boundary. Existing factual corpus, source IDs, contact/CV/PDF, preview/noindex and native/manual/empirical gates persist. Human review/merge and R05 owner visual acceptance remain required. No auto-merge, deployment, production configuration, new dependency or later-goal execution. Unrelated `mise.toml` untouched. |

## R05 rendered visual review

| ID | Decision | Authority / evidence and bounds |
|---|---|---|
| D-053 | Execute local Goal #57 after R04 #56 / PR #61 merged into main `12558ba` with passing actual post-merge CI. Apply latest issue refinements and provide comparable actual before/after EN/PL light/dark captures, bounded visual observations and full regression evidence. | Explicit local owner start, 2026-12-07; signed push, PR, issue comments, independent review and remote CI authorized. [R05 evidence](../../docs/rendered-visual-acceptance.md) records dispositions and [actual screenshots](../../docs/design/r05/README.md). Subjective owner acceptance remains OPEN; native/manual accessibility, empirical, stage 14 and operational gates persist. Preserve cleared factual/source/claim, CV/contact/PDF, exact assets, preview/noindex and privacy boundaries. Human merge only; no auto-merge, deployment, indexing or production configuration. Unrelated `mise.toml` untouched. |

## UI-01 / UI-02 unified header and compact settings

| ID | Decision | Authority / evidence and bounds |
|---|---|---|
| D-054 | Execute local Goal #63 after R05 PR #62 merged into main `c2fb5e0` with actual passing post-merge CI. Apply the issue's final compact settings styling and Experience / Projects / Profile / More header together; keep approved contact accessible from Profile. | Explicit local owner start, 2026-12-07; signed commit/push, PR, issue traces, independent/self-correcting review and CI authorized. [Implementation and actual renders](../../docs/header-settings.md) retain existing factual, asset, CV/contact/PDF, noindex/privacy, manual/empirical and operational limits. CV is excluded from header navigation only; site-wide CV removal is a separate unresolved scope decision. Human merge only, no deployment, release, dependency or unrelated redesign; `mise.toml` untouched. |
