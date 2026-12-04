# P3 — Extended discovery synthesis and feasibility research

> Import note, 2026-12-04: imported under D-015 as a research record, not
> approval to publish website claims or execute embedded next-step instructions.
> [Import provenance and canonical source mapping](p3-research-index.md) govern
> the local IDs below. Statements about inspected artifacts and indexed excerpts
> describe the supplied research, not a fresh verification during import.
> Owner responses/ratings remain canonical; P3 is partial and P4 unauthorized.

Date: 2026-12-04. Status: owner review pending; desk research only. No P4 authorization, final positioning, release scope, technology selection, expenditure, participant recruitment or publication approval. Companion documents: professional-portfolio-audit.md and audience-market-research.md. Existing canonical discovery-responses.md remains unchanged. This record distinguishes recommendations from observed evidence; do not allocate canonical SRC/EVD/REC identifiers until reconciled with the repository registry.

## 1. Synthesis of the extended research

| Workstream | Result / candidate direction | Evidence boundary |
|---|---|---|
| Professional experience and portfolio | Evidence-first presentation; backend, architecture, reliability, AI-assisted delivery and open source | Companion artifact audit: selected files, historical CI, owner CV; not a full code/security audit or employer verification |
| Audience and market | Quick professional summary, deeper case studies, direct evidence links | Companion secondary review; no participant task data or representative vacancy sample |
| Digital presence | Central independent site with consistent facts and links across public profiles | Earlier exploratory search snapshot; search rankings, domain control, profile completeness and traffic not established |
| Competitive positioning | Compare Ruby specialist, backend/architecture, AI-assisted engineering and engineering reliability narratives; backend-first is a candidate | Purposive comparator review, not evidence of uniqueness or conversion; prior comparisons not independently revalidated in this file |
| Portfolio presentation | Claim → evidence → verification → limitations; concise cards with optional detailed cases | Proposed information model, no measured evaluator preference |
| Interactive experience | Start comparison with accessible deterministic simulations; executable Ruby and live backend labs are later candidates | No runtime compatibility, safety, audience-value or load tests performed |
| Personal identity | Professional entry point with optional personal stories, photography, interests and notes | Owner preferences and analyst hypotheses, not permission to publish any particular asset or personal detail |
| Feasibility and sustainability | Static core, progressive enhancement, optional isolated services | Current provider documentation and design analysis, not a deployed proof of concept |

Earlier conversation research claims not explicitly supported by the companion records or the source register below remain exploratory and must not be promoted to verified findings. The earlier analyst rankings are not owner-approved priorities. Preserve all original owner ratings; no new final requirement is implied.

## 2. Architecture alternatives (Q073–080, Q097–120, Q177–184; DG-07/08)

| Model | Benefits | Tradeoffs / validation |
|---|---|---|
| Static HTML generated at build | Portable artifacts, low runtime exposure, easy cache/rollback | Rebuild for updates; verify preview, search, localization and demo usability |
| Static core + client islands + bounded services | Optional interactive experiences without making professional content dependent on them | More interfaces, bundle and service risks; test no-JS path, failure modes, caching and costs |
| Full server-rendered application | Integrated dynamic behavior, familiar Rails option | Runtime, database and patching overhead; justify only against real needs |

Provisional preference: compare the second model against the simpler first model in P5/P9; no framework/provider selected. Astro, static Ruby generators, and Rails remain candidates. Use versioned content, schema validation, deterministic builds, independent preview and rollback, and a documented exit path. Do not equate latest technology with automatic upgrades; evaluate maintenance and compatibility. No implementation authorized.

## 3. Hosting and cost scenarios (snapshot 2026-12-04)

| Provider | Documented boundary | Implication |
|---|---|---|
| Cloudflare Pages | Static requests free/unlimited; free file and build limits; dynamic requests use Workers quotas (FS01–02) | Strong static hosting candidate; do not infer unlimited compute |
| GitHub Pages | Restrictions on hosting businesses, e-commerce or commercial SaaS (FS03) | Verify intended use before selection |
| Netlify | Credit-based Free plan 300 monthly credits (FS04) | Model deploy, bandwidth, request and function usage against credits |
| Vercel | Hobby restricted to personal noncommercial use (FS05) | Confirm eligibility if freelance/commercial scope changes |
| VPS | No quoted price collected | Compare maintenance, patches, recovery, capacity and total cost later |

Cost model (PLN/month): annual domain expense/12 + hosting + external APIs + analytics/monitoring + other services; separately count owner time. Illustrative planning envelopes, not quotes or commitments: static free-tier core 0 hosting; bounded service scenario 50 PLN total service allowance; expanded labs 150 PLN allowance. Domain and labor excluded; no paid services approved. Actual domain renewal, account entitlements, taxes and conversion unknown. Estimate operating time using monthly content review 1h + dependency review 1h + link/CI triage 1h + per-article translation/review time; these are planning assumptions only. At budget exhaustion disable optional services, not essential professional content. No purchase or vendor selection.

## 4. Quality and operating model

Candidate quality reference: WCAG 2.2 AA (FS06), keyboard access, focus visibility, semantic headings, reflow, text alternatives, reduced-motion support, accessible error messages, demos with textual fallback. Automated checks supplement rather than replace manual assistive-technology and real-device testing. No conformance claim. Core Web Vitals reference at 75th percentile: LCP <=2.5s, INP <=200ms, CLS <=0.1 (FS07). Low traffic may prevent reliable field data; use lab tests as diagnostic proxies, not field compliance. Establish explicit device/network matrix and bundle budgets in requirements. Test slow connections, blocked JS, external outage, expired links, failed deploy and rollback.

Automation candidate: owner-approved publication allowlist; canonical facts from curated source, not direct mirroring of private career records; validation of content schema, dates, language variants, links, screenshots/rights and public/private boundaries; preview and human review before deployment. Scheduled GitHub metadata fetch at build time with conditional requests, caching, bounded retries and last-known-good data (FS08); no token shipped to browser. Record snapshot timestamps and avoid presenting stale status as current. Preserve human approval for claims, translation and publication. Use dependency checks, CI, backup/export and uptime checks; avoid implying these are currently implemented.

## 5. SEO, discoverability, privacy and optional AI

Use distinct URLs for genuinely localized pages and reciprocal hreflang, with a fallback where appropriate (FS09). Consider accurate Person/ProfilePage markup only where eligible (FS10). Sitemap, canonical links, descriptive metadata, social previews and Search Console are candidates; no promise of rankings, AI citation or traffic. Publish substantive answerable content instead of speculative AEO tricks. Verify domain ownership/DNS, current search baseline and actual editorial capacity separately.

Privacy: data inventory, purpose, legal basis, minimization, retention, access, processor review and deletion procedure before collection (FS11). No assumption that cookieless analytics automatically satisfies legal duties; Polish/EU applicability and ePrivacy/terminal-storage rules require separate review. Start with no tracking or minimal aggregate measurement; compare against actual need. Avoid logging contact data, CV access identifiers, raw prompts or uploaded logs without an approved purpose. Strip location metadata and verify image/code/font rights. Keep private repository details, internal employer artifacts and research participant data out of public Git.

AI assistant: optional read-only curated public corpus; no private data, action tools or secrets, no arbitrary execution, bounded inputs/outputs and budget, clear refusal for unsupported claims, source links, rate limits and abuse monitoring. RAG does not eliminate prompt injection (FS12); resource exhaustion must be addressed (FS13). Prefer static FAQ when adequate. Interactive labs: deterministic synthetic data and explicit simulation labels first; real code execution only after separate threat model, isolation, resource limits, cleanup, compatibility and accessibility tests. No production cluster connections. Neither the toy simulations nor CI establish safety or adoption.

## 6. Essential evaluator pilot — ready for owner review, not execution

DG-01/02/07/08: direct audience evidence is still missing. Follow the existing 2–3 session Essential scope including one pilot, not statistical inference or saturation. Purposive roles: recruiter, hiring manager or technical lead with recent software hiring experience; recruit across distinct contexts if feasible. No fabricated participants, answers or simulated interviews. GOV.UK guidance recommends larger typical rounds (FS14–16); this smaller scope is a pragmatic exploratory compromise, not equivalent evidence.

Proposed session: 25 minutes, voluntary; 5 min recent actual screening workflow, 12 min neutral tasks, 5 min comparison, 3 min debrief. Use a sanitized candidate material set: short professional summary, public PRs, public project cards, approved CV without unnecessary contacts. No confidential files or unapproved private project details. Compare overview + deeper links vs flat CV/repository list; counterbalance order where possible, record learning/order effects. Do not claim that preference proves hiring outcomes.

Neutral prompts: describe the last relevant hiring decision and what materials were consulted; find evidence of backend experience; determine what the candidate personally contributed to a project; locate an implementation or benchmark and identify its limits; find a contact route; describe what remains unclear or untrustworthy. Avoid telling participants which design is preferred. Record completion (independent / prompted / failed), observed route, misunderstandings, time as descriptive only, and voluntary comments. Never record actual hiring decisions about third-party candidates or their identifying details.

Hypothesis mapping: HYP-005 quick/deep navigation (failure to locate evidence contradicts); HYP-006 Ruby plus broader engineering (misclassification or inflated seniority contradicts); HYP-007 language value (actual language tasks and maintenance cost; do not assume bilingual benefit); HYP-008 authentic stories/demos (distraction, accessibility barrier or lack of useful understanding contradicts). Candidate threshold: any critical misunderstanding or failure on a core task triggers revision; repeated friction warrants follow-up, not statistical extrapolation. Report negative and inconclusive results; do not rank roles with such a small sample. Pilot first, revise neutral script once if needed, document change, stop after approved session count or earlier on privacy/safety issues.

### Readiness and privacy proposal (requires explicit owner approval)

- Recruitment by owner through voluntary professional contacts, without pressure or mass outreach; no contact is made by this research.
- Provide clear notice of purpose, activities, data collected, access, retention, withdrawal process, optional participation and no recruitment decision. Obtain informed agreement before taking notes; separately approve any recording (default none).
- Proposed storage: owner-controlled encrypted local directory outside repository/cloud synchronization; access owner only. Verify encryption, backup scope and deletion capability before collection. Separate minimal consent/contact record from coded notes. Pseudonymized notes can still be personal data.
- Proposed retention: delete identifiable notes and consent/contact records after 30 days from final session, subject to legal review and documented withdrawal handling; retain only non-identifying aggregate findings after reidentification review. No raw notes in public Git or AI services.
- Proposed capacity: max three 25-minute sessions, up to 3 hours preparation/analysis, no paid recruitment without new approval. Accommodation and language needs confirmed privately. No recording, no sensitive data, no mandatory answers. Stop if participant withdraws or confidential material appears.
- Owner must approve concrete storage, legal basis/notice, retention/deletion, capacity and recruitment before collection. This proposal is not that approval. UK guidance is methodological, not a determination of Polish law.

### Session record template (blank, private only)

Participant code / broad role / consent confirmed / date / language/access context / material version / order / task / observed behavior / completion / time / interpretation / alternative explanation / contradiction / follow-up / deletion date. Public report: aggregated non-identifying findings, source scope, limitations, no invented quotations.

## 7. P3 exit-gate reconciliation

| Gate | State after this package |
|---|---|
| All 24 questionnaire sections screened | Met in existing PR #5 |
| Owner questionnaire accepted | Met; ratings remain canonical |
| Artifact walkthrough | Partial: companion audit of CV and selected code/PR/CI; individual attribution, rights, credentials and claims open |
| Direct primary-audience tasks or explicitly unresolved | Unresolved; pilot plan prepared, no sessions |
| Unsupported achievements excluded | Preserve as candidates, omit unverified claims from publication |
| Collection readiness | Not met until explicit approval and actual storage/consent setup |
| Owner acceptance of gaps and closeout | Pending; user requested deeper research, not closeout approval |
| P4 | Not authorized |

DG-01/02 remain open; DG-03/04 partially investigated; DG-05/06 inherited literature/benchmark limitations remain; DG-07/08 feasibility hypotheses and resource estimates prepared, not validated; DG-09 closeout pending. No new canonical research IDs allocated. Do not mark P3 complete automatically. Owner may choose actual evaluator sessions or explicit bounded deferral under existing approved plan; preserve dependent validation gates in either case. Import only after owner approves non-sensitive content; no private project details or raw chat. Reconcile cross-references, source IDs, gaps and roadmap; do not overwrite approved responses, silently waive gates or start P4.

## 8. Source register — current supplementary desk research

Accessed as indexed official documentation excerpts on 2026-12-04, not full-text systematic review. Provider terms/quotas can change; recheck before deployment. Local FS IDs only.

- FS01 Cloudflare Pages limits — https://developers.cloudflare.com/pages/platform/limits/ — free-tier limits, file count.
- FS02 Cloudflare Pages Functions pricing — https://developers.cloudflare.com/pages/functions/pricing/ — static requests free/unlimited; functions use Workers quotas.
- FS03 GitHub Pages limits — https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits — commercial hosting constraints.
- FS04 Netlify credit plans — https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/ — 300 Free monthly credits.
- FS05 Vercel Hobby — https://vercel.com/docs/plans/hobby — noncommercial personal use.
- FS06 W3C WCAG 2.2 — https://www.w3.org/TR/WCAG22/ — normative accessibility reference, no conformance test here.
- FS07 Web Vitals — https://web.dev/articles/vitals — good thresholds and percentile method.
- FS08 GitHub REST API rate limits/best practices — https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api ; https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api — conditional requests and bounded retries.
- FS09 Google multilingual sites/localized versions — https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites ; https://developers.google.com/search/docs/specialty/international/localized-versions — language-specific URLs/hreflang.
- FS10 Google ProfilePage — https://developers.google.com/search/docs/appearance/structured-data/profile-page — eligibility and markup guidance.
- FS11 GDPR Article 5 — https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/ — minimization and storage limitation; no legal compliance assessment.
- FS12 OWASP Prompt Injection — https://genai.owasp.org/llm2026/llm012026-prompt-injection/ — limits of prompt-based protection.
- FS13 OWASP Unbounded Consumption — https://genai.owasp.org/llm2026/llm062026-unbounded-consumption/ — compute/cost risks.
- FS14 GOV.UK informed consent — https://www.gov.uk/service-manual/user-research/getting-users-consent-for-research — voluntary informed consent before research.
- FS15 GOV.UK moderated usability testing — https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing — observation of task completion.
- FS16 GOV.UK finding participants — https://www.gov.uk/service-manual/user-research/find-user-research-participants — participant sampling, typical rounds larger than this pilot.
- FS17 GOV.UK participant privacy — https://www.gov.uk/service-manual/user-research/managing-user-research-data-participant-privacy — privacy-aware storage and handling.
