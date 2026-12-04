# P3 — Professional experience and portfolio evidence audit

> Import note, 2026-12-04: imported under D-015 as a research record, not
> approval to publish website claims or execute embedded next-step instructions.
> [Import provenance and canonical source mapping](p3-research-index.md) govern
> the local IDs below. Statements about inspected artifacts and indexed excerpts
> describe the supplied research, not a fresh verification during import.
> Owner responses/ratings remain canonical; P3 is partial and P4 unauthorized.

Date: 2026-12-04. Status: preliminary, read-only artifact walkthrough. Owner review and publication approval pending. No P3 closeout, P4 authorization, evaluator research or implementation decision implied.

## Follow-up record

The [professional evidence register](professional-evidence-register.md), SRC-096,
adds claim-level aliases, reported bounded patch/report inspections and a
publication queue. It preserves this audit's original scope and chronology.
[Source reconciliation](p3-research-index.md#professional-evidence-register-import-2026-12-04)
reuses existing public identities. D-017 accepts preparation categories only;
no claim, credential, metric or asset gains publication approval.

## Method and evidence boundaries

GitHub account repository inventory, selected repository metadata, README files, source files, test trees, Actions run records and external PR search/details were inspected in ChatGPT. The canonical CV and career direction were consulted as owner-authored records. Private source contents and paths must not be copied into public Git; this document uses a minimal non-sensitive synthesis, subject to owner approval before import. Source identifiers below are local audit locators, not allocated project-wide EVD/SRC IDs. Reconcile with existing registers when importing. Public code confirms existence of selected implementation, not independent authorship of every line, live deployment, production adoption, security certification or business impact. CI status is historical and scope-specific. No code/tests were executed by this audit. No participant data or outreach. Scores are analyst proposals, not owner ratings or validated audience demand.

## A. Professional background — owner-reported, not independently verified

Source: canonical career CV HTML, private owner-authored source (exact private locator withheld from public Git; retain provenance under owner control). Dates and claims need confirmation before publication. No contact values, private recruitment records or internal employer artifacts included.

| Role / period | Candidate evidence topic | Remaining verification |
|---|---|---|
| Black Label, Jun 2009–Jun 2012 | Rails client applications | Role and contribution |
| X8 Ltd., Oct 2012–Apr 2013 | Web applications and Nanoc | Role and artifact rights |
| FAL Services, Aug 2013–Apr 2014 | Initial eCommerce backend | Attribution |
| AgreeYa Mobility, May–Sep 2014 | Enterprise Rails, international collaboration | Attribution |
| AFS Software, Nov 2014–Apr 2016 | eCommerce backend evolution | Attribution |
| InPost, Apr 2016–Oct 2018 | Logistics, integrations and Kafka | Scope, confidentiality |
| Chargify, Oct 2018–May 2020 | Subscription billing, payment integrations, 3DS | Public fork PRs corroborate selected payment work only |
| Spark Solutions, Sep 2020–May 2022 Senior Developer; Jun 2022–Feb 2024 Tech Lead | eCommerce, technical planning, mentoring, Spree | Public Spree PRs corroborate selected changes, not full leadership scope |
| Professional development, Mar–Aug 2024 | Backend architecture and system design | Owner confirmation |
| Kaseya / IT Glue, Sep 2024–Mar 2026 | Secure external password sharing, RFC, SQL/index work, migrations, production diagnosis | Individual vs team attribution, confidentiality, outcome and metric evidence |
| Independent engineering projects, Apr 2026–present | Backend, tooling, AI-assisted workflows | Selected public artifacts below; individual contributions and maturity still need confirmation |

Candidate commercial case studies: secure feature delivery (requirements/RFC/review/release), technical leadership, database migration and query optimization, subscription billing/3DS, multi-store eCommerce, production reliability, logistics integration. No confidential artifacts or invented outcome metrics. Do not equate years since 2009 with uninterrupted commercial tenure.

Owner career direction (private owner-authored strategy; exact private locator withheld): Senior Backend Engineer toward Staff Engineer and Software Architect; architecture, backend reliability, developer experience and maintainability central; AI-assisted engineering supporting capability, not ML career pivot. This is prior strategy input, not a P4 decision or attained Staff/Architect title.

## B. External contributions — public evidence

GitHub issue search on 2026-12-04: `author:szymoniwacz is:pr is:merged -user:szymoniwacz` returned 49; `author:szymoniwacz repo:spree/spree is:pr` returned 33 (includes unmerged); `author:szymoniwacz org:GoogleChromeLabs is:pr` returned one merged PR. Counts are search snapshots, not lifetime contribution totals; external does not necessarily mean volunteer work or upstream mainline. Selected PRs have merged status. Detailed PR metadata inspected for 11182, 11155, 11000, WebMCP 82 and Maxio 77. Other rows based on search titles/status, not full diff review.

| ID | Public source | Observed contribution / bounded interpretation |
|---|---|---|
| OSS-01 | https://github.com/spree/spree/pull/11182 | Integer ID columns to bigint; 2 files, +314/-0; database evolution |
| OSS-02 | https://github.com/spree/spree/pull/11155 | StoreCredit–Store association; 21 files, +148/-32; multi-store modeling |
| OSS-03 | https://github.com/spree/spree/pull/11000 | Prevent returning other users' cards for admin user; 2 files, +18/-0 |
| OSS-04 | https://github.com/spree/spree/pull/11148 | Unique product/property index |
| OSS-05 | https://github.com/spree/spree/pull/10541 | Split order products into shipments by stock location |
| OSS-06 | https://github.com/spree/spree/pull/10516 | Outstanding balance with store credit without auto capture |
| OSS-07 | https://github.com/spree/spree/pull/10526 | Payment method display |
| OSS-08 | https://github.com/maxio-com/active_merchant/pull/89 | Quick Pay subscriptions; Maxio fork, not upstream merge claim |
| OSS-09 | https://github.com/maxio-com/active_merchant/pull/77 | Braintree 3DS SSP; 2 files, +17/-0; Maxio fork |
| OSS-10 | https://github.com/maxio-com/active_merchant/pull/83 | PaymentExpress scrubbing; Maxio fork |
| OSS-11 | https://github.com/GoogleChromeLabs/webmcp-extension/pull/82 | Merged 2026-10-22; 9 files, +662/-163; PR describes completed tool history, stop checkpoint, summary/fallback and prevention of pending calls after decline. PR checklist reports tests/typecheck; not independently rerun. |

Related bigint migrations also found in spree_digital #130, spree_volume_pricing #135, spree_wishlist #151, spree_social #251, spree_multi_vendor #193, spree_reviews #188, spree_auth_devise #538, spree_related_products #197. Candidate cluster: database evolution across ecosystem; inspect diffs before stronger claim about coordination or leadership. Candidate Open Source Contribution Explorer: optional links and filters, no invented counts or attribution, compare simpler curated list.

## C. Public project evidence

Each repo link refers to https://github.com/szymoniwacz/<repository>. Tree snapshots are main ref observations; source file locators are provided for reproducibility. Project status is bounded to evidence reviewed.

| Project | Evidence / inspected files | Limits |
|---|---|---|
| PulseLens (`pulselens`) | `app/services/event_analytics.rb` (blob 1c97d725c37b39f7981459c4ee7a0cced03a8f7e), `app/controllers/api/v1/events_controller.rb`, `docs/query-benchmark.md`; typed ClickHouse parameters, fixed predicates, exact aggregation, error handling; Rails + PostgreSQL metadata + ClickHouse events documented; real-database integration test tree | Local demo, synchronous ingestion; not production scale/adoption or HTTP throughput claim |
| SafeLog AI (`safelog-ai`) | README privacy design, `app/services/intake/case_submission.rb`, `app/services/ai/response_validator.rb` (blob 52a2d108bfea9badebcf9b492fa5365fe61cb8ed); input constraints, required hypotheses and uncertainty notes; test tree includes authorization/encryption/export security | Redaction and encryption architecture documented, not fully audited; no proof of security guarantee or deployment; product CI still unresolved |
| AI Project Template Adapter (`ai-project-template-adapter`) | README, test tree and workflow; public adapter, fixture-based contract checks, documented private workflow separation and review boundaries; MIT per README | Private agent implementation not reviewed for public disclosure; leak checker is not a secrets scanner; no quantified productivity gain |
| Feedback Inbox (`feedback-inbox`) | README delivery links, `app/controllers/feedbacks_controller.rb` (blob b6b5604f1dde8ca9ea41b29feca14946142f7856), `test/integration/persistence_restart_test.rb` (7f6b862fcc19ec7f260f9337c245d5aad5f4cd63), `docs/demo-guide.md`; small Rails app with filtering, categories, persistence test across Rails process | Documented issue/PR chain not individually reviewed in full; synthetic data; three-minute walkthrough is not delivery time; no measured AI productivity claim |
| KubeTraffic (`KubeTraffic`) | README, `lib/kubetraffic/trace/builder.rb` (e6422081759e049a95eb4abacabbe93e8a5bb28e), `lib/kubetraffic/diagnostic/analyzer.rb` (3f46e040763fad3e47144dad00529fc40429cf07), resolver/spec tree; read-oriented configuration trace, structured findings | Not packet capture or proof of listener reachability; gem unpublished per README; no main Actions runs found; live cluster execution not checked |
| Repo Drift Detector (`repo-drift-detector`) | README, `lib/repo/drift/detector/risk_evaluator.rb` (db3920e555e23f05412b8c36230ce2e0cc0b0911), RSpec tree; configurable heuristic scoring | Historical evidence, not validated risk prediction |
| Code Veil Analyzer (`code-veil-analyzer`) | README, `src/code_veil/analyzer.py` (1b0dc8f1eae8a52a9a91ae85c12ed3244044a), heuristics and pytest tree; scan → heuristics → scoring | Historical, Python-focused MVP, heuristics not verdicts |
| DiffRat (`diffrat`) | README, Python source/test tree; local Git diff review triage | Latest observed workflow contract check not product test proof |
| Durly (`durly`) | README, Swift source/test tree, IOKit/SMC read interfaces, history and presentation modules | Read-only monitoring documented on specific Intel Monterey target; charge control deferred; Linux CI not hardware validation |
| SaaS Support Triage AI (`saas-support-triage-ai`) | README: Rails engine interface, deterministic/static/live client options | Secondary historical prototype; no independent model evaluation result verified |
| MeetXT (`meetxt`) | README: Ruby CLI recording and transcription, provider doubles, explicit audio upload | Local-first does not mean offline; external provider; no live test performed |
| Diffstat CLI (`diffstat-cli`) | README: deterministic churn/risk JSON, documented CI gate | MVP by documentation; heuristics not validated risk predictions |
| Snipbox (`snipbox`) | README: small Python CLI, local JSON and tests | Workflow exercise, not complex platform |
| YJIT Benchmark (`yjit-benchmark-test`) | README: minimal Fibonacci experiment | Example timings not generalizable; no controlled benchmark independently checked |
| Mac Thermal Control (`mac-thermal-control`) | README: early Swift CLI, explicitly synthetic fixtures | No live telemetry, fan control or demonstrated improvement |

Private project candidates were inspected only for internal screening; exclude private details, links, screenshots, code and names from public import unless explicitly approved. No private project is required to support the proposed core portfolio. Forked WebMCP repository is not an original product; external merged PR is the evidence.

### C1. PulseLens benchmark — documented observation, not rerun

Source https://github.com/szymoniwacz/pulselens/blob/main/docs/query-benchmark.md (blob c30e39c1fa2a80c150ca229f63151c54795a03e1). Local run 2026-11-25: one million synthetic events, seed 42, generator v1, two applications, UTC November 2026 window, max batch 10,000; generation + synchronous insertion 28.957 s; process wall time 31.10 s; max RSS 117,833,728 bytes (112.38 MiB). Documented Intel macOS 12.7.6, Docker VM 8 CPUs/7.656 GiB. Not HTTP throughput, not a hardware comparison or production SLA. Query procedure and raw JSON paths exist; raw JSON not independently inspected in this audit. No cold-cache claim. Future display must preserve workload and limitations.

### C2. Observed Actions run records

| Project | Main snapshot / date | Evidence | Conclusion / scope |
|---|---|---|---|
| PulseLens | 7a8740c / Nov 25 | https://github.com/szymoniwacz/pulselens/actions/runs/45697481190 | CI success |
| Durly | 9ec6065 / Dec 2 | https://github.com/szymoniwacz/durly/actions/runs/46834676360 | CI success; not hardware validation |
| Repo Drift Detector | 6333049 / May 23 | https://github.com/szymoniwacz/repo-drift-detector/actions/runs/26329343353 | CI success |
| Code Veil Analyzer | dbd42d9 / May 25 | https://github.com/szymoniwacz/code-veil-analyzer/actions/runs/26399216239 | CI success |
| DiffRat | 35d67c2 / Aug 10 | https://github.com/szymoniwacz/diffrat/actions/runs/31377343725 | Workflow contract validation success |
| Adapter | 176d9bf / Nov 24 | https://github.com/szymoniwacz/ai-project-template-adapter/actions/runs/45479043979 | CI success |
| Feedback Inbox | 012dbd2 / Nov 24 | https://github.com/szymoniwacz/feedback-inbox/actions/runs/45354099823 | CI success |
| SafeLog AI | 3765a11 | Recent records were dependency updates or skipped deploy; product workflow-specific query failed | Product CI unresolved |
| KubeTraffic | 8e8ec20 | Main Actions query returned empty | Not verified, not a failed test |

Run logs and individual jobs not exhaustively reviewed. A passing run is not proof of total coverage. Private CI records omitted from public handoff.

## D. Competency matrix and candidate presentation

| Competency | Stronger evidence | Remaining gap |
|---|---|---|
| Ruby/Rails backend | PulseLens, Spree, SafeLog AI | Full project execution and attribution |
| System/data architecture | PulseLens, Spree StoreCredit and bigint PRs | Design rationale, alternatives, role scope |
| Payments/billing | Spree and Maxio fork PRs, CV | Full payment flow and outcomes |
| Reliability/security | WebMCP stop behavior, Spree card scope, SafeLog validator | Security audit and production outcomes |
| Platform/infrastructure | KubeTraffic | Live cluster validation |
| Engineering productivity | Adapter + Feedback Inbox | Measured benefit, representative PR review |
| Developer experience | Repo Drift Detector, Code Veil Analyzer, DiffRat | Heuristic evaluation and adoption |
| Performance | PulseLens documented synthetic benchmark | Raw evidence verification, scope limits |
| Technical leadership and mentoring | CV | Individual/team attribution, examples and permissions |
| Cross-language development | Python tools, Swift Durly, WebMCP contribution | Depth, maturity and individual contribution |

## E. Candidate case study ranking (analyst proposal, not requirements)

| Rank | Candidate | Interest score proposed | Narrative |
|---|---|---|---|
| 1 | PulseLens | 5 | Backend/data architecture and reproducible experimentation |
| 2 | Spree + Maxio fork contributions | 5 | Commercial Ruby ecosystem work, payments/data evolution |
| 3 | Adapter + Feedback Inbox | 5 | Reliable AI-assisted software delivery, traceable process |
| 4 | KubeTraffic | 5 | Ruby infrastructure diagnostics |
| 5 | SafeLog AI | 5 | Privacy-oriented AI and structured diagnostics |
| 6 | GoogleChromeLabs WebMCP PR | 5 | Agent execution reliability |
| 7 | Repo Drift Detector + Code Veil Analyzer + DiffRat (+ Diffstat) | 4 | Historical developer tooling and architecture signals |
| 8 | Durly | 4 | Native system integration with honest hardware constraints |
| 9 | Private experimental projects | 4 | Only after specific publication approval; otherwise omit |
| 10 | MeetXT | 3 | Local CLI and external transcription boundary |

Proposed groups: backend/data; platform/infrastructure; AI-assisted delivery; security/reliable AI; code quality/DX; independent experiments. No final IA or scope selection. Candidate playground demos: synthetic PulseLens event analytics, sample Kubernetes broken chain, sanitized synthetic SafeLog input, Git diff heuristics, workflow timeline. All require access, safety, cost and usability comparison against static alternatives; no live credentials or sensitive input.

## F. Credentials and community — owner reported

10xDevs completion and SafeLog AI Best Project distinction (CV), Google Data Analytics completion (career records), Jagiellonian University bachelor degree, Rails Girls/WebMuses coaching (CV). Original certificates, distinction documentation, dates and permissions not verified. AWS Solutions Architect Associate and Claude Certified Architect are targets/options only, not earned credentials. Do not publish unverified awards as independently verified.

## G. Discovery gap update and next gates

- DG-03: partial artifact walkthrough; public PR authorship/status verified for selected rows, selected implementation and CI evidence inspected. Still need precise contribution/AI assistance attribution, employer claim review, full relevant diff review, licenses and media rights, credential proof, private project publication decisions. No need to audit all historical repos deeply unless dependent choices require it.
- DG-04: no LinkedIn analytics, name search, domain ownership/DNS, audience baseline or cross-channel consistency verified.
- DG-01/02: no evaluator sessions; no approved recruitment, consent, storage/access, retention/deletion or capacity plan. No collection authorized.
- DG-05/06/07/08/09: prior limitations, costs, comparative testing, closeout and owner decisions remain open.
- Source inventory was retrieved but not exhaustive code review. Original inventory count in chat was not independently reconciled; do not publish it. Public evidence only for public import; retain private provenance separately under owner-controlled access. No raw CV or private repository excerpts in public history.

Recommended next step: owner approves bounded non-sensitive audit record and explicitly decides what to defer. Import with existing workflow, source IDs, mappings and roadmap; keep P3 partial. Prepare evaluator pilot and readiness separately. P4 only after applicable gates and separate authorization. No final branding, architecture or MVP selected here.
