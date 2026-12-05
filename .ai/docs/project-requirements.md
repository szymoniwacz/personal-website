# Project Requirements

Delegated planning baseline, 2026-12-04, D-018–D-026; no product requirement is
implemented or empirically validated. This is the canonical requirements and
validation register. [Blueprint](../../docs/planning/preimplementation-blueprint.md)
owns design detail and alternatives. Historical Q/FC/PE/EVD/REC/HYP records retain
their meaning; BP-R aliases map one-to-one below. P0/P1/P2 here are release
priorities, not research phases. All HYP-001–HYP-008 remain untested.

## Product, users and outcomes

An authentic professional website for Szymon Iwacz supporting meaningful employment
opportunities and long-term reputation. Delegated primary audiences: recruiters,
hiring managers and technical leaders (owner ratings 5/5); engineers 4/5;
clients/personal audience 3/5. These are owner priorities, not observed needs.
Recruiters find role/CV/contact; hiring managers inspect attributable cases;
technical reviewers follow code and decisions; engineers explore writing/demos;
personal visitors see only approved identity content. See blueprint section 7
for journeys and editorial positioning. Relevant contacts, interviews, CV downloads
and project visits are candidate post-launch indicators; no baseline, uplift or
analytics collection is assumed.

## First useful version and boundaries

P0 is the core release scope; P1 is the enhanced first release after core and
requires its own checks. P2 is separately gated. D-025 authorizes stage 13
bootstrap and issue preparation only; a separate local instruction is required to start a goal.
No runtime, scaffold, service, purchase, outreach or publication starts here.
Optional LLM, newsletter, appointment scheduling and live execution remain gated;
contact form, accounts, production database and server are outside the core.

## Requirements and acceptance

Selected under delegated authority, with provisional engineering targets.
Acceptance text is a future build/test target, never a result. Publication gates
apply to every priority, public Git and generated artifacts. FC references retain
the original questionnaire trace in the [backlog](../../docs/research/feature-backlog.md).

| Canonical / source alias | Candidate trace | Priority | Requirement and acceptance | Validation |
|---|---|---|---|---|
| REQ-001 / BP-R01 | FC-04 | P0 | Home shows role, summary, evidence links, CV/contact and selected work; all reachable without JS. | VAL-007 |
| REQ-002 / BP-R02 | FC-01 | P0 | Chronological roles with dates, case-study pages linking PE/source IDs; no unsupported outcome or missing rights published. | VAL-008 |
| REQ-003 / BP-R03 | FC-01 | P0 | Projects index and detail pages with maturity, role, stack, limitations, source links; empty/unavailable states. | VAL-008 |
| REQ-004 / BP-R04 | FC-01 | P0 | Open-source evidence links distinguish fork/upstream and individual attribution. | VAL-008 |
| REQ-005 / BP-R05 | FC-02/FC-10 | P0 | Writing index, article pages, topics, publish/update dates, RSS per language; no fake articles. | VAL-009 |
| REQ-006 / BP-R06 | FC-03 | P0 | About page with approved bio and optional images; no unapproved personal facts, image EXIF/location removed. | VAL-008 |
| REQ-007 / BP-R07 | FC-05 | P0 | Current owner-reviewed PDF CV, accessible HTML equivalent, version/date visible; no raw private CV committed automatically. | VAL-008 |
| REQ-008 / BP-R08 | FC-07 | P0 | EN root, PL /pl/; translated core routes, explicit English-only article links, no misleading language fallback, lang and alternate metadata. | VAL-009 |
| REQ-009 / BP-R09 | FC-08 | P0 | Direct approved email/LinkedIn/GitHub links; no form, account or scheduling dependency. | VAL-007 |
| REQ-010 / BP-R10 | FC-12 | P0 | Light/dark/system preference, keyboard operable, persist only theme preference; core content without JS. | VAL-010 |
| REQ-011 / BP-R11 | FC-11 | P1 | Local search and filters across published content; query/reset/no-result controls and accessible results; static index fallback. | VAL-011 |
| REQ-012 / BP-R12 | FC-06 | P1 | Curated public GitHub snapshots updated by reviewed PR, pinned allowlist, no token in browser, cache/last-updated/stale fallback. | VAL-011 |
| REQ-013 / BP-R13 | FC-15 | P1 | Playground: terminal explorer, prepared Ruby examples, synthetic analytics and integration retry demo, plus bounded prepared Rails query/eager-loading and migration-sequencing examples (D-024, RV-04). No arbitrary code execution/network tool calls or real database/migration execution; no safety/skill guarantee. Pure logic or prepared content with test cases, equivalent text/links, keyboard/reset where interactive and explicit synthetic labels. Larger labs remain optional later. | VAL-011 |
| REQ-014 / BP-R14 | FC-09 | P1 | Evidence navigator with deterministic local search/FAQ, no misleading AI label or fabricated answers; source links and unknown response. | VAL-011 |
| REQ-015 / BP-R15 | FC-09 | P2 | Actual LLM assistant only after provider, budget, threat model, factuality, abuse and privacy gates; optional public corpus only; no tools or secrets. | VAL-013 |
| REQ-016 / BP-R16 | FC-10/FC-08 | P2 | Newsletter and appointment scheduling deferred; separate consent/operations requirements. | VAL-013 |
| REQ-017 / BP-R17 | FC-13/FC-14 | P0 | Metadata, canonical/hreflang generated from release config; sitemap/RSS excludes drafts, local preview not indexable; domain and production config later. | VAL-009 |
| REQ-018 / BP-R18 | FC-13 | P0 | Content schema, evidence and publication gate, builds fail on invalid routes/translation links/unapproved publish status; public repo itself must never contain confidential assets. | VAL-008 |
| REQ-019 / BP-R19 | FC-13 | P0 | WCAG 2.2 AA target; manual keyboard, visible focus, screen reader, 200% zoom, 320 CSS px reflow, reduced motion; automated axe checks supplement manual review. | VAL-010 |
| REQ-020 / BP-R20 | FC-13 | P0 | Field CWV target LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 by device; lab prelaunch proxies only. Provisional budgets core initial compressed JS <=50 KiB, CSS <=40 KiB, total initial transfer <=500 KiB on home (exclude optional demos loaded on request). | VAL-012 |
| REQ-021 / BP-R21 | FC-13 | P0 | Offline deterministic local build with locked dependencies after installation; no mandatory remote API; portable static output; error/404 page. | VAL-011 |
| REQ-022 / BP-R22 | FC-13 | P0 | No tracking cookies, secrets, private API calls or external fonts by default; dependency audit, safe rendering, allowlisted links, no unsafe raw HTML. | VAL-013 |
| REQ-023 / BP-R23 | FC-13 | P0 | CI typecheck, lint, unit, build, content and link checks, e2e; preserve workflow adapter and reviewed PR rules. | VAL-011 |
| REQ-024 / BP-R24 | FC-13 | P0 | Documentation for editing, translations, approvals, local preview, test execution, backup/rollback of content commits; no provider setup. | VAL-011 |

## Validation register

VAL-001–VAL-006 in earlier research remain unchanged; their proposed work is not
completed or replaced here. New IDs allocate future checks, not observations.
Record commit, date, data/sample, tool versions, actual result and limitations
when each check is executed. All rows below are **not run** on a product.
SRC-103 adds specified-pair
contrast recalculation and analyst desk coverage only; neither completes a VAL
product gate. The [addendum scenarios](../../docs/planning/research-validation-addendum.md#3-recruitment-derived-requirements-and-desk-walkthrough)
RV-01–RV-10 are generalized secondary task evidence, not direct website behavior
or newly inspected private material. Existing comparison/disconfirmation methods
for HYP-001–008 remain required, with no hypothesis marked tested.

| ID | Future method and acceptance | Gate / scope |
|---|---|---|
| VAL-007 | Stage 14: 2–3 relevant evaluators, including pilot, find role/CV/contact and contribution evidence; distinguish synthetic results. Use RV-01–RV-10 to inform neutral tasks, including database reasoning, technology-scope and synthetic-result interpretation. Record completion, misunderstanding and friction. Any failure revises design; small sample gives no statistical proof. | DG-01/02/08; separately authorized collection only after consent, private storage, access, retention/deletion and capacity readiness. If unavailable, retain unresolved efficacy; no validated-success claim. REQ-001/009 plus all affected journeys. |
| VAL-008 | Review each PE-linked fact, dates, individual/team/AI contribution, maturity, exact wording, confidentiality and rights; check assets, EXIF removal and reviewed CV equivalence. Future schema/output checks reject unapproved publication, confidential assets and private metadata. RV-01–08/10 supply claim-attribution review scenarios; use public evidence and approved sources, never raw recruitment feedback. PE-027/034 updates do not clear publication or other credentials. | DG-03, D-017; source classes are not permissions. Applies to every public item, including Git; no private drafts committed. REQ-002–007/018. |
| VAL-009 | Future route/anchor/translation/feed/metadata checks: EN root, PL prefix, accurate lang/alternate URLs, no draft indexing or false fallback. | REQ-005/008/017; production canonical domain config deferred to stage 15. |
| VAL-010 | Automated axe plus manual keyboard, visible focus, screen reader, 200% zoom, 320 CSS px reflow, contrast and reduced motion; theme and mobile component states. Add G02 automated token checks against the [calculated pairs](../../docs/planning/research-validation-addendum.md#2-calculated-design-token-validation); test actual hover/focus/active/selected/disabled/error, text overlays, adjacent colors and forced colors separately. | REQ-010/019, WCAG 2.2 AA target; tools alone are insufficient. Stage 13 checks and stage 14 evaluation remain unperformed. |
| VAL-011 | After stage 13 authority: locked offline build after installation, content/route/link checks, pure logic tests, cross-browser Chromium/Firefox/WebKit e2e; no-JS core, search/FAQ unknowns, snapshot staleness, deterministic demo/reset/text fallback. Exercise RV-01–RV-10 as future route/content fixtures and e2e scenarios, with truthful evidence/synthetic labels; RV-04 includes both new prepared database examples. G01 must first select supported versions, lock dependencies and record actual build/typecheck/test commands and results before subsequent product tasks; use synthetic fixtures only. The supplied isolated npm EAI_AGAIN probe was not a repository test or compatibility result. Review editing/rollback docs. | REQ-011–014/021/023/024; Node/package/browser versions pinned then, no mandatory remote calls, no deployment job. |
| VAL-012 | Reproducible prelaunch lab profile records device/network/tool versions and compressed JS/CSS/home transfer budgets. Post-launch field p75 LCP/INP/CLS by device only if sufficient data. | REQ-020; budgets provisional, lab is not field evidence; low traffic or absent measurements remain unknown. |
| VAL-013 | Dependency/secret/output review, safe rendering, allowlisted links, no tracking/private calls by default. LLM extension requires provider/budget/threat/factuality/abuse/privacy review; newsletter/scheduling requires separate consent and operations review. | REQ-015/016/022; workflow leak check is not a full secret scan. Services remain disabled/deferred. |

## Data, configuration and architecture

Inputs: public-approved Markdown and structured JSON/YAML, reviewed assets/CV,
PE/source references, explicit public GitHub allowlist snapshots and synthetic
fixtures. Owner controls source and content; private originals stay outside public
Git. Outputs: portable static HTML/assets, locale feeds, metadata and approved
local search index. Normal builds do not need a remote API. No visitor input is
sent to a third party in the baseline. Theme preference is the only persisted
browser preference. Draft status never makes confidential Git content safe.

[ADR-001](../architecture/adr-001-static-website.md) records Astro static output,
strict TypeScript, semantic HTML/custom CSS and small native enhancements.
Blueprint section 12 owns layout/schema/tooling intent. Versions and exact
commands are deliberately unselected until authorized bootstrap; no commands
are invented here. Release domain/configuration, provider and deployment are
stage 15 work after building. Existing adapter CI and Git rules remain intact.

## Assumptions and risks

| Assumption / risk | Consequence / return trigger |
|---|---|
| Delegated priorities and editorial direction serve evaluator tasks | Untested; VAL-007 and DG-01/08 may revise scope or copy. No hiring benefit promised. |
| Content and translation capacity is sufficient | Unknown; at content preparation review omit unsupported/empty material and revisit cadence. Monthly review is proposed, not agreed capacity. |
| Claims/assets can clear publication gates | Pending; VAL-008 before any public distribution, including Git. D-017 is category preparation only. |
| Static architecture meets expected load and budgets | No load/compatibility measurements; VAL-011/012 after separate stage 13 authority. |
| Literature/benchmark transfer is adequate for reversible design | DG-05/06 persist, source-specific reading/audit gaps remain; targeted investigation before asserting dependent findings or release readiness. |
| Operating cost, legal applicability and domain control | Unknown and deferred; owner revisits before stage 15. No purchase, free-tier or compliance guarantee. |

## Project decision status

`decided` here means a reversible delegated baseline, not empirical validation,
publication approval, delivered behavior or permission to implement. Deferred
items do not block this documentation task; they may gate later product/release
work at the stated trigger. D-001–D-024 remain historical decisions unchanged. D-025/D-026 authorize
local bootstrap/backlog preparation and the greenfield command deferral only.

| Area | Status | Value / notes | Link / location / return trigger |
|---|---|---|---|
| Product purpose | decided | Employment opportunities and long-term authentic reputation | Product Context; D-001/018; blueprint §7 |
| Users | decided | Recruiters/hiring managers/technical leaders first; owner priorities, needs unvalidated | Blueprint §6–7; DG-01; VAL-007 |
| Outcomes | decided | Role, evidence, CV and contact accessible; no uplift promised | REQ-001–009; blueprint §7 |
| Success criteria | decided | REQ acceptance and VAL methods; budgets provisional | REQ-001–024; VAL-007–013 |
| First useful version | decided | P0 core, P1 enhanced release, P2 gated | Requirements table; D-020 |
| Non-goals | decided | No implementation now; no core server/accounts/form or private publication; no cloud execution or Project Execution issue | Boundaries above; D-021/025 |
| Interfaces | decided | Static bilingual website, direct links, PDF/HTML CV, optional local UI | REQ-001–014; blueprint §10–11 |
| Inputs and outputs | decided | Approved content/assets and synthetic fixtures → static output/index/feeds | Data section; blueprint §12 |
| Architecture shape | decided | Astro static, strict TS, custom CSS, native enhancements | ADR-001; D-021 |
| Boundaries | decided | Public approved corpus; offline deterministic build; no private runtime | REQ-018/021/022; blueprint §12 |
| Storage and data ownership | decided | Owner-controlled Git public corpus, private originals external, theme preference only | Data section; REQ-018/022 |
| Retention and migrations | deferred | No core database; participant retention not approved | DG-02; owner before collection; no collection in this task |
| Integrations and failure handling | decided | Approved direct links, curated snapshots with stale fallback, local search | REQ-009/011/012; LLM gated REQ-015 |
| Authentication and authorization | not-applicable | No visitor accounts or private API in core | REQ-009/022; blueprint §12 |
| Secrets, privacy, and sensitive data | decided | No secrets/private corpus/tracking; item-level rights and approval | REQ-018/022; VAL-008/013 |
| Language, framework, and dependencies | decided | Astro + strict TS + native DOM + custom CSS; project profile selected; npm lockfile when scaffold exists | ADR-001; active profile below; G01 verifies/pins versions under greenfield exception |
| Environments and deployment | decided | Local development/build/test only; production/domain/provider/deploy explicitly deferred under D-022 | D-025/026; G01 establishes local commands; owner returns to release operations after build, before stage 15 |
| Configuration | decided | Local build config; public release domain set later, no browser token | REQ-017/021/022; stage 15 production config |
| Logging, monitoring, and errors | deferred | Static 404 and UI stale/error states selected; production analytics/monitoring unknown | REQ-003/012/021; owner before stage 15 privacy/operations review |
| Tests, lint, typecheck, performance | decided | Existing adapter checks and planned product VAL gates; no website commands yet | REQ-019–024; G01 owns real commands/version compatibility and scaffold, G02–08 extend checks |
| Scale, reliability, and cost | deferred | Static resilience and provisional budgets selected, actual load/cost unknown | REQ-020/021; D-022; owner before stage 15 |
| Supported platforms and compatibility | deferred | Chromium/Firefox/WebKit/mobile intent; no scaffold to verify exact runtime/browser versions yet | G01 verifies local macOS and product CI Linux compatibility and records support; no block to bootstrap; VAL-011 |
| Accessibility and localization | decided | WCAG 2.2 AA target, EN root/PL core parity | REQ-008/019; VAL-009/010 |
| Compliance, backup, and recovery | decided | Local source in Git; signed forward correction/revert via reviewed PR, no database/migration or confidential data in core | REQ-024; G01 records actual recovery/edit commands; legal/production backup/restore review returns with owner before collection/services/launch; D-022 |
| Branching, CI, release, and rollback | decided | Signed feature branches, human review/merge, append-only published history, adapter CI retained; G01 owns product checks, no deploy job | D-025/026; policy is not proof of enforced branch protection (API reports main unprotected); production rollback at stage 15 |
| License, ownership, and documentation expectations | decided | Retain MIT License, Copyright 2026 Szymon Iwacz, owner-maintained repository/docs; private and third-party rights separate | D-026; LICENSE/README; item-level asset/claim permission before public Git or product publication under D-017/REQ-018 |

## Active stack profile

[Personal Website TypeScript/Astro](../stack-profiles/personal-website.md) is the
active project-owned profile. Reusable unselected profiles stay local and unchanged.
The real setup/install, dev, build, unit/e2e, lint and typecheck commands and pinned
versions are explicitly deferred to **G01**, the first scaffold-producing goal.
No packaging or placeholder command is created to satisfy readiness. G01 must
run and record real commands and applicable product CI before handoff/subsequent
product work, as allowed by the canonical greenfield bootstrap rule.

## Project readiness

Local readiness-safe customization/checks are complete for a G01 fixture-only
scaffold goal; this is not product validation or permission to start implementation
now. The [bootstrap record](../../docs/planning/stage13-bootstrap.md) supplies
check evidence, source baseline, goal links and remaining gates. Canonical bootstrap
completion still requires human review of the bootstrap PR; G01 also waits for its
merge and a separate explicit local start instruction. No missing product command
is silently passed or fabricated.

| Check | Result | Notes |
|---|---|---|
| Definition coverage complete | pass | All 26 contract areas classified; actual unknowns/deferrals have owners/triggers |
| No `blocking-question` remains | pass for local foundation | Release evidence/operations are not local fixture-build blockers; no claims/participants collected |
| All `deferred` items have reason and return trigger | pass | Return to owner before collection/release, or G01 for unselected versions; none blocks bootstrap |
| Template customization complete | pass locally | README/AGENTS/vision/glossary/profile customized; no app scaffold created |
| Stack profile selected or marked N/A | pass | Active personal-website profile; Astro/TS decision retained |
| Real project commands recorded | pass via greenfield exception | Adapter commands real; absent website setup/dev/build/test/lint/typecheck explicitly deferred to G01 |
| Root README describes the product | pass | Audience, status, limitations, context, setup and license |
| `AGENTS.md` describes repository role | pass | Product role plus canonical workflow entry; local-only boundary |
| Bootstrap markers removed | pass in project-owned files | No bootstrap markers in customized/tracked product context; private templates/fixtures retained |
| License and ownership decided | pass | Existing MIT / Copyright 2026 Szymon Iwacz retained; asset/claim rights separate |
| CI, branch rules, and approvals decided | pass as policy | Existing adapter CI; signed reviewed branches/human merge. Main protection API reports unprotected; no settings changed |
| Project ready for first product task | conditional for G01 only | Local checks pass with command deferral; human bootstrap review/merge and separate local start instruction remain; no implementation now |

## Readiness clarification from SRC-103

[Addendum](../../docs/planning/research-validation-addendum.md) records a supplied
Node v22.16.0/npm 10.9.2 registry probe failing with EAI_AGAIN and no listed cached
Astro package in a separate analysis environment. No installation/build or version
compatibility was established or rerun here. G01 resolves this technical unknown
with actual commands and results after bootstrap human review/merge, readiness
and a separate explicit local start instruction under D-025. Do not copy the isolated versions as selected project versions.
Unresolved release-only content, domain/operations and empirical questions do not
by themselves block a safe synthetic-fixture local foundation. This distinction
does not mark the project ready or waive actual G01 checks, claim publication
(including Git) or DG-02 collection gates. REQ-014 remains deterministic; no LLM.
