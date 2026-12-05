# G10 factual project portfolio

Goal [#28](https://github.com/szymoniwacz/personal-website/issues/28) was explicitly
started locally on 2026-12-05 with separate owner publication authorization for
PROJ-01–06, OSS-01–02 and eligible public snapshots. This authorization applies to
selected wording subject to accuracy, confidentiality, rights and translation
checks. It does not publish the private review input, grant a blanket claim
waiver, or authorize merge or deployment.

## Publication disposition

`src/content/portfolio.json` contains eight EN/PL pairs through the existing core
validation/release boundary. Existing EXP-01–12 and CASE-05 stay unchanged.

| Claim | Public scope / evidence | Maturity and withheld claims |
|---|---|---|
| PROJ-01 / PE-021–022 | PulseLens metadata/event separation, Rails API/dashboard, typed fixed predicates, synchronous ingestion; README and selected analytics implementation inspected | Demo; no numerical benchmark card, HTTP-throughput, queue, cross-database atomicity or production-scale claim |
| PROJ-02 / PE-023 | SafeLog AI redaction-oriented log assistance, input constraints and response validation; README and provider response-validation path inspected | Prototype; CI not established here, no award/certificate, universal secret detection, model-correctness or production-readiness claim |
| PROJ-03 / PE-024 | Public adapter + Feedback Inbox; README and restart-persistence test inspected | Tooling/demo, displayed as demo; no private workflow internals or measured productivity benefit |
| PROJ-04 / PE-026 | KubeTraffic configuration chain and read-only diagnosis | Experiment; no packet trace, live reachability proof or package-publication claim |
| PROJ-05 / PE-027 | DiffRat deterministic review triage + Repo Drift Detector and Code Veil Analyzer heuristics | Tooling/experiments, displayed as tooling; no validated risk prediction, automated verdict, package version, download or adoption number |
| PROJ-06 / PE-028 | Durly native Swift read-only battery monitoring; current README overrides aspirational About | Hardware-specific experiment; charging control, battery-life extension and Linux hardware validation withheld; entire snapshot excluded |
| OSS-01 / PE-005 | WebMCP extension PR #82, submission by szymoniwacz, merged 2026-10-22; history transfer, duplicate prevention, checkpoint summary/stop behavior and tests inspected | Upstream merged contribution; no sole code authorship, Google employment or universal side-effect guarantee |
| OSS-02 / PE-004 | Maxio Active Merchant fork PR #77, submission by szymoniwacz, merged 2019-09-05; nonce lookup patch inspected. Related Spree CASE-05 remains separately linked | Fork merged contribution; no upstream Active Merchant merge, complete payment integration or commercial CASE-04 detail. Spree #10541 / PE-006 and PE-007 excluded |

PE-025 remains in the historical evidence register as an owner-reported orchestration/private-mechanism claim, not independently verified. It is omitted from this public-artifact slice; public adapter/Feedback Inbox evidence retains PE-024.

Repository ownership and PR submission are public artifact facts. Neither proves
sole implementation authorship. Individual/team/AI implementation splits remain
explicitly unknown in both languages. Public-source statements remain distinct
from the owner-reported chronology in the prior G09 corpus. Own-project periods
are unknown (`start`/`end`: null); external entries label the PR merge month as
an artifact date, never employment or continuous project duration. Update/clearance
dates are editorial dates. No dates were inferred from repository creation/push.

Review is bounded to authorized public-safe prose and public artifacts. No code,
third-party media, logos, sensitive logs, private repository material, raw CV,
contact data or commercial case expansion is republished. Repository names and
PR identities are descriptive attribution; links imply no endorsement. The owner
has authorized the selected prose; this is not a confidential-source or legal
audit. External product tests, benchmarks, provider calls, cluster behavior and
Mac hardware behavior were not rerun.

## Refreshed public identities and immutable evidence

All nine repository identities were refreshed as public non-forks on 2026-12-05.
The pinned README contents were read at these revisions and matched the refreshed
default-branch README blobs. Descriptions/language/stars/pushed timestamps were
separately reviewed before preparing candidates.

| Repository under szymoniwacz | Numeric ID | Immutable evidence | Snapshot disposition |
|---|---:|---|---|
| `pulselens` | 1470194240 | [README at `7a8740c`](https://github.com/szymoniwacz/pulselens/blob/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7/README.md) | Reviewed public snapshot |
| `safelog-ai` | 1242720162 | [README at `3765a11`](https://github.com/szymoniwacz/safelog-ai/blob/3765a11d3fa4cf74acba68dedd650d1e5b8018bf/README.md) | Reviewed public snapshot |
| `ai-project-template-adapter` | 1338567298 | [README at `176d9bf`](https://github.com/szymoniwacz/ai-project-template-adapter/blob/176d9bfbd05bf68496e6ebe879e17168fb61e22a/README.md) | Reviewed public snapshot |
| `feedback-inbox` | 1390834825 | [README at `012dbd2`](https://github.com/szymoniwacz/feedback-inbox/blob/012dbd250893b1d76c74b1fad12cb5d05491b447/README.md) | Reviewed public snapshot |
| `KubeTraffic` | 1376018096 | [README at `8e8ec20`](https://github.com/szymoniwacz/KubeTraffic/blob/8e8ec20adeba5eba82cb31a3c2af9b1ee2a29988/README.md) | Reviewed public snapshot |
| `diffrat` | 1314125050 | [README at `35d67c2`](https://github.com/szymoniwacz/diffrat/blob/35d67c206c719c2b25fa75e587445792fbb46969/README.md) | Reviewed public snapshot |
| `repo-drift-detector` | 1236671301 | [README at `6333049`](https://github.com/szymoniwacz/repo-drift-detector/blob/63330493d5355883e9d933083139dae292d3b29e/README.md) | Reviewed public snapshot |
| `code-veil-analyzer` | 1248378114 | [README at `dbd42d9`](https://github.com/szymoniwacz/code-veil-analyzer/blob/dbd42d9816d3dc82848d4d7f322bceec30722943/README.md) | Reviewed public snapshot |
| `durly` | 1444404858 | [README at `9ec6065`](https://github.com/szymoniwacz/durly/blob/9ec606563e36af6e0cef303f7bee5c627dac8d3b/README.md) | Excluded: About implies charging control |

Selected implementation checks (plus the [pinned synthetic query experiment](https://github.com/szymoniwacz/pulselens/blob/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7/docs/query-benchmark.md), refreshed for dataset/measurement scope only; numerical latency cards remain omitted):

- [PulseLens analytics](https://github.com/szymoniwacz/pulselens/blob/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7/app/services/event_analytics.rb): fixed predicates, typed bindings and exact aggregates.
- [SafeLog response handling](https://github.com/szymoniwacz/safelog-ai/blob/3765a11d3fa4cf74acba68dedd650d1e5b8018bf/app/services/ai/open_ai_client.rb): parses provider JSON and invokes response validation.
- [Feedback Inbox restart test](https://github.com/szymoniwacz/feedback-inbox/blob/012dbd250893b1d76c74b1fad12cb5d05491b447/test/integration/persistence_restart_test.rb): reloads created/recategorized feedback through a new Rails runner process.
- [WebMCP PR #82](https://github.com/GoogleChromeLabs/webmcp-extension/pull/82), merge `c620d5530bd0d90deb8ad296c6f5b2405c01b1c2`: refreshed metadata and patch, including tests. The client history, prompt backend, checkpoint summary and UI changes support only the bounded description.
- [Maxio fork PR #77](https://github.com/maxio-com/active_merchant/pull/77), merge `74ade13bdcd1a72b55bcf120bd1cb306d59fc884`: refreshed metadata and patch; adds `payment_method_nonce.find` / `three_d_secure_info` and catches `Braintree::NotFoundError`. The patch also adds remote tests for valid and invalid nonces; those tests were not rerun here.

The already cleared Spree #11000/#11155/#11182 metadata was refreshed: all remain
merged submissions by szymoniwacz. Their existing bounded patch evidence and
immutable revisions remain in [G09 evidence](professional-content.md). They were
not newly expanded or represented as a new G10 patch review.

## Snapshot preparation and provenance

Eight anonymous HTTPS GETs to the exact public GitHub repository endpoints were
captured outside Git, without credentials, private discovery or runtime calls.
Each response was enveloped with the actual UTC completion timestamp. Captures
range from **2026-12-05T13:07:57Z to 2026-12-05T13:08:00Z**; these are capture
times, not project dates. Each was passed through the existing offline
`npm run snapshots:prepare -- <pinned-name> <capture-path>` command. Candidates
were reviewed and then added to `src/content/github-snapshots.json`. Raw API
responses and the private review input are excluded from the PR.

Pins, IDs and all eight selected fields are preserved in the cache. DiffRat's
null About description becomes an empty description, without invention. Other
About descriptions remain attributed repository metadata, not validated risk or
safety guarantees. Stars are labeled snapshot counts, never adoption or quality.
Durly's entire snapshot is withheld; its factual detail links the read-only
README. No external repository metadata was edited.

Build and tests remain offline after dependencies are installed. Cached/stale
(after 30 days at build time)/unavailable and error/timeout fallback behavior
remain intact. There is no live transport, visitor request, token or schedule.
Follow [offline maintenance and recovery](search-snapshots.md) for a future
reviewed correction/removal. Removal does not erase public Git history.

## Editing and validation boundaries

Factual projects require an explicit `projectMaturity` and `dateBasis`:
`demo`, `prototype`, `tooling`, `experiment` or `contribution`; `unknown` periods
must have two null dates, while `merge-month` is a completed public contribution
artifact month. Individual approvals, nonempty role/contribution/limitations,
claim-to-source resolution, bilingual claim/date/maturity/ownership/provenance
parity, release pairing and draft exclusion remain enforced. The exact
`public-source-policy.ts` URL list replaces the former generic public-PR pattern;
new identities/revisions, query strings, fragments and other URLs require review.
No host-wide link exception is added.

Projects share one static list and optional exact technology/context/maturity
filters, covering factual and explicitly labeled fictional entries. Search uses
the existing public-text projection and adds project maturity tags. Details,
source anchors, locale counterparts, search and project indexes work without JS;
controls remain hidden until enhanced. Synthetic fixtures remain labeled until
separately authorized G14 integration.

Validation evidence and independent review results are recorded below and in the
PR handoff. Remaining gates include CV/contact/identity/editorial content, manual
screen-reader/device/browser-UI zoom checks, empirical search/audience validation,
all untested HYP, DG-02 collection readiness and D-022 operational decisions.
No later-goal start, production release, provider/domain/cost or deployment
configuration is included. Human review and merge are required.

## Executed validation and review

Using pinned Node 22.23.5 / npm 10.9.9: strict typecheck has zero diagnostics,
ESLint passes, and all **197 unit/command tests** pass. Content/build/output/link
checks pass for **80 HTML routes**, including all 16 factual project details and
404, with 79 localized release-manifest pages. Repeat builds are byte-identical
across all 93 emitted files.

All **79 installed-Chrome browser tests** pass on the final fixed build,
including the eight new portfolio tests: EN/PL no-JS/source/counterpart journeys,
maturity/stack/empty/reset filters, local-only search, and every factual project
in both themes with axe and 320px reflow. Existing chronology, writing, navigator,
playground and design regressions remain enabled. An earlier browser run was
invalidated by concurrent source/build updates; final verification held product
inputs fixed and reran the entire suite successfully. Initial obsolete empty-cache
and route-count test expectations were updated to the authorized corpus; no
validation gate was disabled.

All eight cache records match their anonymous capture envelopes exactly. Three
temporary altered-HTML probes rejected an unapproved repository, a query-bearing
pinned source and excluded Spree #10541; original bytes were restored. Negative
unit cases also cover clearance, draft exclusion, unknown/merge dates, maturity,
translation/provenance, exact URLs, cache identity, stale/unavailable/error and
timeout boundaries. PE-025 has an explicit provenance regression.

Independent read-only review reverified all nine public identities and pinned
READMEs, both external PRs/patches and eight capture/cache pairs, compared EN/PL
wording, and reviewed the full content/code/test/doc change. It closed with no
unresolved actionable findings after correcting the Maxio remote-test record and
withholding PE-025 from public-artifact provenance. The pinned PulseLens benchmark
source was also reviewed for its limited dataset/measurement statement.

Home HTML plus direct assets remains **5,037 bytes gzip**; the conservative home
plus all emitted assets is **15,916 bytes**, CSS 2,224 and JS 11,438. Project indexes
are 3,532 / 3,889 bytes gzip (EN/PL); search indexes are 7,149 / 7,878 bytes. These
compression/lab checks are not wire-transfer or field-CWV evidence.

Workflow doctor/leak, adapter contract tests, shell syntax, local document links,
whitespace and a bounded changed-text credential/private-locator scan pass. The
private review input and raw responses remain outside Git. Installed Chrome on
the older local macOS host is observed compatibility only; the PR's configured
Ubuntu Chromium/Firefox/WebKit CI and signed-head verification are recorded in
the PR handoff. Manual accessibility, physical-device and external-product checks
remain limited as stated above.
