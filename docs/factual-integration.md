# G14 factual integration and stage 14 handoff

Goal [#32](https://github.com/szymoniwacz/personal-website/issues/32), D-041,
2026-12-05. This is a factual local preview and technical handoff, not stage 14
acceptance or permission to launch. Historical G08 fixture evidence remains in
[integration readiness](integration-readiness.md); original REQ/VAL/RV/HYP IDs
and D-001–D-040 are preserved.

## Authority, prerequisites and publication disposition

The owner explicitly started the canonical local executor and authorized
meaning-preserving editorial refinements plus the commercial PostgreSQL
correction, subject to accuracy, confidentiality and rights checks. Signed push,
PR creation, required trace comments and remote CI verification are authorized;
merge, deployment, production configuration and participant collection are not.
No Project Execution issue, cloud executor or command comment was created.

Dependency preflight: READY against main `0d66dcc78184ecc13ec0d14e7c4a4d650d7b4aab`.
[G08 #26](https://github.com/szymoniwacz/personal-website/pull/26) is merged as
`a922c98`, and [G13 #37](https://github.com/szymoniwacz/personal-website/pull/37)
is merged into main as `0d66dcc`. Predecessor issue #31 is complete; its actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47549486398)
passed, independently of the issue's closed state. The factual career, project,
identity, CV/contact and article records are present in that target revision.
No competing open PR or existing #32 execution was found. All issue comments
were read; no eligible owner `Changes:` amendment existed at implementation.

| Slice | G14 disposition | Evidence boundary |
|---|---|---|
| EXP-01–12 / CASE-05 | Retain cleared bilingual chronology and Spree case | Owner-reported employment; public patches support their bounded changes, not whole-system ownership or impact. [G09](professional-content.md). |
| PROJ-01–06 / OSS-01–02 | Retain cleared descriptions and sources; feature PulseLens's already cleared synthetic million-event experiment wording | No new numerical benchmark, production performance, adoption or sole-authorship claim. Durly stays read-only and its contradictory snapshot stays withheld. [G10](project-portfolio.md). |
| ID-01–06 | Retain approved factual home/About text, featured order, principles, education and community scope | No photo, new biography, credential or teaching-outcome claim. [G11](personal-identity.md). |
| CV-01–05 | Version 2026-12-05.2, equivalent HTML/PDF; CV-02 corrects PostgreSQL classification | Commercial PostgreSQL experience is expressly owner-authorized and remains owner-reported. No employer, duration, proficiency or impact is inferred. Other independent labels are unchanged. [CV evidence](public-cv-contact.md). |
| CONTACT-01–03 | Preserve exact destinations and output policy | Only reviewed local CV/contact pages and the two PDF downloads carry approved direct contact links. No forms, alternate URLs, tracking or collection. |
| ART-01–03 | Retain original EN/PL pairs and AI-assisted drafting/adoption disclosure | Editorial dates remain distinct from unset website launch dates. No new article claim or external experiment rerun. [G13](editorial-content.md). |
| Synthetic career, articles and component fixtures | Excluded from public routes, search, FAQ, feeds, sitemap and metadata; kept in regressions | Core/schema/search/writing unit tests retain synthetic cases. The separate test-only Astro fixture build serves component/state/code-overflow regressions on loopback port 4322, outside public `dist/`. |
| Educational Playground | Retain six explicitly synthetic educational examples in EN/PL | Prepared demonstrations do not establish career evidence, project outcomes or user comprehension. |
| GitHub snapshots | Preserve eight reviewed capture records; omit visible star counts | Capture provenance remains unchanged in source. Stars are not quality/adoption evidence. No network refresh or Durly snapshot added. |

Accuracy/translation review compared changed wording with the existing cleared
records and source/claim mappings. Career, project, biography and article body
wording is unchanged; new FAQ answers and the PulseLens home feature are direct
released excerpts. Editorial changes concern navigation, contextual labels and
grouping substantive limits/attribution under evidence sections. The CV-02
correction is the sole factual wording correction; its authority is the owner's
explicit instruction and the issue's owner-reported career-source statement.
No private review draft, raw CV, employer detail, private source locator, new
asset or external text was imported. Existing rights/confidentiality clearances,
public-source URL allowlist and embedded Noto Sans font license remain in force.
This bounded review does not independently verify employment or credentials or
grant blanket publication rights.

## Integrated behavior

Home and main navigation link directly to experience, selected work, projects,
writing, About, CV and contact. Educational Playground is distinct. The home
component-state showcase and fictional biography/CV/career links are removed.
Factual detail pages group substantive limitations, contribution attribution,
unknown AI splits and source links contextually; those disclosures remain
visible and available without JavaScript.

The local FAQ has four topics per language: Maxio fork contribution (OSS-02),
PulseLens database trade-offs/outcomes (PROJ-01), and AI-use uncertainty in
independent work (EXP-01). Answers quote released records, require resolved
localized sources and exclude draft/unapproved/rights-denied/synthetic records.
Token matching preserves browse, matched, ambiguous, unknown and unavailable
states. For example, `SQL` selects the database excerpt; `PulseLens` is ambiguous
between database and outcomes. Queries remain local and unsaved; unknown results
never imply absence of experience. Static excerpts/source links and conventional
routes remain usable without JavaScript or with blocked enhancement scripts.

The release manifest has 70 localized pages, plus the 404 shell. Search has 27
records per language, including one case, eight project/contribution records, and the cleared CV/contact
pages. CV search projects display text without the contact section; contact
search projects released labels only, preserving exact destination output policy.
No fictional route redirects into factual evidence. Canonical/alternate links,
RSS and sitemap derive from the same manifest, use reserved `preview.invalid`
and retain noindex. No production origin, indexing or deployment setting changed.

Both CVs use two A4 pages at 10-point text with embedded Noto Sans. Experience
dates align with titles; contact destinations share a row. All approved text,
dates, limits and local source paths remain in both formats. One semantic
renderer preserves logical order and HTML/PDF equivalence. Artifact hashes bind
the exact regenerated PDFs, extracted text, source projection, generator and
fonts. Every page was visually inspected for legibility, Polish glyphs,
clipping, wrapping and reading order; the automatic PDF audit also checks tags,
A4 bounds, metadata and exact links. Full screen-reader PDF listening remains a
manual gate.

## Executed verification

- Pinned Node **22.23.5**, npm **10.9.9** and the existing lockfile: strict
  Astro/TypeScript checks report zero errors/warnings/hints; lint and **278 unit
  tests** pass. Lint and unit checks also pass with OS network access denied.
  No dependency or lockfile change.
- Actual content/output checks pass: **42 factual core records**, six article
  records, eight reviewed snapshots, **71 HTML pages**, exact approved PDFs,
  localized links/anchors/assets, canonical/alternate links, RSS and sitemap.
  Publication/source/rights/draft guards, safe rendering and exact external-link
  exceptions remain active. No private workflow, draft sentinel, remote runtime,
  unreviewed output or retired career/component reference is emitted.
- Two OS-network-denied builds produce identical SHA-256 hashes for all **86
  output files**. Test fixture builds write only `.test-dist/`; ordinary output
  remains factual. Browser fixture coverage preserves component states and code
  overflow; synthetic schemas/content/search/writing remain unit regressions.
  This does not claim identical legacy synthetic-CoreDetail browser coverage.
- Nine temporary actual-output probes reject a retired career link, approved
  contact destination on home, remote script, inline script, missing canonical,
  wrong alternate metadata, retired synthetic source in RSS, unexpected retired
  HTML file and changed PDF bytes. Every mutation was restored and the positive
  output recheck passed.
- Regenerated PDFs pass exact extracted-text/projection parity, SHA-256 binding,
  A4/text bounds, embedded fonts, language/title/tag and approved-link audit.
  An old/new extracted-text comparison confirms that only the authorized CV-02
  correction and version changed. All four pages were visually inspected
  independently as well as by the lead;
  both languages have two legible pages without clipping or missing glyphs.
- Shell syntax, adapter contracts, workflow doctor/leak, whitespace and changed
  documentation relative links pass. Reusable/private workflow and production
  configuration are unchanged.

All **92 final local installed-Chrome browser tests pass**, including actual
CV download hashes/HTML-PDF parity, CV/contact search, no-JS/blocked-enhancement
paths, locale/source links, retired-route 404s, keyboard/media/axe/reflow checks,
snapshot/filter behavior and six actual home lab samples. The initial run
exposed two fixture-era assertions (theme storage across different test origins
and Polish excerpt inflection); both were corrected and the complete rebuilt
suite passes. Desktop EN and mobile dark PL home/About/experience/project/CV/
writing screenshots were captured; representative views were visually inspected.
The PR is the durable record of signed remote head and applicable CI results.

Actual home responses total **5,455 gzip bytes**: HTML 2,623, direct CSS 2,072,
and direct JS 760. Browser request capture confirms no eager PDF, optional
Playground module or external request. The conservative home-plus-all-emitted
asset bound is **16,277 B** (all CSS 2,273; all JS 11,381). The optional
Playground activation module is 5,896 B gzip and loads only on request.
These are compressed response-body sizes, excluding HTTP headers and transport.

Three cache-disabled Chrome 150.0.7871.125 loopback samples per profile:

| Local lab profile | Load event range | First contentful paint range | Actual response bodies |
|---|---|---|---|
| 1280px, CPU 1×, unthrottled | 275–398 ms | 328–408 ms | 5,455 B gzip each |
| 390px, CPU 4×, 150 ms latency, 1.6 Mbps down / 750 Kbps up | 1,092–1,322 ms | 1,132–1,284 ms | 5,455 B gzip each |

These are noisy local lab samples collected during the browser suite, not a
production speed guarantee, LCP/INP/CLS assessment or field result. Field CWV
remains UNKNOWN. Local installed Chrome on this macOS 12 host is observed
compatibility, not supported bundled-browser/macOS evidence. The configured
Ubuntu CI checks all three browser engines; its final results belong in the PR.

Independent read-only review found one P2 gap: cleared CV/contact pages were
missing from search. The fix adds localized, withdrawal-aware display-text
projections while excluding contact destinations; query/withdrawal/privacy tests
pass. Re-review found no remaining actionable findings. It also checked the
four PDF pages, exact hashes/text/tags/links and actual content/output checks.
No deferred material decision or additional owner approval is required for this
bounded handoff; the manual/empirical gates below remain open.

## Requirement and validation disposition

These are bounded implementation observations, not rewritten acceptance criteria.

| Requirements | Current evidence and remaining limit |
|---|---|
| REQ-001–006 | Cleared home, chronology, project/case, writing and About records integrated; no fictional career evidence. Audience comprehension/credibility remains untested. No unapproved photo is published. |
| REQ-007–009 | Reviewed equivalent HTML/PDF pair, EN/PL routes and exact direct contact destinations exist. Full accessibility and sustainable bilingual maintenance need human checks. |
| REQ-010–014 | Native themes, factual local search/filter/snapshot/FAQ, no-JS routes and educational Playground retain bounded automated coverage. No live refresh, inference service or empirical effectiveness claim. |
| REQ-015/016 | DEFERRED P2: LLM/provider, newsletter and scheduling remain absent and separately gated. |
| REQ-017/018 | Actual manifest, source/claim/publication/rights flags, metadata and output checks apply to cleared corpus; preview/noindex remains. Operational release and ongoing item clearance remain separate. |
| REQ-019 | Automated axe/keyboard/reflow/media and page inspection support bounded checks; manual assistive technology, browser-UI zoom/native contrast and physical devices remain open. No WCAG conformance claim. |
| REQ-020 | Actual payload budgets and repeatable local lab profiles measured; field p75 LCP/INP/CLS UNKNOWN. No analytics or collection enabled. |
| REQ-021–024 | Offline deterministic static build, output/link/asset/security checks, pinned validation CI, source maintenance and signed forward-revert workflow. Production security, deployment recovery and full security assessment remain separate. |

VAL-007 remains NOT RUN with evaluators. VAL-008/009 gain bounded actual factual,
rights/translation/source and HTML/PDF/output evidence. VAL-010 remains PARTIAL
pending manual accessibility. VAL-011 gains actual corpus/offline/fallback
checks; VAL-012 remains lab-only with field UNKNOWN. VAL-013 remains bounded
static privacy/security evidence, not a comprehensive or production assessment.
RV-01–10 remain desk-derived regression scenarios, never participant evidence.
HYP-001–008 all remain empirically UNTESTED.

## Stage 14 gates, owners and triggers

| Gate | Owner | Trigger / next action |
|---|---|---|
| Factual accuracy, attribution, confidentiality and rights upkeep | Szymon Iwacz | Review this PR and every future wording/source/asset change; independently verify employment/credentials if stronger claims are desired. Current slice clearance is not a blanket waiver. |
| Actual screen-reader listening, including PDF tags and reading order | Human accessibility reviewer with owner | Before stage 14 accessibility acceptance: test representative EN/PL routes, controls, no-result/error states and both complete CVs; record environment/findings and fix/revalidate. |
| Real browser-UI zoom, native high contrast and representative physical devices | Owner / human accessibility reviewer | Before acceptance: check actual 200%/400% zoom, keyboard/focus, native contrast, touch and device layouts; automated viewport/media emulation is insufficient. |
| Participant scope, voluntary recruitment, consent/notice and accommodations | Owner / research lead | Before any outreach or session: approve protocol and accommodations separately. No collection is authorized or automated here. |
| Private research storage/access, retention/deletion/withdrawal and backup | Owner as data custodian | Resolve DG-02 and verify actual private setup before participant data exists; no participant records in public Git. Prior 30-day proposals are not approved operations. |
| Capacity, pilot authority and actual empirical tasks | Owner / research lead | After privacy/readiness gates, explicitly authorize a neutral pilot and evaluate RV/HYP with disconfirmation criteria. No task-success, hiring or comparative finding exists. |
| Field CWV necessity and sufficient measurement | Owner / performance reviewer | After separately authorized release and measurement decision: determine whether/how to collect sufficient field data. Until then field CWV stays UNKNOWN. |
| Domain/DNS, provider, real costs/budget, security/config/recovery and release approval | Owner | Return after build and before stage 15 under D-022. No production config or deployment in G14. |
| P2 services or larger labs | Owner | Separate scope and provider/privacy/budget/threat review; REQ-015/016 remain deferred. |

Stage 14 participant collection is NOT READY. Technical completion cannot close
these gates. Human review/merge remains required; no merge or deployment was
performed by this execution. Source maintenance rollback uses a signed forward
revert PR; public artifacts and their bindings must move together.


## V05 evaluator protocol preparation

D-046 / Goal #43 prepares the [current evaluator protocol](evaluator-study-protocol.md)
after verified V04 merge/post-merge CI on `cc630fe`. Historical RV/HYP meanings
remain intact; tasks use actual factual destinations and explicitly identify
missing historical cases. Proposed private controls and blank schemas are ready
for owner review, not approved study operations. DG-02 study readiness stays
BLOCKED until owner protocol approval and verified private setup, with separate
authority required for recruitment and collection. No sessions, participant
records, outreach, private setup changes or empirical findings are produced.
All HYP, VAL-007 empirical acceptance and other stage 14 release gates remain open.


## V06 acceptance evidence consolidation

D-047 / Goal #44 adds the [stage 14 acceptance record](stage14-acceptance.md)
after G14 #38 and V05 #49 merged into main `22a0654` with actual passing
post-merge CI. It reconciles each REQ/VAL/RV/HYP, current technical evidence,
unperformed manual/empirical work and remaining owners/triggers/decisions. Its
gate table consolidates the earlier handoff above without changing historical
acceptance or clearances. Human acceptance remains pending; all HYP are untested,
DG-02 blocked, field CWV unknown and P2 deferred. Stage 15 is prepared for owner
discussion under D-022 only; separate explicit release authority is required.
No collection, outreach, production configuration, indexing, deployment or merge.
