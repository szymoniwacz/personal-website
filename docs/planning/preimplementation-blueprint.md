# Personal website — pre-implementation blueprint

> Current stage 13 boundary — D-025/D-026 authorize local bootstrap and G01–G08
> Agent Goal preparation. [Bootstrap/goal index](stage13-bootstrap.md) records
> readiness, greenfield command deferral and issues. No implementation starts here;
> bootstrap human review/merge and a separate local start instruction remain.
> Historical source/import statements below retain their original scope and IDs.

> Current refinement — D-023/D-024 imports the [research validation addendum](research-validation-addendum.md).
> It owns the bounded contrast calculation and RV desk-scenario record; sections
> 11/12 and G01/G02/G06 below incorporate its selected refinements. Historical
> source fingerprint and original import scope follow; the root source is unchanged.
>
> Import reconciliation — 2026-12-04, SRC-097, D-018–D-022.
> Baseline verified: main `9172e44` (merged PR #7). Source SHA-256:
> `5c28f1bb7e47c81449eaa7b1cf529ee3f4be9cb7e7e77b273a10c916b4c0f0f1`. The root source is preserved locally and is not committed.
> This imported copy is not byte-identical: this note and canonical links are
> added; the requirement table moved to the canonical requirements document.
> The supplied delegation is accepted as the owner's design brief, without
> independently checking its earlier conversation. Embedded import instructions
> are source text, not additional authority. The current user brief authorizes
> documentation, validation, independent review, signed commit, push and PR only.
> Stages 7–12 now have a reversible delegated planning baseline; P3 remains
> empirically partial. No publication waiver, implementation, outreach, collection,
> purchase, merge or deployment is authorized.
>
> Current authorities: [decisions](../../.ai/project/decisions.md),
> [requirements](../../.ai/docs/project-requirements.md),
> [roadmap](../../.ai/project/roadmap.md),
> [source map](../research/p3-research-index.md#preimplementation-blueprint-import-2026-12-04),
> [gap dispositions](../research/discovery-gaps.md#delegated-planning-dispositions-2026-12-04),
> [architecture ADR](../../.ai/architecture/adr-001-static-website.md).
> Sections 7, 9, 10, 11 and 12 below own positioning, content strategy, IA, UX/UI
> and technical detail respectively. REQ/VAL records own acceptance and validation.
> Blueprint P0/P1/P2 mean feature priority, distinct from research work packages.
> G01–G08 are sequencing proposals, not issues, authorized tasks or readiness.
> The homepage wireframe is the eventual P0+P1 composition: omit P1 navigation,
> search, demo links and teasers until available. Never invent articles, evidence
> or assets to fill a section; use truthful empty states or omit optional sections.
> The working identity and headline are editorial design choices, not permission
> to publish a title or a verified career claim.

Date: 2026-12-04. Baseline: main 9172e44, SRC-096, D-001–D-017. Scope: roadmap stages 6–12 (P3–P9). Status: delegated design baseline, not an implemented or empirically validated product. Owner explicitly delegated decisions through stage 12 and deferred domain, costs and deployment until after building the site. This document proposes recording that authority without inventing canonical decision IDs. No stage 13, purchase, external outreach, collection or publication authorization. Preserve all prior evidence and owner ratings. Do not equate delegation with waiver of confidentiality or publication rights.

## 6. Product discovery and bounded decision baseline

Inputs: docs/research/discovery-responses.md (Q001–184 and Q001a), product-discovery.md, feature-backlog.md, discovery-gaps.md, professional-portfolio-audit.md, professional-evidence-register.md (PE-001–035, SRC-096), audience-market-research.md, p3-extended-research.md, literature and benchmark records. Use current canonical sources during import; preserve all IDs and limitations. The design can proceed as a reversible baseline, not full empirical P3 closeout. No evaluator sessions have occurred. HYP-001–008 remain untested. All 24 questionnaire sections screened previously. Owner priorities: recruiters/hiring managers/technical leaders 5, engineers 4, clients/personal audience 3. Immediate goal meaningful employment opportunities, long-term independent reputation. English primary, Polish secondary; no initial ruby.pl integration. Preserve nine preparation categories D-017.

| Gap | Design disposition | Remaining gate |
|---|---|---|
| DG-01 | Design for quick recruiter review and deep technical review as hypotheses | Stage 14 task pilot before asserting usefulness |
| DG-02 | No new identifiable collection; synthetic fixtures | Consent, storage, access, retention, capacity before any participant collection |
| DG-03 | Curated PE claims, conditional visibility | Item-level accuracy, individual/team/AI attribution, confidentiality and rights before public distribution (including public Git) |
| DG-04 | No assumed analytics baseline or domain control | Domain/DNS/actual profile metrics and analytics at launch; preserve consistency findings as leads |
| DG-05/06 | Use bounded literature/benchmark findings, conventional accessible patterns | No claim of full reading or completed accessibility/performance audits; validate design choices in stage 14 |
| DG-07 | Static core, no paid runtime dependency, measurable provisional budgets | Actual hosting, costs, operations and legal applicability later; optional services separately gated |
| DG-08 | Explicit alternatives and tests below | No validated hypothesis until observed |
| DG-09 | Delegation permits planning stages 6–12 | Record bounded design baseline, not full empirical closeout; stage 13 separate authority |

Personal identity: authentic, approachable, curious, analytical, creative; photography 4/5, humor 3/5. No private-life inference or collection. Candidate themes learning, curiosity, making things, stories and own photography. Only individually approved specific interests/assets enter public content. Missing personal material must not become invented filler.

## 7. Strategy and positioning

Selected working identity: Senior Software Engineer — Backend, Architecture & AI-Assisted Engineering. Ruby/Rails primary specialization, not sole identity. Working headline: Engineering beyond code. Supporting line: Building reliable software, solving complex problems and improving how engineering teams work. These are editorial proposals under delegated scope, not new employment titles. Staff/architect are aspirations, not held titles. Six pillars: backend, architecture/reliability, product engineering, technical leadership, AI-assisted engineering, personal identity. Evidence-first tone, concise active language, clear limits. No inflated expertise or superiority claims. Alternative Ruby-only rejected as too narrow; AI-first rejected as misrepresenting commercial background; generic fullstack rejected as weakening strongest evidence. Test clarity with evaluator tasks later.

Primary tasks: recruiter identifies role, experience, CV and contact; hiring manager finds relevant project and individual contribution; technical reviewer follows code/tests/decisions; engineer explores notes/demos; personal visitor finds approved identity content. User journeys: home → experience → case → contact; home → projects → source → playground; search → article → related project. Metrics after launch: relevant contacts, interviews attributable where voluntarily known, CV downloads, project visits; no promised uplift or tracking by default.

## 8. Functional and nonfunctional requirements

Local IDs BP-Rxx, reconcile canonical REQ/VAL on import. P0 = core release, P1 = enhanced first release implemented after core, P2 = gated extension. No feature marked delivered. Acceptance criteria are build/test targets, not observed evidence.

The complete BP-R01–BP-R24 acceptance text is reconciled as REQ-001–REQ-024
in the [canonical requirements](../../.ai/docs/project-requirements.md#requirements-and-acceptance).
The source BP IDs remain aliases; priorities and FC relationships are preserved.
REQ-013/BP-R13 now includes the D-024 bounded educational refinements; all
other requirement mappings and priorities remain unchanged. Validation is planned
in VAL-007–VAL-013, with no executed product results.

## 9. Content strategy

Selected candidate inventory (not final public wording). Public sources referenced by PE/SRC IDs in canonical register. Prioritize actual contribution, recency, diversity and verifiability. No claim may become public just because a content schema says draft; confidential material must remain outside public Git.

| Content | Evidence | Candidate treatment |
|---|---|---|
| PulseLens | PE-021/022 | Flagship architecture/analytics; synthetic 1m events benchmark, actual report scope, no production SLA |
| SafeLog AI | PE-023/030/031 | Privacy and AI validation; product CI/award unresolved, do not claim certification |
| AI workflow adapter / Feedback Inbox | PE-024/025 | Developer experience; private internals excluded; no productivity claim |
| KubeTraffic | PE-026 | Configuration tracing, not live packets |
| DiffRat / review tools | PE-027 | Deterministic heuristics, optional AI; package publication lead requires refreshed verification |
| Durly | PE-028 | Swift monitoring, no charge-control claim |
| WebMCP | PE-005 | Attributable interruption reliability contribution, bounded diff evidence |
| IT Glue password sharing | PE-008/012/013 | Technical leadership; release after departure; non-confidential wording only |
| IT Glue SQL | PE-009 | Cross-DB trade-off, qualitative outcome only |
| Microsoft synchronization | PE-010 | Retry-After/backoff, one case, no quantified outcomes |
| Chargify 3DS | PE-004/011 | Payment integration; fork-specific proof, no certification claims |
| Spree | PE-001/002/003/006/007/016 | Data modeling, authorization, migrations, shipments; distinguish inspected and metadata-only |
| Earlier roles | PE-015/017/018/019/020 | Concise accurate timeline; no invented STAR stories |
| Credentials/community | PE-030–035 | Verify originals/organizer evidence before display; aspirations excluded from certifications |

Case template: overview, problem, context/constraints, my role (team/AI distinction), architecture, alternatives/decision, implementation, validation, results, lessons/limitations, evidence. Content must have stable slug, locale, translation group, summary, dates, status, evidence links, attribution, maturity, rights/approval state. Only approved public content is eligible for release. Safe generic fixture text during implementation. Topics: Ruby/Rails, architecture, reliability, applied AI, engineering practices. Prior public LinkedIn posts are article leads, not copied articles. Writing pipeline: outline → source verification → draft → rights/accuracy → translation → reviewed PR. EN/PL core parity, optional articles translated when ready, no machine-only publication. Monthly review is proposed, not agreed capacity.

## 10. Information architecture

Root English, /pl/ Polish equivalent for localized pages. Main navigation: Experience, Projects, Writing, Playground, About, Contact. Home via name mark. Utility CV, search, language, theme. Routes:

| Route | Purpose |
|---|---|
| / | Overview, professional identity, proof links, featured work |
| /experience/ | Chronology, competencies grouped by evidence |
| /experience/[slug]/ | Commercial case study |
| /projects/ | Filterable curated portfolio, open source section |
| /projects/[slug]/ | Project evidence and technical detail |
| /writing/ | Notes/articles index |
| /writing/[slug]/ | Article |
| /playground/ | Demo hub and text alternatives |
| /playground/[slug]/ | Isolated interactive demo |
| /about/ | Approved personal bio, values, photography |
| /contact/ | Approved direct contact links |
| /cv/ | Accessible HTML CV and reviewed PDF |
| /search/ | Static fallback index and enhanced local search |
| /rss.xml, /pl/rss.xml | Language feeds |
| /404.html | Recovery links |

Home sequence: header, concise hero with experience and CV actions, evidence highlights, featured projects, selected case studies, engineering philosophy, writing, playground teaser, short personal section, contact/footer. No duplicate long resume on home. Breadcrumbs on detail pages, related content, language switch preserves corresponding page when translated; clear fallback otherwise. Keep URL slugs stable; redirects specified later as hosting permits. No auto language redirect.

## 11. UX/UI specification

D-024 refinement: use white #FFFFFF on light accent #0F766E buttons (5.473:1)
and dark ink #0B1220 on dark accent #5EEAD4 buttons (12.657:1); white on the
dark accent fails normal text contrast (1.479:1). Candidate essential control
border #64748B exceeds 3:1 against both specified light and dark backgrounds/
surfaces; decorative borders are a separate case. Underline inline links. Focus
outlines must contrast with actual adjacent colors, using offset/two-tone treatment
as needed. [Calculated pairs and formula](research-validation-addendum.md#2-calculated-design-token-validation)
were independently recomputed on import; these checks cover no rendered state or
full conformance. G02 adds automated token checks; VAL-010 covers hover, focus,
active, selected, disabled, error, overlays and forced colors. Other tokens below
remain selected baseline values pending their actual component validation.

Direction: editorial engineering journal, not dashboard or generic terminal-only portfolio. Name-based wordmark with small geometric SI monogram candidate (original design, no existing brand claim). Light warm off-white background #F8FAFC, surface #FFFFFF, ink #0F172A, secondary #475569, accent #0F766E; dark background #0B1220, surface #111C2E, ink #E5EDF5, secondary #A8B6C8, accent #5EEAD4. Use accent on text/links only if tested contrast; no reliance on color alone. System sans font stack and system monospace; optional self-hosted licensed typeface after checking Polish glyphs. Type scale 14/16/18/24/32/48px, body line-height 1.65, readable measure <=72ch. Spacing 4/8/12/16/24/32/48/64/96px, max main width 1200px, reading column 760px. Radius 8/12px, thin borders, minimal shadows. No decorative background animation. Motion 120–180ms, honor reduced motion. Focus ring 3px with offset, targets preferably >=44px. Responsive breakpoints 640/960/1200px; content-driven wrapping, no horizontal overflow except explicitly labelled scrollable code blocks.

Desktop wireframe (conceptual):
```
[name]  Experience Projects Writing Playground About Contact   [EN|PL] [theme]
--------------------------------------------------------------------------
Senior Software Engineer                      [Featured evidence / diagram]
Engineering beyond code.
Short summary + Ruby / Architecture / AI
[Explore work] [Download CV]
--------------------------------------------------------------------------
Selected projects                3 cards, concrete evidence and status
Selected commercial cases        2-column compact summaries
Engineering principles           concise examples
Recent writing                   list, topics and dates
Playground                       one interactive preview/link
About                            approved photo optional, text fallback
Contact / footer                 links and language
```
Mobile: compact name and accessible menu, hero stacked, cards single-column, key actions early, disclosure navigation with escape/focus handling, no hover-only content. Detail template: breadcrumb → title/summary → role/maturity → overview → architecture/decision → evidence/validation → limitations → related pages. Search: labeled input, grouped results, count and no-result state. Playground: demo explanation, controls, output, reset, textual explanation, source; never imply synthetic events are actual metrics. Components: Header, Nav, Footer, Hero, EvidenceLink, ProjectCard, CaseCard, Timeline, Tag, ArticleList, Breadcrumb, LocaleSwitch, ThemeSwitch, Search, DemoFrame, Notice, CodeBlock. States: normal, focus, active, empty, stale, unavailable, error; loading only for deferred enhancement. No final visual assets or usability tests produced. Validate contrast, responsive behavior and component states during implementation; stage 14 evaluator tasks.

## 12. Technical architecture

Selected: Astro static output + strict TypeScript + semantic HTML and custom CSS tokens + small native TypeScript islands; npm lockfile, supported Node LTS selected and pinned when implementation starts. Use Astro content collections and build-time schemas; Markdown, structured JSON/YAML; MDX only if justified and reviewed, never render untrusted HTML. Astro supports build-time static routes, typed content collections, locale routing and isolated interactivity; see official sources below. Do not pick a provider now. No production database, auth or server needed for core. React only when a complex isolated demo genuinely warrants it; otherwise native DOM. No Tailwind dependency initially (small custom design system), no runtime AI or arbitrary code sandbox.

| Alternative | Judgment |
|---|---|
| Astro static + islands | Selected: content-heavy, portable, small JS, typed content and optional interaction |
| Rails | Strong owner expertise, but server and DB unnecessary for initial content; revisit for real backend product demos |
| Next.js | Capable, broader server ecosystem than needed; static core simpler in Astro |
| Plain HTML | Low runtime overhead but repeated templates, localization and content validation costly |

Logical layout (planned, not created): src/pages/ routes; src/layouts/; src/components/; src/content/ public-approved entries; src/content.config.ts; src/lib/ content mapping, locale, metadata, search; src/demos/ deterministic functions and UI; src/styles/ tokens/base/components; public/ approved static assets; scripts/ content checks and curated GitHub sync; tests/unit/, tests/e2e/; docs/ architecture and editing. Do not overwrite .ai overlay or reusable workflow. Public content registry contains only non-sensitive information: id, slug, locale, translationKey, status, title, summary, tags, dates, evidenceRefs, attribution, maturity, publicRightsConfirmed, publishApproved. Fail release build on missing approval for included entries; no confidential drafts in public repo. Private source records remain outside project public Git. Content build generates routes, search index, RSS and metadata from same allowed records. GitHub updates are build/maintenance input via explicit allowlist, reviewed PR, cached snapshot; normal build does not depend on network. Search indexes approved titles/summaries/text only, local token matching and keyboard-friendly UI, static index fallback. Theme stores only preference, no identifying data. No visitor input sent to third parties in baseline.

Playground ADR: safe deterministic simulations rather than shell, eval, external API or Ruby VM. Terminal allowlisted commands help, projects, skills, about, clear; output text nodes, keyboard and conventional links. Ruby examples show prepared input/output, labelled not live execution. Retry simulator demonstrates bounded exponential backoff and Retry-After on synthetic data; analytics demo uses clearly synthetic fixtures and never substitutes for PE-022. D-024 adds two bounded deterministic educational examples: prepared Rails query/scoping/eager-loading with synthetic query counts, and expand/backfill/switch/contract migration sequencing with conceptual locks and failure/recovery. Neither executes a database/migration or guarantees migration safety or professional skill. Each demo uses pure logic or prepared content with test cases, equivalent text and conventional links, keyboard/reset where interactive and clear synthetic/educational labels. SQL optimizer, broader architecture explorer, payment flow and code review lab remain optional later, outside required G06. Discuss genuine PR evidence without pretending to execute review tools. Future live code execution requires new ADR, resource isolation, abuse controls and consent/hosting review. Evidence navigator deterministic retrieval, no AI branding; actual LLM extension separate interface adapter with no tools or private corpus, evaluation and budget before enabling.

Testing: Vitest for pure domain/content/locale/search/demo logic; Astro check + TypeScript strict; ESLint/format checks, Playwright Chromium/Firefox/WebKit key journeys and mobile viewport, axe-core integration, manual keyboard/screen reader/zoom/contrast/reduced motion. Link checker internal routes and anchor/translation parity. Validate no drafts/private metadata in generated output. Dependency review and secret scan; existing workflow leak check retained but not treated as full secret scanner. Local Lighthouse repeatable lab measurements with recorded device/network/tool versions, budget checks for initial assets; field metrics later. CI on PR and main with adapter checks, install locked deps, check, unit, build, link/content scan, e2e. No deployment job yet. No mandatory external GitHub or AI network calls during tests. Build artifacts immutable per commit; rollback concept previous approved artifact, actual deployment later.

### Stage 13 execution sequence (not started)

| Goal | Scope | Gate |
|---|---|---|
| G01 Foundation | Astro, TS, scripts, CI, schema, synthetic fixtures, route shell | supported versions selected, dependencies locked, actual build/typecheck/tests and commands recorded before later product tasks; isolated reported npm DNS failure is not incompatibility; no provider setup |
| G02 Design system | tokens, layouts, navigation, responsive, themes | automated token-pair checks plus keyboard/mobile and actual component states, adjacent colors and forced colors; VAL-010 |
| G03 Content core | Home, Experience, Projects, case templates, CV, About, Contact | approval checks and source links |
| G04 Writing and locales | Article templates, RSS, metadata, EN/PL parity | routing, language and feed tests |
| G05 Search and GitHub | local search, curated snapshot tooling | no network dependency, stale fallback |
| G06 Playground | terminal, prepared Ruby, retry/analytics simulations, two bounded Rails query/migration educational examples | no eval/network/live database or safety guarantees; pure logic or prepared content with test cases, text/link equivalents and keyboard/reset where interactive; RV-04/10 |
| G07 Evidence navigator | deterministic FAQ/search, sources, unknowns | no invented answers or AI mislabel |
| G08 Integration quality | cross-browser, accessibility, content, performance | stage 14 readiness report |

Each goal one or more bounded reviewed PRs following canonical AI workflow; create implementation issues only after stage 13 authority. Preserve unrelated files, no direct main push or automatic merge without authorization. Actual versions pinned at bootstrap; verify local Node compatibility, especially macOS environment; supported CI Linux baseline. No implementation code, prototype runtime, production deployment, external account or service selected here.

### Stage 14 and release gates

Use [RV-01–RV-10](research-validation-addendum.md#3-recruitment-derived-requirements-and-desk-walkthrough)
as desk-derived planning inputs for VAL-007/008/011. A planned destination is not
a completed user task, measured navigation time or observed hiring benefit.

Before publishing: actual content rights/accuracy and attribution review, no unapproved assets or credentials, all core tests pass, manual accessibility review, mobile/desktop browser checks, lab budgets measured, links and translations correct. With separate collection readiness and permission, 2–3 relevant evaluator sessions (pilot included): find specialization and CV, identify individual contribution and evidence, locate contact, use demo without mouse, compare interpretation of English/Polish and brand. Record task completion, misinterpretations and friction; no invented participants, no generalization. Proposed formative target: every participant can locate role/CV/contact and distinguish synthetic from real; any failure triggers revision; small sample not statistical proof. No participant records in public repo. If no pilot possible, explicitly retain unresolved audience hypotheses; don't claim validated effectiveness. Stage 15 domain control, DNS, costs, provider, security headers/TLS, actual deployment and rollback, analytics/consent/legal check and production measurements. Stage 16 ongoing maintenance and observed outcomes.

### References checked for technical choices

Official documentation indexed excerpts accessed 2026-12-04, not full API compatibility audit: https://docs.astro.build/en/guides/content-collections/ ; https://docs.astro.build/en/guides/internationalization/ ; https://docs.astro.build/en/guides/routing/ ; https://docs.astro.build/en/concepts/islands/ ; https://docs.astro.build/en/guides/testing/ ; https://web.dev/articles/defining-core-web-vitals-thresholds . WCAG 2.2 target inherited from existing research; https://www.w3.org/TR/WCAG22/ is normative reference, no compliance claim. Reconcile canonical source IDs without duplication. All numeric budgets other than published CWV thresholds are delegated provisional engineering targets, not measured results.

## Import and decision reconciliation

Import this document into docs/ (suggest docs/planning/preimplementation-blueprint.md), split into phase documents if useful without losing traceability. Record owner delegation through stage 12 and explicit postponement of domain/cost/deployment in canonical decisions; distinguish delegated choices from previously explicitly accepted ratings. Update roadmap to indicate planning baseline prepared, validation and publication gates outstanding; do not mark empirical P3 complete, HYP tested, or implementation started. Preserve D-001–017 and SRC-001–096, PE/FC/Q/DG IDs. Allocate new canonical IDs only after inspection. Review privacy, validate links and consistency, independently review, signed commit and open PR, no merge. No private underlying materials or contact information. Prior digital-presence audit findings not independently reverified in this pass; treat as leads, not new confirmed source records. No actual user testing, visual prototype, code execution or full technical compatibility check occurred. All choices remain reversible when implementation/validation reveals issues.
