# V02 content, attribution and localization audit

Goal [#40](https://github.com/szymoniwacz/personal-website/issues/40), 2026-12-05,
D-043. This reviews the released factual preview against its existing public
clearance/evidence records. It adds bounded VAL-008/009 evidence for
REQ-001–009/017/018/024; canonical acceptance text and historical IDs are unchanged.

## Authority and dependency preflight

The owner authorized local execution, meaning-preserving editorial/localization
refinements of previously cleared content, and reducing redundant disclaimers
while retaining substantive limits. No new claim, source, asset or contact
clearance is inferred. Private originals were neither needed nor imported.

Preflight: **READY** on main `88e965eed047178106e20d52323981d0f0edd34e`.
G14 [PR #38](https://github.com/szymoniwacz/personal-website/pull/38) merged as
`677a3be`; its [post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787)
passed. Predecessor #39 [PR #45](https://github.com/szymoniwacz/personal-website/pull/45)
merged into main as `88e965e`; implementation waited for its actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47566832908)
to pass both jobs. Both changes are present in the examined branch ancestry.
Exact issue/PR/remote-branch resolution found a new execution, no competing
Goal #40 work and no owner `Changes:` amendment before implementation.

## Corpus and evidence disposition

Inspection covered all 42 released core records (21 EN/PL pairs), all 12 identity
records, all six articles, ten CV slices, three direct contact records and all
44 localized source statements. The source of truth remains the structured
registries and the linked prior clearance reports, rather than a second copy of
approved prose in this audit. Actual emitted HTML was compared with the records;
EN/PL prose was read for equivalent scope, dates, roles, uncertainty and idiom.

### Career and contribution case

All rows below remain owner-reported SRC-044 chronology, except CASE-05's bounded
public PR evidence. General responsibilities are cleared; confidential employer
implementation details and quantitative impact are absent. Exact held titles,
month dates, gaps and independent-versus-commercial classification are retained.
See [career publication dispositions](professional-content.md#publication-disposition).

| Record | Reviewed role/period and disposition |
|---|---|
| EXP-01 | Independent projects, 2026-04–present; backend/analytics/tooling and AI experimentation, not employment or a held title. |
| EXP-02 | Kaseya/IT Glue, Senior Ruby Engineer, 2024-09–2026-03; general Rails/API/SQL/production diagnosis. |
| EXP-03 | Professional development, 2024-03–2024-08; backend architecture/system design, not a credential or job. |
| EXP-04 | Spark Solutions, Tech Lead Developer, 2022-06–2024-02; planning/backend/review/mentoring without wider authority claims. |
| EXP-05 | Spark Solutions, Senior Ruby on Rails Developer, 2020-09–2022-05; APIs/payments/React and selected Spree work; PE-016 stays owner-reported. |
| EXP-06 | Chargify, Ruby on Rails Developer, 2018-10–2020-05; billing/payments/gateway/compatibility scope. |
| EXP-07 | InPost, Ruby on Rails Developer, 2016-04–2018-10; logistics/parcel lookup/integrations/Kafka. Shared transition month is not a fabricated day date. |
| EXP-08 | AFS Software, Ruby on Rails Developer, 2014-11–2016-04; continuation of the e-commerce backend previously developed at FAL Services. |
| EXP-09 | AgreeYa Mobility, Ruby on Rails Developer, 2014-05–2014-09; business Rails application work in an international team. |
| EXP-10 | FAL Services, Ruby on Rails Developer, 2013-08–2014-04; contribution to the initial backend, without sole ownership. |
| EXP-11 | X8 Ltd., Web Developer, 2012-10–2013-04; web applications and Nanoc company site. |
| EXP-12 | Black Label, Ruby on Rails Developer, 2009-06–2012-06; client sites/Rails without client identities. |
| CASE-05 / PE-001–003 | Spree #11182/#11155/#11000; bigint references, store-credit association/backfill and current-user card scope. April–July 2021 describes PR activity, not continuous work or a new employment claim. No whole-system ownership, universal security or zero-downtime production-migration claim. |

No chronology wording, attribution or dates changed. The repeated chronology
limits remain because each detail is independently reachable. Submission of a PR
is distinct from sole code authorship; individual/team/AI splits remain unknown.

### Projects and public contributions

[Portfolio clearance and immutable evidence](project-portfolio.md) remains the
record of source scope and rights. All source/claim links, maturity, ownership,
unknown project periods and PR merge-month meanings are preserved.

| Record | Reviewed scope and retained limitation |
|---|---|
| PROJ-01 / PE-021–022 | PulseLens demo: PostgreSQL metadata, ClickHouse events, Rails API/dashboard, fixed typed queries and synchronous ingestion. The million-event workload is synthetic; no production scale, HTTP throughput, queue, cross-database atomicity or new numerical benchmark result. |
| PROJ-02 / PE-023 | SafeLog AI prototype: input constraints, redaction-oriented design and structured response validation. Secret detection/model correctness are not guaranteed; readiness/product CI, awards and certification remain unestablished. |
| PROJ-03 / PE-024 | Public adapter + Feedback Inbox demo: bounded delivery, filtering and restart-persistence test. No private workflow internals or measured productivity benefit. PE-025 remains excluded from the public-artifact mapping. |
| PROJ-04 / PE-026 | KubeTraffic experiment: read-only configuration chain through Ingress/Service/EndpointSlice/Pod/port. No packet trace, live reachability or live-cluster proof; package publication/CI not established here. |
| PROJ-05 / PE-027 | DiffRat and review tooling: deterministic signals/configurable heuristics supporting human review. No validated risk predictor, automatic verdict, package-version, download or adoption claim. |
| PROJ-06 / PE-028 | Durly experiment: native Swift read-only monitoring on the older Intel Monterey target. Charging control/battery-life improvement and Linux hardware proof remain excluded; contradictory About snapshot remains withheld. |
| OSS-01 / PE-005 | WebMCP extension #82, merged 2026-10-22: completed activity/history and checkpoint/stop behavior. Upstream contribution; no Google employment, sole authorship or universal side-effect guarantee. |
| OSS-02 / PE-004 | Maxio Active Merchant fork #77, merged 2019-09-05: Braintree 3-D Secure nonce lookup. Fork status and separation from CASE-05 remain explicit; no upstream Active Merchant merge or full payment-integration claim. |

The nine existing immutable README links resolved through the GitHub connector
and were inspected for the stated scope. All five public PRs above were freshly
checked for submitter `szymoniwacz`, merge date and target repository. This
reconfirms artifact identity, not employment or sole implementation authorship.
External project tests, benchmarks, provider calls, clusters and hardware were
not run. No source revision or snapshot was refreshed in the product.

### Identity, CV, contact and articles

| Records | Review and disposition |
|---|---|
| ID-01/02 | Rails/backend positioning and biography remain consistent with EXP-01–12. “Since 2009” is calendar history with gaps; Senior Software Engineer is positioning. Independent project descriptions retain their experiment scope. One Polish phrase about native Swift development is made idiomatic. |
| ID-03 | Five owner-declared principles retain all localized example links; examples illustrate scope rather than prove traits or mentoring outcomes. |
| ID-04 | Jagiellonian University, bachelor's degree in Electronic Information Processing, 2007–2011; PE-033/SRC-044 owner report, original diploma not inspected. |
| ID-05 | Named coach listings at Rails Girls Kraków 2013, Kraków Youth 2014 and Cieszyn 2016 match SRC-104–106. The organizer pages were re-read for name, role and event dates. They do not measure teaching outcomes. Mentoring preferences remain owner-declared. |
| ID-06 | Featured order PROJ-01/03, OSS-01 and separate CASE-05, biography teaser and conventional routes retain cleared meaning. |
| CV-01/02 | Profile and technology grouping remain aligned with career/project evidence, including D-041's owner-reported commercial PostgreSQL correction. No employer/duration/proficiency level is newly assigned. |
| CV-03/04 | Both formats resolve the same 12 chronology entries and six selected work records. Maxio is limited to the fork contribution; Spree appears as CASE-05. Unknown periods, ownership limits and source paths remain. |
| CV-05 | Education/community match ID-04/05; Polish native and English B2 remain owner-reported, B2 self-assessed. No qualification certificate is implied. |
| CONTACT-01–03 | Exact approved email/LinkedIn/GitHub destinations remain confined to allowed CV/contact output and PDFs. No email was sent, mailbox deliverability tested, authenticated LinkedIn content inspected or outreach performed. |
| ART-01 | “Engineering beyond passing tests”: six paragraphs per language, hypothetical Rails example, PROJ-05/ID-03 links and heuristic limits agree. |
| ART-02 | “Engineering with AI”: six paragraphs per language, PROJ-03/OSS-01/ID-03 links; human responsibility, scoped artifacts and unmeasured productivity agree. |
| ART-03 | “Choosing simplicity in backend architecture”: six paragraphs per language, PROJ-01/ID-03 links; synchronous ingestion, synthetic experiment and absent queue/atomicity guarantees agree. |

[Identity](personal-identity.md), [CV/contact](public-cv-contact.md) and
[editorial clearance](editorial-content.md) remain the approval records. Articles
retain the Szymon Iwacz byline, original AI-assisted/owner-adopted provenance,
2026-12-05 editorial/update dates and unset website publication dates. RSS omits
`pubDate`; preview eligibility does not establish a production launch.

No photo, logo, copied patch, third-party article, new credential/award, private
CV/source locator or participant record is added. Existing per-item accuracy,
confidentiality, translation and rights flags and exact URL allowances remain.
Embedded Noto Sans and its existing OFL notice are unchanged. This audit checks
existing clearance scope; it does not independently verify employment,
credentials or blanket rights to upstream work.

## Editorial changes and preserved evidence

- Project context stops repeating cautions already present in the same detail's
  evidence section. Every `limitations` and individual/team/AI contribution field
  is byte-preserved, as are all 44 source statements. SafeLog's production-readiness
  limit and KubeTraffic's live-cluster limit stay in context because they add
  qualifications beyond their other fields.
- Polish copy replaces “przed użyciem dostawcy” with wording about sending data to
  the AI provider, “feedback” with “zgłoszenia”, “przegląd człowieka” with
  “ręczny przegląd”, and the awkward native Swift phrases with conventional prose.
  These changes describe the same cleared functionality and maturity.
- About consolidates the duplicate education attribution into Sources and scope,
  retaining the uninspected-diploma statement. The evidence index removes its
  repeated introduction. Source labels use “public source” rather than “artifact”;
  the outbound action opens a source record without suggesting certification.
- Article prose, career records and CV projection need no correction after parity
  review. Technical names, held English titles, fork/upstream distinctions and
  stable claim/source IDs remain useful attribution. They are retained rather
  than loosely translated or replaced with stronger claims.

There is no pending approval for these meaning-preserving edits under the owner's
explicit instruction. New facts, stronger outcomes, assets, private commercial
cases and new source/rights scope still require separate clearance.

## HTML, PDF and withdrawal verification

The released CV remains **2026-12-05.2**, reviewed **2026-12-05**. Its input,
projection, generator, font and exact artifact bindings are unchanged; no PDF was
regenerated. Fresh PyMuPDF 1.27.2.3 extraction was compared with both manifests,
metadata language/title, exact active contact links and two-page counts. All four
pages were freshly rasterized and visually inspected for text, Polish glyphs,
wrapping, clipping and layout. The complete EN/PL text and source paths remain
readable. Listening with assistive technology remains a separate human check.

| Artifact | Unchanged SHA-256 |
|---|---|
| EN PDF | `a9c115d54590336119ea1ab6ea120c4682d19cb91bf5e244728330ae69606d77` |
| PL PDF | `80a3f45da710067859c2c3727279363aa145533c2d54c9910c17d733a922dfc5` |

Local source paths in PDFs remain plain text until a production origin is
approved; HTML source links are active. Direct contact links are active in both
formats. Existing cleared snapshot capture times remain provenance, not current
project dates or adoption evidence; visible stars and the Durly snapshot stay
absent. Educational Playground content and factual FAQ excerpts were checked as
separate synthetic lessons and released-record excerpts, respectively.

Pinned Node **22.23.5** / npm **10.9.9**: `npm run validate` passes strict
Astro/TypeScript checks with zero diagnostics, lint, **278 unit tests**, content
validation and static build/output checks for **71 HTML pages**. All **100 local
installed-Chrome browser tests pass**, including EN/PL source/counterpart paths,
article metadata/feeds, no-JS behavior, exact CV downloads and served HTML/PDF
text parity, keyboard, axe and 320px reflow in both themes. Chrome
150.0.7871.125 on the older macOS host is observed local compatibility;
configured three-engine Ubuntu CI is verified separately in the PR handoff.

Four temporary withdrawal/staleness probes used the actual inputs and existing
build/content commands:

1. Withdrawing ART-01's Polish translation removes its actual route, local
   search entry, RSS/sitemap entry and English alternate. The Polish index
   explicitly lists the remaining English-only article.
2. Changing the CV version without regenerating PDFs is rejected as stale.
3. Withdrawing the LinkedIn contact without updating PDFs is rejected as stale.
4. Withdrawing both PulseLens source records while dependent identity/article/CV
   content remains released fails closed.

Every input byte was restored. The restored build reproduces all **86 output
SHA-256 hashes** from the validated build. Exact CV projection/artifact checks
remain green. Shell syntax, adapter contracts, workflow doctor/leak, whitespace
and changed-document links pass. Historical decision/roadmap/scope text is
byte-preserved before appended execution evidence. No dependency, lockfile,
private workflow or production setting changed. Existing behavioral tests cover
this copy-only change; no new parallel implementation or product behavior was
introduced.

Independent read-only review of the complete ten-file change found no actionable
issues. It checked EN/PL meaning, actual emitted text, preserved evidence/source
fields and historical overlays, CV projection/artifact validation and all four
PDF pages, and the validation/withdrawal logs. No material decision remains for
this bounded handoff. This review does not constitute independent human approval.
The PR handoff records the signed remote head and applicable CI. These checks do
not replace the human/empirical gates below.

## Owner checks and editorial maintenance

The owner maintains the corpus. Review both languages and dependent HTML/PDF,
search, FAQ, feeds and source links whenever a claim, role/date, project status,
source availability, permission or contact destination changes. Recheck snapshots
when their 30-day stale state is reached; never infer project periods from capture
or push dates. Any contradiction is grounds to withhold the affected display
until reconciled. A stronger claim needs stronger evidence and explicit clearance.

For CV changes, increment the reviewed version, regenerate both PDFs with the
existing local toolchain, inspect every page and rerun text/link/hash checks.
Withdraw/update dependent CV artifacts together; stale PDFs must fail closed.
For article changes, review the complete pair, byline/provenance and actual dates;
withdrawn translations must leave no false counterpart, search/feed or sitemap
entry. At authorized launch, set actual publication dates rather than backdating.
Use the existing [editing/withdrawal procedure](editorial-content.md#editing-withdrawal-and-recovery)
and [CV regeneration procedure](public-cv-contact.md#reproduction-and-stale-artifact-gate),
with reviewed signed forward corrections/reverts. Removing current output does
not erase public Git history.

Before stage 14 acceptance, the owner/human reviewers still need native
screen-reader listening (both complete CVs included), real browser-UI zoom/native
contrast, physical-device checks and sustainable bilingual editorial capacity.
Employment/credential verification is needed before asserting independent
corroboration. Mailbox/LinkedIn availability remains an owner check if required.
Audience comprehension, hiring efficacy and all HYP remain untested; RV scenarios
are desk evidence. DG-02/participant readiness, P2 REQ-015/016 and D-022 operational
release decisions remain open as listed in the [stage 14 gate table](factual-integration.md#stage-14-gates-owners-and-triggers).
No outreach, collection, production configuration, indexing, deployment or merge
is authorized by this audit. Human review and merge remain required.
