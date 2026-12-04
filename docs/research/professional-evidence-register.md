# P3 — Professional Evidence Register

> Evidence follow-up — [SRC-103 update](#research-validation-evidence-update-2026-12-04)
> adds narrow PE-027 distribution and PE-034 organizer-listing support only.
> Historical rows below retain their original evidence classes and reading scope.
>
> Current status — D-018–D-022 permit a reversible planning baseline through
> stage 12; empirical P3 remains partial and stage 13 is not authorized.
> [Current delegated update](#delegated-planning-cross-reference-2026-12-04) records choices,
> deferrals and remaining gates. The body below preserves the earlier import
> snapshot until that dated update; its no-P4/no-choice statements describe the
> earlier authority. No research finding, hypothesis or publication permission
> is upgraded by delegation.

> Import note, 2026-12-04: imported as SRC-096 under D-016 after privacy
> review. [Provenance and ID reconciliation](p3-research-index.md#professional-evidence-register-import-2026-12-04)
> distinguish the supplied review from this documentation import. PE-001–PE-035
> and OR-01–OR-09 remain local aliases; existing SRC/EVD IDs are unchanged.
> D-017 records category preparation approval only. Every claim still needs
> publication wording, accuracy, confidentiality and rights review. Embedded
> import instructions are historical source text, not additional authorization.
> No private underlying materials, public patches or benchmark reports were
> freshly inspected during import; no code, tests or benchmarks were rerun.

Version 1 — 2026-12-04. Essential discovery follow-up. Status: proposed research record, not approved website copy. Baseline: personal-website main `5d5dd5a` (PR #6). P3 remains partial; P4 is not authorized.

## 1. Purpose and evidence policy

This register complements, rather than replaces, [professional portfolio audit](professional-portfolio-audit.md), [source index](p3-research-index.md), [discovery gaps](discovery-gaps.md) and [evidence templates](evidence-templates.md). It connects professional claims to evidence for subsequent positioning, content strategy, case studies and validation. Relevant discovery questions: Q018–Q024, Q033–Q056, Q129–Q152, Q167–Q172. Dependencies: DG-03, DG-04, DG-08, DG-09; candidate narrative HYP-006 and case-study hypothesis HYP-008 remain untested.

Evidence classes are claim-specific, not skill ratings or an ordinal assessment of professional seniority:

- A: public attributable contribution (PR author metadata and bounded source inspection). Does not establish sole authorship or production impact.
- B: public artifact, implementation, documented measurement or test evidence. Does not establish individual authorship, production readiness or independent replication.
- C: owner-approved recruitment answer or CV claim. Useful first-person testimony, not independent corroboration. A draft answer not marked approved is weaker than an approved one.
- D: missing or insufficient evidence for the specific claim.

Keep distinct: achievements (actual events), contributions (attributable work), competencies (supported capabilities), practices (declared approaches), aspirations (desired future direction). PE IDs are local persistent claim aliases; no canonical EVD or SRC IDs are allocated by this draft. Reconcile with existing registers on import, without renumbering prior records. Evidence reviewed 2026-12-04 by ChatGPT; no tests or benchmarks rerun. No external outreach, participant data collection or new private research collection. Existing private career materials were consulted read-only at owner's request. No raw interviews, recruitment answers, personal contact data, compensation, recruiter feedback, private paths or identifiers are reproduced here.

Claim owner: website owner. All rows have pending claim-level publication wording and confidentiality/rights review. Unknown baseline, time window, individual/team/AI split and outcome magnitude must remain unknown unless explicitly documented below. Review at content selection and immediately before release; recheck mutable public links and artifact status. No approval of a job title, technology, page structure, metric, feature or case-study priority follows from this research.

## 2. Owner-approved preparation scope

On 2026-12-04 the owner explicitly accepted all nine categories for further content preparation, with none excluded: employment history and roles; former employer names; non-confidential commercial project descriptions; public GitHub projects; open-source contributions; AI use in software development; certificates and distinctions; education; community activity and mentoring. Every individual item still requires accuracy, confidentiality and publication-rights verification. This decision is not permission to publish confidential details, private repositories, employer artifacts, third-party information, or unsupported outcomes. Preserve the approval in the canonical decision ledger on reviewed import; do not allocate a decision number in advance.

## 3. Source scope and provenance

Existing public SRC identities are reused (see [source index](p3-research-index.md)). For private evidence, the following are descriptive aliases only, not public paths or links. Maintain exact private locators under owner control, not in public Git. A repeated claim across these records is not independent corroboration.

| Alias | Material reviewed | Authority and limitations |
|---|---|---|
| OR-01 | Owner-approved 38-question interview bank, 2026-10-13/14; question numbers referenced below | First-person accounts and general technical answers; distinguish actual examples from hypothetical practices. |
| OR-02 | Approved technical follow-up answers, 2026-10-14 | Knowledge and approach; not a record of every example having been implemented. |
| OR-03 | Complex project leadership and AI workflow application answers prepared in November | Described project contributions and workflow; no independent outcome verification. |
| OR-04 | Four owner-approved application answers, 2026-11-12, not submitted | Explicitly distinguishes departure before later feature release; privacy/AI and leadership examples. |
| OR-05 | Submitted general application, 2026-10-26 | Owner-reported skills and experience; not third-party validation. |
| OR-06 | Owner-approved application answer, 2026-10-22, submission not confirmed | Spree shipment and WebMCP contributions, technical challenges; compare with actual diffs. |
| OR-07 | Tailored fullstack CV, 2026-12-02 preparation | Employment history, technology and project descriptions; self-reported, not an employment verification. |
| OR-08 | Earlier portfolio audit SRC-044, including owner CV and career direction | Previously imported bounded synthesis; exact private sources withheld. |
| OR-09 | Screening preparation for a Staff Fullstack role | Candidate positioning and risk notes; preparation suggestions are not achievements. |

## 4. Public contribution evidence

The five selected PRs below were inspected through GitHub changed-file patches on 2026-12-04, in addition to earlier author/merge metadata review in SRC-044. Review was bounded to returned patches or excerpts, not a complete execution or security audit. PR submission is attributable; exact division of work and AI assistance is unknown. All publication wording remains proposed. No business or adoption figures established.

| Claim | Source | Observed contribution | Limits / next verification |
|---|---|---|---|
| PE-001 | SRC-047, Spree #11182 | Two Rails migrations changing integer reference/ID columns to bigint in core and API, including OAuth references. | Not a verified zero-downtime production migration; examine lock/backfill constraints before making operational claims. Related extension migrations are leads, not proof of coordination responsibility. |
| PE-002 | SRC-048, Spree #11155 | Adds store association to store credit, backfills store_id, propagates store/currency through order, checkout and reimbursement, adds/adapts tests. | Partial patch review; does not establish full multi-store architecture ownership or complete tenant isolation. |
| PE-003 | SRC-049, Spree #11000 | Storefront credit-card collection scoped to current user, with regression test covering administrator access. | Narrow authorization correction; not a comprehensive security audit. |
| PE-004 | SRC-055, Maxio Active Merchant fork #77 | Adds Braintree 3DS information retrieval by payment-method nonce, handles NotFoundError, adds valid/invalid nonce remote tests. | Fork contribution, not upstream Active Merchant merge; not proof of all gateway integrations or production execution. |
| PE-005 | SRC-057, GoogleChromeLabs WebMCP #82 | Persists completed tool activity, drains logs to prevent duplication, handles stop checkpoint and summary behavior; changes prompt API history/stop-on-tool-call handling and adds tests. | Bounded patch inspection; no tests rerun, not a universal guarantee against agent side effects. |
| PE-006 | SRC-051, Spree #10541; OR-06 | Candidate contribution: splitting order items into shipments by stock location; owner describes inventory transfers, consistency, API and test work. | Earlier metadata/search review only; verify full patch before asserting specific implementation and edge cases. |
| PE-007 | SRC-050, SRC-052–054, SRC-056; SRC-044 section B | Additional candidate PRs: product/property index, store-credit balance, payment display, Quick Pay subscriptions, PaymentExpress scrubbing. | Search title/status evidence; do not promote to inspected implementation without reviewing diff. |

## 5. Commercial achievement records

All statements here are owner reports unless a public source is specifically linked. The same event is not counted twice when repeated in recruitment answers. Dates are employment periods in SRC-044/OR-07; event dates are unknown unless noted. Exact customer, private code, technical secrets, contract information, third-party personal information and unverified scale are excluded. Review each description for employer confidentiality before website use.

| Claim | Problem and individual contribution | Reported outcome / technical judgment | Evidence and remaining gap |
|---|---|---|---|
| PE-008 — IT Glue external password sharing | Led technical work; helped prepare PRD, clarified requirements with product/engineering, drafted RFC, planned and assigned tasks, contributed code/reviews. Balanced account-free external access and sender control. | Feature subsequently released to customers. Owner left before release; do not claim personal production launch or post-release ownership. | C: OR-01 Q3/4/36, OR-03/04/07. Confirm exact approved public description; no team size, adoption, quantified result, confidential implementation or launch date. |
| PE-009 — IT Glue SQL performance | Investigated customer-reported slow page using integration data; rewrote SQL, used database functions and added indexes. Supported MySQL and PostgreSQL. Tested database-specific branching. | Reported faster page; retained simpler cross-database implementation because additional gain was small relative to complexity. | C: OR-01 Q23/31, OR-07. One event; before/after timings, execution plans, date and customer scale unknown. Do not invent numerical benefit. |
| PE-010 — IT Glue Microsoft synchronization | Investigated logs and rate-limit failures; implemented Retry-After-based retries, exponential backoff fallback and improved synchronization logging. | Reported more stable synchronization, fewer errors and clearer diagnostics. | C: OR-01 Q34/35. One event, not two. Error-rate change, retry policy details, specific API and rollout unknown. Avoid unsupported idempotency guarantee. |
| PE-011 — Chargify 3DS | Worked on integrations across payment gateways and existing recurring-payment flows; considered backward compatibility and payment-security requirements. | Extended 3DS functionality; no verified conversion, revenue, certification or compliance outcome. | C: OR-01 Q8/32, OR-07; A for narrower PE-004. Do not equate public fork change with entire project or GDPR compliance. |
| PE-012 — collaborative technical leadership | During password-sharing work, compared competing approaches and accepted another developer's proposal after discussing long-term benefits. | Team selected that approach; demonstrates collaborative decision-making rather than sole design ownership. | C: OR-01 Q16; part of PE-008, not a second delivered feature. Specific competing designs not recorded. |
| PE-013 — mentoring at IT Glue | Helped developers reason through problems and alternatives, shared knowledge through review and discussion. | Reported support for independent decision-making; no measured mentoring outcome. | C: OR-01 Q10/24. No mentee names or performance claims. |
| PE-014 — production Python Lambda | Worked on an existing AWS Lambda function in Python, used documentation and tested changes. | Reported successful changes to a production function. | C: OR-01 Q17/20. Conflicting wording: built vs modified. Prefer bounded development/maintenance claim until clarified. Employer, specific feature, deployment responsibility unknown. |
| PE-015 — Spark Solutions technical leadership | Led backend implementation, decisions and planning across Rails eCommerce work including promotions/checkout; reviewed code, mentored and supported problem-solving. | Role-level contribution, no discrete independently verified leadership outcome. | C: OR-07/09; public Spree PRs corroborate selected engineering work, not leadership scope. Team size, cross-team authority, specific decisions and results unknown. |
| PE-016 — Spark Solutions senior engineering | Built REST APIs and React interfaces; worked on payment display, outstanding balance and multi-store store credit. | Public contribution evidence for selected fixes and data model changes. | C: OR-07; A: PE-002; title/metadata PE-007. Do not assume every project task is solely authored. |
| PE-017 — InPost logistics | Built applications supporting parcel locker/logistics operations and features for a parcel lookup application integrated with core logistics. | Role-level contribution to operational workflows. | C: OR-07/08. Kafka, Elasticsearch, Redis, Docker, Kubernetes listed in stack, not evidence of designing the whole infrastructure. Specific feature/outcome unknown. |
| PE-018 — FAL/AFS product evolution | Helped build initial eCommerce backend at FAL, then expanded same platform at AFS. | Reported continuity across roles. | C: OR-07/08. No ownership of entire platform or exact business outcomes established. |
| PE-019 — frontend engineering | React interfaces; reported interface design, page-loading improvement, fewer unnecessary API calls and rendering optimization. Earlier Backbone.js work. | Qualitative CV claim, no specific measured case recovered. | C: OR-07. Do not infer UX research, design-system ownership, or commercial performance metrics. |
| PE-020 — production delivery and observability | REST, webhooks, background jobs, database migrations, CloudWatch/New Relic diagnostics, reviewed and tested changes. | Role-level operational experience. | C: OR-07/08. No SRE/on-call leadership, uptime guarantee or cloud architecture ownership established. |

### Employment continuity

Use SRC-044 section A as the canonical research chronology. OR-07 corroborates the same owner-reported roles: Black Label (2009–2012), X8 (2012–2013), FAL (2013–2014), AgreeYa (2014), AFS (2014–2016), InPost (2016–2018), Chargify (2018–2020), Spark Solutions Senior then Tech Lead (2020–2024), professional development (2024), Kaseya (2024–2026), independent projects from April 2026. Preserve exact months from SRC-044. Use “working with Ruby on Rails since 2009” rather than claiming 17+ uninterrupted years of commercial employment; the calendar interval includes gaps. No employment history verification was performed. Independent-project start date is CV-reported, not proof of employment or client engagement.

## 6. Independent projects and measurable evidence

Public projects establish artifact existence and selected engineering choices, not sole authorship. Confirm owner versus agent contribution and rights for each before first-person website claims. Existing repository evidence, maturity and constraints remain in SRC-044.

| Claim | Project / source | Candidate contribution or evidence | Limits |
|---|---|---|---|
| PE-021 | PulseLens, SRC-058 | Rails/PostgreSQL metadata and ClickHouse event analytics; authenticated ingestion, typed queries, exact aggregation, dashboard and integration tests. OR-07 describes choosing synchronous ingestion and standard HTTP library to avoid extra dependency. | B for artifacts, C for design rationale and one-day delivery assertion. Not production adoption or scalability proof. |
| PE-022 | PulseLens benchmark, SRC-058 nested JSON locators | Two documented environments, synthetic million-event dataset, five repeats per query and matching date-only result hashes. See numerical record below. | B, existing reports inspected, not independently rerun. |
| PE-023 | SafeLog AI, SRC-059; OR-04/07 | Privacy-oriented log intake, documented in-memory redaction before provider, structured hypotheses, malformed-response checks. | B/C; no security certification, full redaction audit or model factual-quality guarantee. Product CI remains unresolved; observed main runs include skipped Fly deployments, not evidence of successful deploy. |
| PE-024 | Public AI workflow adapter and Feedback Inbox, SRC-060/061; OR-03/07 | Reusable agent instructions, scoped goals, acceptance criteria, tests, human review and conditional automation; public example of persistence across process restart. | B/C. Private workflow internals excluded. No productivity improvement or complete autonomous delivery proven. |
| PE-025 | Agent orchestration practice, OR-03 | Owner reports changing workflow to coordinate issue creation after overlapping automation runs created duplicates. | C. Private mechanism not independently verified here; omit implementation details unless separately cleared. |
| PE-026 | KubeTraffic, SRC-062 | Configuration-oriented trace through ingress, service, endpoints and pods; structured findings. | B; not a packet trace, live reachability proof or published gem. |
| PE-027 | Repo Drift Detector, Code Veil, DiffRat, SRC-063–065 | Deterministic heuristics and optional AI assistance for maintainability/review triage. | B; heuristics are not verified predictors; historical artifacts and tests/CI of bounded scope. |
| PE-028 | Durly, SRC-066 | Swift native battery monitoring, diagnostics and constrained hardware support. | B/C; no charge-control claim or Linux CI as hardware proof. |
| PE-029 | Other public projects, SRC-067–072 | Secondary examples of CLI, transcription, support triage, benchmarking and synthetic system tools. | B, README-level or earlier bounded evidence; do not promote to mature production products. |

### PE-022: additional direct report inspection

Accessed 2026-12-04:
- https://github.com/szymoniwacz/pulselens/blob/main/docs/benchmarks/local-2026-11-25.json
- https://github.com/szymoniwacz/pulselens/blob/main/docs/benchmarks/ci-45692040400.json

Both reports dated 2026-11-25 show 666,666 + 333,334 events, 256 users per application, November 2026 UTC range, Ruby 3.4.13, Rails 8.1.4.1, PostgreSQL 17.12 and ClickHouse 26.8.46.6. Local seed provenance operator-declared; CI generated in process. Application IDs differ. Date-only shape selects the larger application; same date-only result hash `2296ae2efc1905e9436f9ca09b89edf6364eb857d69e9ab623461072587ce58f` is recorded in both reports. Five server_seconds samples per query; median below computed from displayed samples, milliseconds rounded to two decimals. Local environment Intel macOS with 8 Docker CPUs, CI Linux with 4 Docker CPUs. Different commits and environments; not controlled hardware or optimization comparison.

| Date-only query | Local median ms | CI median ms |
|---|---:|---:|
| Total events and exact unique users | 27.18 | 31.73 |
| Daily aggregation | 35.89 | 38.88 |
| Top event names | 22.09 | 15.94 |

No cold-cache claim: dataset verification precedes sampling; no flush or restart. Server timings exclude Rails rendering. No P95/P99, production SLA, HTTP application throughput or performance gain inferred. Earlier documented local generation + synchronous insertion time (28.957 s) is a different measurement, not these queries. This pass inspected returned report portions; dimension-filter sample series and full raw-result hashes were not exhaustively audited. Recheck exact immutable report revisions and rerun if a future case study needs independently reproduced numbers.

## 7. Competency register

Use evidence class to indicate source type, not proficiency rating. Technology appearing in a stack is weaker than a specific demonstrated action. Do not claim expert proficiency automatically.

| Competency | Supporting claims | Evidence and boundary |
|---|---|---|
| Ruby/Rails backend | PE-001–004, PE-016, PE-021 | A/B/C; primary commercial language since 2009. |
| SQL, data modeling, migrations | PE-001/002/009/020/021 | A/B/C; exact outcomes and zero-downtime scope unverified. |
| PostgreSQL/MySQL | PE-009/021 | B/C; cross-database commercial story. |
| ClickHouse and analytics | PE-021/022 | B; independent project only. |
| Payments and billing | PE-002/004/007/011/016 | A/C; recurring billing, gateway integration, 3DS, store credit. |
| API design and integration | PE-004/010/011/016/017/020 | A/C; REST/webhooks, external systems. |
| Reliability and async processing | PE-005/010/020 | A/C; retry/backoff, Sidekiq and background jobs. Kafka stack in PE-017, no claim of Kafka architecture ownership. |
| Security engineering | PE-003/008/023 | A/B/C; scoped access/privacy work, not certification or generalized guarantee. |
| Automated tests and code review | PE-002–005/008/015/024 | A/B/C; specific test changes and owner-reported review practice. |
| Product engineering and requirements | PE-008/009/015 | C; PRD/RFC, product collaboration, practical trade-offs. |
| System design and architecture | PE-001/002/008/009/021 | A/B/C; scoped design contributions, not enterprise-wide ownership. |
| Technical leadership and mentoring | PE-008/012/013/015 | C; concrete first-person stories; no people-management or Staff title assumed. |
| Performance engineering | PE-009/019/022 | B/C; documented synthetic measurements and qualitative commercial outcomes. |
| Cloud/infrastructure | PE-014/017/020/026 | B/C; AWS Lambda production changes, AWS/Docker/Kubernetes stack, personal configuration tooling. No platform ownership inferred. |
| Frontend | PE-005/016/019 | A/C; TypeScript contribution and React experience; earlier Backbone.js. |
| Python | PE-014/027 | B/C; limited production example and personal tools, not extensive commercial backend specialization. |
| Swift | PE-028 | B; personal project, bounded hardware. |
| CI/CD and developer experience | PE-024/025/027 | B/C; public adapter and tools, owner-reported orchestration work. |
| Applied AI / LLM integration | PE-005/023–025 | A/B/C; agent workflow and practical application integration, not ML research or commercial LLM product scale. |
| Business impact at quantified scale | PE-008–011/015/017 | D for numerical claims; qualitative outcomes only. |
| Cross-organization leadership | PE-008/015 | D for organization-wide authority; C for scoped technical leadership. |

## 8. Engineering practices and identity (candidate narrative inputs)

These are interpretations of repeated owner-approved answers OR-01 Q9–12, Q14–16, Q18–28, Q33/37/38 and OR-02/03/04. Concrete supporting events are separated from declared principles. Proposed labels are not approved brand language.

| Practice | Supporting experience | Boundary |
|---|---|---|
| Product-first engineering | PE-008/009; understand user problem before implementation | No independent product outcome study. |
| Pragmatic simplicity | PE-009; discard complexity when measured benefit is marginal | Not a universal rule against optimization. |
| Evidence-based judgment | PE-009/022; compare alternatives and measurements | Historical, bounded evidence. |
| Security by design | PE-003/008/023; access boundaries and sensitive inputs | No general security guarantee. |
| Human accountability in AI-assisted work | PE-024/025; scope, review, tests and explicit authorization | Self-reported workflow plus selected public artifacts; no productivity metric. |
| Collaborative leadership | PE-012/013/015 | No direct colleague testimony or team impact metric. |
| Maintainability and operational reliability | PE-010/020/027 | Distinguish implemented events from general technical knowledge. |
| Learning through experimentation | PE-014/021/028 | Do not imply equal proficiency across languages. |
| Communication and independence | OR-01 Q14/15/22/25; asynchronous documentation in OR-07 | Declared approach; no independent communication assessment. |

Declared knowledge of expand/contract migrations, batched resumable backfills, locking, deadlocks, indexes, query plans, N+1 and eager loading belongs in a knowledge/practice register (OR-01 Q33/38 and OR-02), not a list of independently evidenced accomplishments. Security principles such as least necessary access and safe logging similarly do not establish implementation of every technique.

Career aspiration: Senior Backend toward Staff and Software Architect, with strong Ruby foundation, architecture/reliability and applied AI interest. This is OR-08 direction input, not a P4 positioning decision or previously held title. No professional Go experience was claimed in OR-01 Q17; don't claim it. Do not conflate basic SEO/AEO and model selection with advanced expertise.

## 9. Credentials and community

| Claim | Source | Status / next check |
|---|---|---|
| PE-030 | 10xDevs course certificate, OR-07/08 | C; original credential and permitted display not verified. |
| PE-031 | SafeLog AI Best Project distinction, OR-07/08 | C; award wording, organizer confirmation and rights unknown. |
| PE-032 | Google Data Analytics completion, OR-08 | C; credential verification pending. |
| PE-033 | Jagiellonian University bachelor's degree in Electronic Information Processing, 2007–2011, OR-07/08 | C; official credential not inspected. |
| PE-034 | Rails Girls and WebMuses coaching, OR-07/08 | C in this pass; seek event evidence, dates and permissions. |
| PE-035 | AWS Solutions Architect Associate / Claude Certified Architect | Aspirations/options only; no earned certification claim. |

## 10. Candidate case-study selection for later phases

Analyst-proposed sequence for evidence development, not owner preference, requirements, ranking of skill or a final content architecture. Compare against evaluator needs and publishing constraints in later phases.

| Candidate cluster | Claims | Why develop | Unresolved before public copy |
|---|---|---|---|
| Backend architecture and performance | PE-009/021/022 | Commercial judgment plus measurable independent experiment | Confirm confidentiality and exact role; distinguish reported and synthetic results. |
| Technical leadership and secure product delivery | PE-008/012/013 | Product-to-engineering ownership and collaboration | Release timing, wording, role, rights; no invented impact. |
| Integration reliability | PE-010 | Actual debugging, rate limits and recovery behavior | Employer clearance; no unverified numbers. |
| Payments and eCommerce | PE-002/004/006/011/016 | Commercial domain depth plus public contributions | Full shipment patch review; avoid sole ownership and compliance claims. |
| Database evolution and access control | PE-001/003 | Verifiable code changes and regression scope | Explain alternatives and exact limitations; no downtime claim. |
| AI engineering and developer workflows | PE-005/023–025/027 | Recent agent reliability and practical engineering controls | Individual/AI attribution, private boundaries, no productivity guarantee. |
| Infrastructure and native experiments | PE-026/028 | Cross-stack adaptability | Hardware/runtime tests, maturity labels. |
| Earlier commercial experience | PE-015/017/018/019 | Long-lived products, role breadth | Specific examples and rights; avoid generic expanded claims. |

## 11. Contradictions, unsupported claims and publication queue

| Issue | Handling |
|---|---|
| Released external password sharing vs personally launched | OR-04 explicitly says departure preceded release. Preserve distinction. |
| Built vs modified Python Lambda | OR-01 Q17 vs Q20. Use worked on existing production Lambda; no creation-from-scratch claim. |
| 17+ years commercial vs gaps | Use since 2009; do not treat calendar span as uninterrupted paid work. |
| Microsoft synchronization examples | OR-01 Q34/35 refer to one event. Deduplicate. |
| SQL performance examples | OR-01 Q23/31 refer to one event. Deduplicate. |
| Owner-approved but unsent answers | OR-04/06 are prepared answers, not submitted or externally accepted records. |
| Commercial release and adoption | No usage, revenue, team size, impact percentages or exact improvement figures supplied. Omit. |
| AI assistance and code authorship | Repository ownership/PR authorship is not sole authorship of code. Capture specific individual decisions, review, testing and AI role for chosen cases. |
| Secure product details | Retain only non-confidential summary. Do not reveal private employer artifacts, raw answers, customer identifiers or unpublished designs. |
| Private projects | Exclude names, links, screenshots and code unless individually approved; not required for initial portfolio. |
| Certificates and community | Verify claims and use of marks/assets individually; do not publish originals containing identifiers unnecessarily. |
| Public code and assets | Link to public sources; check licenses, attribution, screenshot rights and third-party material before reuse. |

## 12. Discovery status and next actions

DG-03 is further investigated, not closed: 35 local claim aliases, existing public evidence cross-referenced, five PR patch sets sampled, two benchmark report portions inspected, selected approved recruitment responses reviewed. This does not constitute a complete owner walkthrough, independent employment verification, exhaustive diff audit, legal/rights review or proof of outcome metrics. Source selection was purposive: approved interview bank and relevant application materials, not every prior conversation or transcript. No raw recruitment content should be imported. A short owner review should address only material unresolved items, not repeat previously answered questions.

DG-04: no new domain ownership, name-search, profile analytics or cross-channel consistency verification. DG-01/02: direct audience research and actual privacy/recruitment readiness remain absent. DG-05/06: prior bounded limitations remain. DG-07/08: costs, capacity and comparative validation remain unresolved. DG-09: no full phase closeout or deferral approved. No HYP status changed.

Import instructions: preserve existing SRC-001–095 and decisions; assign any new canonical source/evidence references only after checking current registers. Record the owner's explicit category preparation approval separately from per-claim publication permissions. Add links from P3 index and synthesis, update dated DG-03 evidence status, preserve all other gaps and gates. Before committing to the public repository, review this summary for employer confidentiality and private-source disclosure. Use a scoped reviewed PR, not direct main push. No merge or P4 authorization implied. The final claim wording is still unapproved.

## Delegated planning cross-reference 2026-12-04

D-018–D-021 now select [candidate content treatment](../planning/preimplementation-blueprint.md#9-content-strategy)
using the existing PE/SRC aliases. Earlier P4/no-selection statements describe
this register's original import scope. No PE class, OR alias, evidence limitation,
owner rating or professional claim changes. D-017's nine preparation categories
are preserved; candidate priority does not approve accuracy, individual/team/AI
attribution, confidentiality, wording, rights, a title or a public asset. This
includes public Git. DG-03 and VAL-008 remain gates; there is no fresh artifact,
private-source or outcome verification in this planning import.

## Research validation evidence update 2026-12-04

D-023 imports [SRC-103](../planning/research-validation-addendum.md); original PE
rows above remain the prior snapshot. Current support for two subclaims is narrower
than upgrading an entire grouped row. No raw recruitment materials, private sources,
new career outcomes or other credentials were independently inspected on import.

| Claim / new sources | Narrow additional support | Remaining limitations and publication gate |
|---|---|---|
| PE-027 / SRC-107, existing SRC-065 | PyPI indexed excerpts identify DiffRat distribution and version 1.1.2 release/files. Distribution evidence supplements class B artifact evidence. | Direct project-page access failed on import; indexed scope only, refresh status before publication. No downloads, adoption, sole authorship, predictive validity or installation/test proof. Other grouped tools are not upgraded. |
| PE-034 / SRC-104–106 | Organizer pages list Szymon Iwacz as coach at Rails Girls Kraków 19–20 April 2013, Kraków Youth 5 April 2014, Cieszyn 15–16 October 2016. Import pass read the dates and named coach entries. | Narrow organizer corroboration of those listings, not class A code-contribution evidence or a measured teaching/leadership outcome. WebMuses remains owner-reported C; no photo/logo rights granted. Accuracy, approved wording and rights still require review. |

PE-030/031/032 (10xDevs, SafeLog award, Google Data Analytics), WebMuses within
PE-034 and all other unverified claims remain omitted from public product content
until verified and cleared. D-017's nine preparation categories are unchanged;
no repeated owner request is needed merely to prepare synthetic fixtures. PE-033
education remains owner-reported and PE-035 certifications remain aspirations.
RV-01–RV-10 are generalized secondary scenarios from supplied analysis, not fresh
private-source review, direct evaluator evidence or proof that a website would
change an employer decision. No title, individual/team/AI split or publication
permission is inferred. VAL-008 applies before any public distribution, including
Git, even when a page is marked draft.
