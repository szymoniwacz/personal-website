# P3 — Audience & Market Research

> Import note, 2026-12-04: imported under D-015 as a research record, not
> approval to publish website claims or execute embedded next-step instructions.
> [Import provenance and canonical source mapping](p3-research-index.md) govern
> the local IDs below. Statements about inspected artifacts and indexed excerpts
> describe the supplied research, not a fresh verification during import.
> Owner responses/ratings remain canonical; P3 is partial and P4 unauthorized.

Date: 2026-12-04. Status: bounded secondary research; not direct audience validation, final positioning, or P3 closeout. Prepared for owner review. No participant recruitment, private data collection, or website implementation performed.

## Method and evidence boundaries

Purposive desk review of hiring literature, company career frameworks and employer job descriptions. The preceding conversation identified 12 job descriptions; the verified subset below is deliberately narrower and uses only retrievable indexed excerpts. No systematic market sampling, frequency estimates, full-text review claim, availability guarantee, or causal estimate of portfolio effectiveness. Source IDs here are local AM identifiers; reconcile with repository source/evidence registry on import rather than invent canonical IDs. Map to Q009–Q024, Q039, Q045, Q065–Q072, Q121–Q134, Q146–Q176 and DG-01/03/07/08/09. Existing HYP-005–008 remain untested.

## Source register (rechecked 2026-12-04)

| ID | Source and locator | Access and supported observation | Limitation |
|---|---|---|---|
| AM-S01 | Marlow & Dabbish, Activity Traces and Signals in Software Developer Recruitment and Hiring, CSCW 2013, pp. 145–156. https://researchr.org/publication/MarlowD13 ; https://www.cs.cmu.edu/~xia/resources/Documents/Marlow-cscw13.pdf#page=4 | Bibliographic record and indexed excerpt: accepted contributions can be perceived as evidence of community acceptance and contribution quality. | Historical qualitative context; no current hiring prevalence, predictive validity or site-specific inference. Full PDF not reviewed in this pass. |
| AM-S02 | Holloway, Prior Work Assessment, https://www.holloway.com/g/technical-recruiting-hiring/sections/prior-work-assessment | Indexed excerpt: relevance and review effort are important limits of prior-work assessment. | Practitioner guidance, not controlled outcome data. |
| AM-S03 | Holloway, LinkedIn, GitHub, and Personal Websites, https://www.holloway.com/g/technical-recruiting-hiring/sections/linkedin-github-and-personal-websites | Indexed excerpt: public code may be useful at early screening and for deeper discussion later. | Same publisher as AM-S02; not independent replication. |
| AM-S04 | GitLab Staff framework, https://handbook.gitlab.com/handbook/engineering/careers/matrix/staff/ | Indexed excerpt: Staff responsibility can be team-level technical leadership over domains. | Employer-specific leveling; not universal cross-team requirement. |
| AM-S05 | Monzo backend framework, https://github.com/monzo/progression-framework/blob/master/frameworks/engineering/backend.md | Indexed excerpt: ambiguous problems, feedback, decision rationale, trade-offs and incremental delivery. | Framework version/current adoption not established. |
| AM-S06 | Reedsy Senior Ruby Engineer, https://jobs.ashbyhq.com/reedsy/dddc07fe-86a8-4a32-9bfa-b0625aebbd3f | Indexed excerpt: at least five years of production Rails. | Job advertisement, not hiring behavior. |
| AM-S07 | Apaleo Staff Backend Engineer – Platform, https://job-boards.greenhouse.io/apaleo/jobs/7728123003 | Indexed excerpt: backend experience including staff or technical leadership. | Employer-specific; does not establish candidate qualification. |
| AM-S08 | OLX Staff Backend Software Engineer, https://jobs.eu.lever.co/olx/c405a50c-8236-406f-b7d1-b3160f7c2644 | Indexed excerpt: agent context design, repo structure, instructions, memory and tool access; contribution to organizational AI practices. | One employer; not evidence of market-wide demand. |
| AM-S09 | Mergify Staff Software Engineer, https://mergify.com/careers/staff-software-engineer | Indexed excerpt: AI-assisted engineering and production experience; careers listing describes collaboration with CTO on core platform. | France-only listing per careers index; used for role signals, not application eligibility. |
| AM-S10 | Apaleo Senior Backend Engineer – Platform, https://job-boards.greenhouse.io/apaleo/jobs/8034435003 | Indexed excerpt: significant technical ownership from ambiguity to completion. | Same employer as AM-S07, not independent market sample. |

Earlier candidate sources (Mining Technical Roles, Visual Resume, Evaluating Software Developers via Code Analysis, Evidence-Based Tech Hiring, Dropbox framework) not independently rechecked here; do not cite as established findings without exact bibliographic and content verification. Earlier job sample also included OpenProject, Salve.Inno, Sowelo, Stream, Ashby, n8n, TTMS and Akamai; their requirements are not coded as verified in this bounded record. Publication dates and vacancy status were not established for all postings.

## Findings and candidate implications

| ID | Evidence | Candidate implication (not requirement) |
|---|---|---|
| AM-E01 | AM-S01–03: public prior work can supplement screening, but interpretation requires relevance and effort. | Curate a small number of accessible, relevant examples; direct links to merged PRs and code; offer optional depth rather than requiring a full repository review. |
| AM-E02 | AM-S04–05, S07, S10: scope, judgment and responsibility matter, with differing level definitions. | Describe decisions, constraints, individual contribution, outcomes and collaboration; do not equate years or personal projects with Staff-level organizational impact. |
| AM-E03 | AM-S06: production Rails is a stated requirement in one relevant job. | Make Ruby/Rails and commercial backend experience discoverable without implying Ruby-only identity. |
| AM-E04 | AM-S08–09: some employers explicitly value AI-assisted engineering. | Show bounded agent workflows, validation and human review as supporting engineering evidence; avoid claims of productivity gains without measured data. |

## Candidate audience task map

Owner priorities from Q009–Q016: recruiters, hiring managers and technical leaders/CTOs 5/5; engineers 4/5; potential clients and personal visitors 3/5. These are owner priorities, not audience ratings.

| Audience | Hypothesized task | Candidate evidence path | Unknown |
|---|---|---|---|
| Recruiter | Check role fit and contact | Identity, specialization, experience, CV, contact | Actual screening sequence, time, language and channel |
| Hiring manager | Evaluate ownership and relevant outcomes | Experience, case studies, responsibility, trade-offs | Decision criteria, confidence and relevance |
| Technical leader | Inspect depth and engineering judgment | Architecture, code, tests, benchmark methods, merged PRs | Which artifacts are useful; effort and trust |
| Engineer/peer | Learn or evaluate technical approach | Technical notes, open source, optional demos | Discovery and repeat-use behavior |
| Client/personal visitor | Understand fit or identity | Appropriate services/contact or approved personal content | Actual demand and boundaries |

The earlier 1–5 audience needs matrix and navigation paths are analyst hypotheses, not measured scores or selected information architecture. No numerical audience importance or timing claim is adopted.

## Role signals and evidence mapping

| Signal | Candidate evidence from portfolio audit | Remaining limitation |
|---|---|---|
| Production Rails and backend | Owner CV; Spree merged PRs; PulseLens and SafeLog AI | Employment claims and individual scope require owner review; personal code is not production evidence |
| Architecture and data | PulseLens storage boundary, Spree multi-store and bigint changes | No general scale or organizational impact inference |
| Reliability and security | SafeLog AI validator, Spree fixes, selected CI | Not a security audit or production reliability measurement |
| AI-assisted delivery | Public adapter and Feedback Inbox issue/PR trail; WebMCP PR | No measured time savings or proof of organizational adoption |
| Platform | KubeTraffic configuration trace | No observed live cluster test or CI run in audit |
| Leadership and business impact | CV-described RFC, planning and mentoring | Attribution, outcomes and permissions remain unverified |

Candidate brand themes for P4 review only: backend, architecture, reliability, AI-assisted engineering, technical leadership, open source. No final headline or level selected.

## Recommendations carried forward (analyst proposals)

AR-01 clear professional identity; AR-02 direct evidence links; AR-03 technical case studies; AR-04 individual/team attribution; AR-05 curated external contributions; AR-06 decision rationale and alternatives; AR-07 accessible CV/contact; AR-08 optional demos; AR-09 approved personal identity; AR-10 optional evidence explorer. Earlier proposed priorities 5/5 for AR-01–07, 4/5 for AR-08–09, 3/5 for AR-10 are analyst judgments, not approved requirements. Compare simpler alternatives, effort, accessibility and privacy before selection.

## Direct research preparation (proposal only)

Essential plan: two to three evaluator sessions including pilot, preferably one recruiter and one technical decision-maker, with hiring-manager coverage where possible. Convenience sample; no saturation or representativeness claim. Ask participants to recall a recent evaluation task, then use neutral tasks on consented public artifacts: identify likely role fit, locate evidence of a relevant technical decision, identify contribution and limitations, locate contact. Compare short overview with deeper evidence paths when prototypes exist. Observe task completion, misinterpretations, evidence consulted, uncertainty and effort; no leading questions. Record negative and inconclusive results. Before collection agree recruitment, voluntary consent, private storage/access, retention/deletion, accommodation, time/budget, analysis and stopping rules. Do not recruit or collect under this handoff. No identifiable participant notes in public Git.

## P3 gate assessment / proposed deferral

- All 24 sections screened and owner responses imported: met for prior documentation pass (PR #5).
- Owner artifact walkthrough: partial desk audit of selected CV/repositories/PRs/CI, not a complete owner walkthrough; permissions, attribution, certificates and business outcomes remain open (DG-03).
- Direct task evidence: absent; explicitly unresolved (DG-01). Secondary research is not a substitute.
- Recruitment/privacy readiness and capacity: unresolved (DG-02/07). No collection authorized.
- Unsupported achievements: exclude from public content until supported and approved. No final claim approval implied.
- Earlier P1/P2 gaps and hypothesis tests remain open (DG-05/06/08).
- Owner acceptance of specific deferrals and phase closeout: pending (DG-09). Do not mark P3 completed or begin P4 automatically. If owner approves bounded closeout, check plan compatibility and retain blocked dependent decisions; a deferral is not empirical validation.

Suggested next action: import sanitized records after owner review, then explicitly decide whether to prepare and run the evaluator pilot or defer it with named conditions. P4 requires separate authorization. No repository changes made by this document.
