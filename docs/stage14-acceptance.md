# V06 stage 14 acceptance evidence and stage 15 handoff

Goal [#44](https://github.com/szymoniwacz/personal-website/issues/44), D-047,
2026-12-06. **Human acceptance remains pending; launch is not authorized.**
This record consolidates the factual local preview's actual evidence and open
gates. It does not declare stage 14 complete. No evaluator sessions or native
human accessibility checks were performed in V06; no field metrics exist.

## Baseline and evidence interpretation

Dependency preflight: **READY** on main
`22a0654ee74f00fc73f80696cf564c77de8e0a3b`. G14 [PR #38](https://github.com/szymoniwacz/personal-website/pull/38)
merged into main as `677a3be8ee14cc892ddde61a6c070d34a5a280f6`, with successful
[post-merge CI 47553948787](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787).
Predecessor #43 / V05 [PR #49](https://github.com/szymoniwacz/personal-website/pull/49)
merged into main as `22a0654`; its actual
[post-merge CI 47676546335](https://github.com/szymoniwacz/personal-website/actions/runs/47676546335)
passed both adapter-contract and product-foundation after the dependency wait.
Both changes are in the examined ancestry; factual registries, output-policy
repairs, accessibility regressions and the protocol are present. No competing
Goal #44 execution or eligible owner `Changes:` amendment was found.

The owner authorizes local consolidation, signed push, PR, minimal issue comments,
remote CI verification and independent review, with human review/merge. This
authority adds no study, release, domain/provider, collection or deployment work.

The [canonical requirements](../.ai/docs/project-requirements.md) retain their
original acceptance text. Earlier “not run”, missing-content and no-runtime
statements are dated planning/execution snapshots; the dispositions here and
linked reports add evidence without rewriting that history. A passing test,
merged PR, publication clearance and empirical acceptance are distinct facts.

| Evidence source | Actual work and limits |
|---|---|
| [G14 factual integration](factual-integration.md) / D-041 | Individually cleared factual release corpus, 70 localized pages plus shared 404, exact CV pair, source/search/FAQ/feed/metadata integration; fictional career/component routes excluded. Educational demos remain synthetic. No blanket rights or career-outcome verification. |
| [V01 rendered audit](factual-preview-audit.md) / D-042 | EN/PL desktop/mobile viewport and both-theme inspection, six presentation findings corrected, actual route desk journeys. Scripted journeys and expert preferences are not participant observations. Shared English 404, long mobile introduction and long indexes remain recorded limitations. |
| [V02 content audit](content-localization-audit.md) / D-043 | Complete cleared corpus/source/EN–PL review, HTML/PDF parity and withdrawal checks; CV 2026-12-05.2 unchanged. Employment/credentials remain owner-reported where specified; no new publication waiver or verified bilingual maintenance capacity. |
| [V03 accessibility report](accessibility-validation.md) / D-044 | Reproduced enlarged-list overflow on five factual routes and fixed wrapping; all-route enlarged-text/spacing, keyboard/media/axe and PDF structure/hash/text checks. No native screen-reader/PDF listening, browser-UI zoom/native contrast or physical-device result. |
| [V04 technical report](technical-verification.md) / D-045 | Output-policy bypass repairs including fail-closed tokenizer follow-up; working optional-module reload, deterministic offline builds, bounded dependency/output/runtime/privacy/PDF and payload/lab checks. Final follow-up has 332 unit tests; earlier 278/316 and browser counts describe their own revisions. No general sanitizer, complete security audit or production assurance. |
| [V05 evaluator protocol](evaluator-study-protocol.md) / D-046 | Neutral factual tasks, absent-case reconciliation, comparison/disconfirmation proposals and blank private-use schemas. Every DG-02 private-control decision is pending/unverified. No pilot, participant record, session, outreach or empirical result. |

V06 freshly ran the existing `npm run validate` on the examined baseline with
Node **22.23.5** / npm **10.9.9** on macOS: zero strict errors/warnings/hints,
lint, **332 unit tests**, content and **71-route** static build/output checks pass.
Output retains 42 factual core records, six articles, eight reviewed snapshots
and exact cleared CV/PDF bindings. Gzip checks reproduce all-emitted CSS **2,437 B**,
JS **11,441 B**, home plus all assets **16,500 B**, and home direct bodies
**5,618 B**. These exclude headers/cache/transport and are not field CWV.
Shell syntax, adapter contracts, workflow doctor and leak checks pass.
V06 does not rerun historical screenshots, offline-denial experiments, advisory
queries, PDF listening or local browser/lab sessions. Historical measurements
retain their original dates/environments; final current-head CI belongs in the PR.

## Requirement disposition

Every row is an evidence disposition, **not full acceptance**. Gate references
below name the remaining owner, trigger and decision. Technical evidence is
bounded to the examined preview and the checks cited above.

| ID | Actual evidence | Remaining limit / gate |
|---|---|---|
| REQ-001 | Factual home role/summary, selected work and static experience/CV/contact links; G14/V01 and no-JS checks. | Actual role/proof/action comprehension NOT RUN; A2. |
| REQ-002 | Cleared chronology and Spree case with dates, attribution and sources; G14/V02. | Private password-sharing and dedicated SQL cases absent; stronger employment/outcome claims unsupported; A3. Audience interpretation A2. |
| REQ-003 | Eight project/contribution records per locale, maturity/role/stack/limits/sources, filters and empty states; V02/V04. | Unknown project periods and withheld Durly snapshot stay explicit; upkeep A3 and audience A2. |
| REQ-004 | Spree/Maxio and WebMCP bounded PR evidence distinguishes fork/upstream and individual scope; V02. | No sole-authorship, whole-system or external-project test/outcome inference; A3. |
| REQ-005 | Three cleared EN/PL article pairs, topics, actual editorial dates, explicit provenance and locale RSS; V02. | Website publication dates remain unset until authorized launch; A6. Maintenance A3. |
| REQ-006 | Approved text-only About/bio/principles/education/community; V02. | No photograph published, so no image/EXIF result claimed. New assets/facts need clearance; A3. |
| REQ-007 | Owner-cleared CV 2026-12-05.2; equivalent HTML/two-page PDFs, version/date, hashes/text/tags/links and served-download parity; V02–V04. | Both complete PDFs require actual listening, reading-order and keyboard review; A1. Future edits A3. |
| REQ-008 | EN root/PL core, counterpart/lang/alternate checks, explicit optional-translation logic and actual article pairs; V02/V04. | Shared English 404 honestly labels absent translation; real language comprehension and sustainable parity remain open; A1/A2/A3. |
| REQ-009 | Exact cleared email/LinkedIn/GitHub destinations on CV/contact and static direct paths; V02/V04. | Real findability NOT RUN; A2. Mailbox/profile availability owner check A3; no message sent. |
| REQ-010 | Native light/dark/system control, initial theme restoration, keyboard/storage-denial and no-JS regressions. Only theme persists; V04. | Native human focus/contrast/reader checks pending; A1. |
| REQ-011 | Factual local search incl. safe CV/contact projections, filters, reset/no-results and static fallback; G14/V04. | Accessible announcements and evaluator findability pending; A1/A2. |
| REQ-012 | Eight reviewed identity-pinned snapshots, allowlist/provenance, stale/unavailable logic and reviewed offline refresh procedure. | No live refresh; Durly capture withheld; source staleness/withdrawal A3. |
| REQ-013 | Six labeled prepared educational demos incl. query/migration, optional local controls, reset/text paths and failure/reload regressions; V04. | No arbitrary code, live database or migration/safety guarantee. Real accessible use and comprehension pending; A1/A2. Larger labs deferred A8. |
| REQ-014 | Four factual FAQ excerpts per locale, localized sources, ambiguity/unknown/unavailable and static alternatives; G14/V04. | Deterministic excerpts, no LLM inference. Reader/comprehension gates A1/A2. |
| REQ-015 | **DEFERRED P2**; no actual LLM/provider service. | Separate scope, provider, budget, threat/factuality/abuse/privacy review; A8. |
| REQ-016 | **DEFERRED P2**; newsletter/scheduling absent. | Separate consent, capacity and operations authority; A8. |
| REQ-017 | One manifest drives canonical/alternate/sitemap/RSS; draft exclusions, reserved preview.invalid and noindex verified. | Production origin/indexing/date configuration is not done; A6. |
| REQ-018 | Registry/source/wording/rights clearance, schema/negative publication tests and actual output policy; V02/V04. | A guard is not a comprehensive confidentiality/rights audit; every changed item incl. public Git requires A3. |
| REQ-019 | WCAG 2.2 AA remains target; V03 overflow fix, all-route reflow/spacing, axe, keyboard/focus/media regressions. | **PARTIAL**: six human protocol rows NOT RUN; A1. No conformance/certification claim. |
| REQ-020 | V04 reproducible lab profiles and V06 fresh compressed-body budgets pass provisional bounds. | **Field p75 LCP/INP/CLS UNKNOWN** for every device class; FCP/load is not CWV. A5. |
| REQ-021 | Locked static output, 404, no mandatory runtime API, V04 network-denied deterministic builds and no-JS paths; fresh V06 build. | Offline experiments are historical; production portability/recovery not exercised; A6. |
| REQ-022 | Current approved static/public-only design, escaping/text nodes, exact allowlisted output, bounded advisory/credential/privacy probes and browser regressions; V04. | No comprehensive supply-chain/secret/security guarantee; production TLS/headers absent; A3/A6. |
| REQ-023 | Ordinary CI preserves adapter plus strict/lint/unit/build/content/link and three-engine browser checks; actual prerequisite CI green. | Each future PR requires its own CI/review. No cloud executor or deployment job. |
| REQ-024 | README/foundation and content/translation/CV/snapshot procedures cover preview, checks, approval, withdrawal and signed forward correction/revert. | Owner maintenance capacity A3; source Git recovery is not a production restore drill; A6. |

## Validation register reconciliation

Canonical methods remain in the [requirements register](../.ai/docs/project-requirements.md#validation-register).
Historical [VAL-001–006 proposals](research/literature-synthesis.md#proposed-validation-handoff)
retain their IDs and are not replaced by the later register.

| ID | Actual disposition | Remaining evidence / gate |
|---|---|---|
| VAL-001 | Comparative overview/depth evaluation **NOT RUN**; implemented links are preparation. | HYP-001, approved equivalent materials and actual consented tasks; A2/A4. |
| VAL-002 | Comparative contribution interpretation **NOT RUN**; V02 adds artifact attribution review only. | HYP-002 observed supported/unsupported inferences; A2/A4. |
| VAL-003 | Comparative identity evaluation **NOT RUN**; token math/rendered inspection only. | HYP-003 separates perceived traits from proof retrieval; A2/A4. |
| VAL-004 | **PARTIAL** via V03 technical checks. | Complete applicable criterion/manual/access matrix unresolved; A1. |
| VAL-005 | **PARTIAL** via V02 metadata/locale and V04 lab checks. | Production URLs/authorized field protocol/data absent; A5/A6. |
| VAL-006 | **PARTIAL**: item-level public clearance and V02 audit exist. | Full private owner walkthrough and demonstrated ongoing capacity not performed/established; A3. |
| VAL-007 | **NOT RUN with evaluators**; V01 desk journeys and V05 protocol only. | DG-01/02/08; separately authorized pilot-inclusive 2–3 sessions, record friction/misunderstanding and revise on failure. If unavailable, efficacy stays unresolved; A2/A4. |
| VAL-008 | **BOUNDED REVIEW EXECUTED**: G09–G14 clearances, V02 complete released-corpus/EN–PL review and V03/V04 PDF/output checks. | Not independent verification of all career claims; new facts/assets/rights and manual PDF acceptance remain A3/A1. No EXIF test claimed for absent images. |
| VAL-009 | **PREVIEW CHECKS EXECUTED**: actual routes/anchors/lang/counterparts/feeds/metadata and withdrawal checks. | Production canonical domain and launch publication dates deferred; A6. |
| VAL-010 | **PARTIAL**: calculated pairs, axe/keyboard/reflow/spacing/media and PDF structure checks; V03 fixes actual overflow. | Native reader/PDF listening, zoom/contrast, physical-device and human keyboard/visual rows pending; A1. |
| VAL-011 | **TECHNICAL CHECKS EXECUTED**: locked/offline deterministic builds, unit/content/output/no-JS, search/filter/FAQ/snapshot/demo recovery and supported cross-engine CI. | RV-specific absent content is not made present by regressions; no participant result or indefinite platform support. Ongoing checks A3; production A6. |
| VAL-012 | **LAB/BUDGET ONLY**: V04 profiles/versions and V06 fresh gzip bounds. | Field p75 LCP/INP/CLS UNKNOWN; sufficient authorized post-launch data by device required; A5. |
| VAL-013 | **BOUNDED STATIC REVIEW EXECUTED**: V04 dependency/output/runtime/selected-credential checks; current guards pass. | No full secret/security/privacy certification. P2 gates stay deferred A8; production security/operations A6. |

## RV scenario disposition

Original text remains in the [research validation addendum](planning/research-validation-addendum.md#3-recruitment-derived-requirements-and-desk-walkthrough).
V01 inspected actual paths; V05 maps neutral tasks T1–T6 and absent cases. All
ten rows below are **desk/technical coverage only; participant evaluation NOT RUN**.

| ID | Actual available evidence / V05 task | Limit retained |
|---|---|---|
| RV-01 | Home → experience/CV/contact; T1. | Role/action comprehension unobserved. |
| RV-02 | Spark Tech Lead role/decision/accountability detail; T2. | Historical password-sharing case absent; summary is not that case or leadership effectiveness evidence. |
| RV-03 | PulseLens/Spree and SQL FAQ excerpt; T2/T3. | Historical dedicated SQL case absent; commercial outcomes not inferred from synthetic independent work. |
| RV-04 | Spree migration/model/access changes and prepared query/migration demos; T2/T3. | No live database, safe commercial migration or production-benefit result. |
| RV-05 | Kaseya integration role summary and educational Retry-After; T4. | Dedicated integration case absent; actual commercial retry policy remains unverified. |
| RV-06 | Bounded Spree/Maxio/WebMCP PR/source links; T2. | No sole authorship or external project test rerun. |
| RV-07 | Public adapter/Feedback Inbox/SafeLog/WebMCP and factual article; T4. | Private workflow excluded; AI/individual/team split may remain unknown; no productivity guarantee. |
| RV-08 | Chronology/maturity/CV scope distinctions; T1. | PostgreSQL commercial classification owner-reported; independent ClickHouse/Swift and unknown proficiency stay bounded. |
| RV-09 | EN/PL core/article counterpart navigation; T5. | Shared English 404; real language-task benefit and maintenance effort unresolved. |
| RV-10 | Visible synthetic demo/workload limits, text alternatives and optional controls; T3. | Actual understanding of synthetic versus achieved results unobserved. |

All RV empirical follow-up belongs to A2/A4; absent-content decisions belong to
A3. A missing historical case is recorded as absent, without silently replacing
its acceptance with an easier available task.

## Hypothesis disposition

**HYP-001–008 all remain empirically UNTESTED.** The V05
[comparison/disconfirmation plan](evaluator-study-protocol.md#hypothesis-comparisons-and-disconfirmation-plan)
provides proposed methods, not approved variants or executed comparisons. A
2–3-person diagnostic study cannot test all eight comparative hypotheses.

| ID | Current preparation | Remaining test / contrary evidence to retain |
|---|---|---|
| HYP-001 | Overview links to depth; T1/T2 candidate tasks. | Equivalent continuous presentation comparison; distortion, hidden proof or extra effort contradicts benefit. |
| HYP-002 | Contribution/constraints/limits with approved sources; T2. | Compare artifacts/tool list alone; unsupported attribution or added burden contradicts benefit. |
| HYP-003 | Restrained rendered identity and token/state checks; T6. | Compare approved plain factual concept; preference does not prove comprehension or credibility. |
| HYP-004 | Actual article deep-entry identity/proof and locale routes; T5. | Content-equivalent navigation comparison beginning at an article; distraction/no orientation benefit contradicts it. Home-only tasks cannot test it. |
| HYP-005 | Quick/deep structure with factual links; T1/T2. | Equivalent flat CV/repository presentation; missing proof/greater effort/lower understanding contradicts it. Separate ID from HYP-001. |
| HYP-006 | Ruby plus bounded broader/AI evidence; T1/T4. | Equally factual Ruby-focused alternative; Ruby-only reading, inflated seniority or weaker credibility contradicts it. No hiring inference. |
| HYP-007 | EN/PL corpus/counterparts; T5. | Useful actual language context plus owner maintenance estimate versus EN-only/staged option. Absent benefit/capacity data leaves it unresolved. |
| HYP-008 | Cleared stories, static explanations, optional educational demos; T3/T6. | Equivalent static/story/demo alternatives and access/cost checks; distraction or false production inference contradicts benefit. Video deferred. |

Owner/research lead owns all comparative decisions and follow-up under A2/A4;
retain order/familiarity/language/access confounds, negative results, assistance
and unrun tasks. No success rates, participant quotes, hiring effects or field
metrics are manufactured from technical evidence.

## Remaining gates and human acceptance decision

These are unresolved gates, not new approvals or delegated execution tasks.
Owner means Szymon Iwacz unless another human reviewer is explicitly engaged.

| Gate | Owner | Current status | Trigger and decision/evidence needed |
|---|---|---|---|
| A1 — manual accessibility | Owner + human accessibility reviewer | **PENDING / NOT RUN** | Before accessibility acceptance, execute all six V03 human rows: actual EN/PL HTML listening, both complete PDFs, browser-UI 200%/400% zoom, native contrast/reduced motion, physical iOS/Android, physical desktop keyboard/visual review. Record exact version/hash/environment, unavailable cases, findings and affected fix/revalidation. Automation does not pass them. |
| A2 — empirical audience/efficacy, DG-01/08 | Owner / research lead | **NOT RUN; all HYP untested** | After A4 readiness and separate authority, run approved neutral tasks/comparisons, preserve missing/contrary evidence and revise on failure. If sessions/comparisons are unavailable, explicitly retain unresolved efficacy; no validated-success claim or automatic empirical closeout. |
| A3 — publication/evidence and maintenance | Owner / content maintainer | **Current slices cleared; ongoing limits open** | Before changed claims/assets/public Git, recheck accuracy, individual/team/AI scope, confidentiality, wording, rights, translations and source freshness. Decide bilingual maintenance capacity and direct-destination availability; omit unsupported credentials/absent cases. Stronger corroboration needs evidence. Regenerate/rebind/retest CV pair together after changes. |
| A4 — DG-02 private study readiness | Owner as data custodian / research lead | **BLOCKED** | Before any recruitment/collection incl. pilot, approve exact V05 protocol/notice/basis/accommodations/capacity and privately verify storage/access, backup exclusions or approved alternative, consent/linkage, withdrawal, retention/deletion and sharing. All checklist choices are still proposed/unverified. Then separately authorize outreach/collection. A merged protocol PR cannot clear this gate. No participant records in public Git. |
| A5 — field performance/outcomes | Owner / performance reviewer | **UNKNOWN / NOT RUN** | At separately authorized release/measurement planning, decide need, privacy/operations and sufficient device-specific field sample. Collect only after authority; until sufficient data, p75 LCP/INP/CLS and outcome baselines remain UNKNOWN. Lab budgets do not satisfy the field target. |
| A6 — D-022 operational release | Owner | **DEFERRED; stage 15 NOT STARTED** | After build and before stage 15, decide verified domain control/DNS, provider, current actual costs/budget, security/TLS/headers, deployment/restore/rollback and monitoring/legal/analytics applicability. Explicit bounded release authority required before configuration/purchases/deployment/indexing. No option or provider selected here. |
| A7 — stage 14 acceptance and research limits | Owner | **PENDING** | Review this record, A1–A6 and retained DG-05/06 literature/benchmark limitations plus DG-09 partial P3. Record dated accepted scope, fixes, evidence, explicit deferrals/risks and affected unresolved IDs; commission targeted research before relying on dependent claims. Merged V01–V06 PRs are not acceptance. |
| A8 — P2 and larger labs | Owner | **DEFERRED / OUT OF RELEASE SCOPE** | Only a separate scoped decision may reopen REQ-015/016, LLM/provider, newsletter/scheduling or larger labs, with provider/budget/privacy/threat/operations/capacity checks. No present release dependency is created by their absence. |

No new immediate decision blocks preparing this review packet. The owner can
request bounded remediation, authorize missing validation after its gates, or
explicitly defer empirical work while retaining unresolved efficacy. None of
those choices is recorded as made here. Technical readiness may be acknowledged
for its verified scope; full accessibility/empirical acceptance must not be
inferred from that acknowledgment. A waiver or release decision must name its
scope and unresolved criteria rather than changing canonical acceptance text.

## Stage 15 handoff under D-022

Stage 15 is **prepared for owner discussion only, not authorized or started**.
Retain D-014's initial `szymon.iwacz.pl` selection and no initial ruby.pl
integration; ownership, DNS, eligibility and operating costs are unverified.

1. Owner reviews the exact acceptance baseline and A1–A8. Record the human
   acceptance decision, outstanding fixes and any explicit bounded deferrals;
   keep unperformed checks and all unresolved HYP visible.
2. Owner returns to D-022 choices with current, separately authorized evidence:
   domain/control, provider/cost/budget, security and operations, release
   approval criteria, privacy/legal/measurement applicability and maintenance
   responsibility. No historical illustrative cost is a quote or approved budget.
3. Before any release implementation, obtain a separate explicit bounded owner
   instruction covering the intended configuration/release actions. This PR,
   its human merge or a technical acceptance acknowledgment grants none.
4. A future authorized release must validate its exact production candidate:
   approved corpus/PDF hashes and actual publication dates, production origin/
   canonical/locale/feed/sitemap/indexing behavior, HTTPS/headers/404/browser
   paths, rollback/recovery and the resolved acceptance gates. Do not remove
   preview/noindex safeguards during this consolidation.
5. Any post-release field/outcome measurement remains conditional on its own
   authority/privacy decision and sufficient data. Stage 16 maintenance must
   retain source/translation/snapshot/dependency/accessibility review triggers;
   no analytics or collection is enabled by documenting that future work.

REQ-015/016 stay deferred P2. V06 changes documentation only; no provider/domain
configuration, purchases, indexing, outreach, participant collection, deployment
or merge. Corrections use reviewed signed forward commits/reverts; published
history is append-only. Human review and merge of this PR remain required.

## R05 rendered evidence update

[Goal #57 rendered review](rendered-visual-acceptance.md) adds actual comparable
before/after EN/PL light/dark desktop/tablet/mobile screenshots and scoped visual
refinements after R04. Owner subjective visual acceptance remains **OPEN**; these
artifacts and technical regression results do not close any native/manual,
empirical, participant, field-CWV or operational/launch gate above. No deployment,
indexing, production configuration or stage 14 acceptance is authorized.
