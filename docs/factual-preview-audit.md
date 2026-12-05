# V01 factual preview visual and task-flow audit

Goal [#39](https://github.com/szymoniwacz/personal-website/issues/39), D-042,
2026-12-05. Expert desk inspection of the rendered factual preview; no
participants, recruitment, task-success rate, hiring-effectiveness result or
WCAG conformance claim. All HYP remain empirically UNTESTED. This extends the
[G14 report](factual-integration.md), without replacing its gates or canonical
REQ/VAL/RV acceptance text.

## Authority and prerequisite

The owner explicitly started the canonical local Goal Executor with signed push,
PR creation, minimal issue comments and remote CI verification authorized.
Human review/merge remains required; no auto-merge, deployment, indexing,
production configuration, outreach, participant collection or later goal starts.

Dependency preflight: READY on main
`677a3be8ee14cc892ddde61a6c070d34a5a280f6`. G14 issue #32 is closed, PR
[#38](https://github.com/szymoniwacz/personal-website/pull/38) actually merged
into main at that revision, and its actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787)
passed both product-foundation and adapter-contract. Local main matched the
remote revision and contained the cleared factual corpus. No competing open PR
or existing #39 execution branch was found. All issue comments were read before
implementation; no eligible owner `Changes:` amendment existed.

## Actual environment and reproducibility

- macOS 12 host; installed Google Chrome **150.0.7871.125**, controlled with the
  existing Playwright **1.64.1** tooling. This is observed local compatibility;
  it is not a supported bundled-browser/macOS or physical-device result.
- Static Astro preview on `http://127.0.0.1:4321`, built from the factual corpus
  with pinned Node **22.23.5** / npm **10.9.9**. No external content or private
  input was imported. Screenshots are of the already cleared preview only.
- Desktop **1280 × 900**, mobile viewport **390 × 900** CSS pixels, DPR 1,
  default browser font size/zoom, light and dark selected through the actual
  theme control, EN and PL. Mobile is viewport emulation, not a touch-device
  usability study. Additional regression/no-JS checks use **320 × 900**.
- Captured **104 baseline views** (13 route slots × eight locale/size/theme
  profiles) and **128 revised views** (16 slots × eight). The shared English
  404 shell is deliberately repeated in both locale profiles, not counted as
  a Polish translation. Full-page captures and overview sheets supported visual
  inspection; detail metadata, chronology and writing were also inspected at
  readable full size. Every capture had one h1 and no document-width overflow.
- To reproduce: use `npm run build`, then `npm run preview -- --port 4321`;
  select the viewport, navigate to the routes below, select Light/Dark (Jasny/
  Ciemny), and inspect the named element/state. Run
  `npx playwright test tests/e2e/factual-audit.spec.ts` after the normal fixture
  build for executable layout regressions. Use the supported installed-browser
  procedure in [foundation evidence](foundation.md) on this host.

The twelve primary route slots are `/`, `/experience/`, `/projects/`,
`/projects/pulselens/`, `/about/`, `/writing/`,
`/writing/engineering-with-ai/`, `/cv/`, `/contact/`, `/search/`, `/navigator/`
and `/playground/`. PL uses `/pl/` plus the corresponding path, with the article
at `/pl/writing/inzynieria-z-ai/`. `/404.html` is shared. The revised pass also
inspected `/evidence/`, `/experience/kaseya-it-glue/` and
`/experience/spree-data-and-access/`, and their PL counterparts in all profiles.

## Findings and disposition

Severity below is an inspection judgment about presentation, not measured user
impact. No factual record, source relationship, publication approval or CV/PDF
bytes were changed.

| Finding / reproduction | Observation and relevance | Disposition |
|---|---|---|
| V01-01 · `/experience/` and `/pl/experience/`; inspect the heading immediately after the unavailable-case notice | The notice border and next section were adjacent with no section margin. The heading visually belonged to the warning rather than the available chronology. | Fixed: 32px separation after a notice; preserve the full warning. [Before](audits/v01/before-experience-pl-mobile.png) / [after](audits/v01/after-experience-pl-mobile.png), PL 390px dark, top 1400px crops. Low severity. |
| V01-02 · PulseLens or any career/case detail; inspect role/date/maturity metadata and accountability | Browser-default regular-weight terms and indented values provided weak grouping; the next term followed immediately. Commercial/independent scope and evidence boundaries were difficult to scan. | Fixed: bold terms, aligned two-column definitions at ≥640px, unindented stacked values with space between pairs below 640px. [Before](audits/v01/before-detail-en-desktop.png) / [after](audits/v01/after-detail-en-desktop.png), EN 1280px light. Low severity. |
| V01-03 · PulseLens detail, scroll to Evidence and limitations / Dowody i ograniczenia | Its nested Contribution and Source relationships subsections were h2s, as large and semantically level with their parent. | Fixed: both become h3, with explicit internal section spacing. All text, IDs, anchors and visible limitations remain. Low severity. |
| V01-04 · `/writing/`, `/projects/`, source panels on `/evidence/`; inspect consecutive records | Article/project entries had little separation beyond paragraph margins; consecutive evidence panel borders touched. | Fixed: 32px between list entries and 24px between source panels. This adds scroll length to already long indexes; it does not hide records or add pagination. Low severity. |
| V01-05 · home at 320/390px; inspect secondary Experience/CV/Contact actions | Inline links had line-height-sized hit areas while the adjacent primary action was 44px tall; wrapping made the secondary action row uneven. | Fixed: action links use inline-flex and minimum 44px height, with existing wrapping/gaps. Keyboard links and their names/destinations remain. Low severity; no touch success claim. |
| V01-06 · experience chronology; compare title, role, dates and summary | Repeated role and dates followed the summary in separate paragraphs, slowing expert scanning of a thirteen-entry history. | Refined: existing role/date text forms a compact metadata line immediately after the title, followed by the unchanged summary. Chronological order and case inclusion are preserved. An inspection preference, not an observed recruiter outcome. |

## Route observations and bounded task inspection

Typography inspection found readable system text, bounded paragraph measure and
underlined inline links in the inspected themes. Long Polish headings wrap
without clipping in the captured views. Heading size/level and definition-list
grouping were the concrete defects addressed above; readability preference is
not evidence of reading speed or comprehension.

Home's Ruby/backend positioning, selected-work primary action, and explicit
experience/CV/contact links are visible. PulseLens is first and remains a
synthetic experiment with numerical results omitted. Desktop hero/aside and
mobile stacked layout are readable; the long mobile introduction still pushes
selected work well below the first viewport. No approved copy was shortened to
manufacture an above-the-fold result. Ten navigation links remain manageable on
desktop and collapse behind an explicitly labeled mobile menu; discoverability
for actual recruiters remains untested.

About separates biography, principles, education and community from their source
limits. Writing exposes AI-assisted drafting/adoption, byline, editorial dates
and unset launch date, with working translated counterparts. CV offers the
existing HTML and PDF paths; no PDF was regenerated. Contact retains the exact
approved direct links. No contact screenshot is republished in this report.
Search and source indexes are long (revised PL mobile about 9,290px and 11,264px
respectively); local search and source fragment links provide alternate entry
points, but long-page wayfinding still needs participant/accessibility evidence.
The shared 404 remains English with an explicit unavailable-translation label
and a home recovery link; localized error recovery is a recorded limitation.

Actual scripted desk journeys at 390px dark in both locales exercised home to
CV/contact/experience, chronology to Tech Lead detail, PulseLens to its local
source, article-to-counterpart navigation, search no-results/reset, FAQ match/
ambiguity/unknown/reset, incompatible project filters/reset, and keyboard
activation of optional Playground controls. Search reset restored 27 records;
project reset restored eight. `SQL` matched one prepared FAQ topic, `PulseLens`
two, and an unknown query none; reset restored all four. Static no-JS checks at
320px dark retained five core/detail/index/FAQ/Playground routes without overflow.
An initial audit-script attempt used a nonexistent `read-only` maturity option;
that was a probe error, not a product defect. The corrected probe uses Swift +
public-contribution to exercise the actual no-match filter state.

The following preserves the original RV IDs and assesses actual destinations;
these are desk observations, never participant completion or comprehension.

| Scenario | Inspected actual path / evidence boundary |
|---|---|
| RV-01 | Home actions reach experience, cleared HTML/PDF CV and contact. Role and specialization copy remains unchanged. |
| RV-02 | Experience → Spark Tech Lead detail gives bounded role/decision/accountability text. The proposed private password-sharing case is not cleared or available; do not treat this route as that case or proof of leadership effectiveness. |
| RV-03 | Projects → PulseLens → local source exposes PostgreSQL/ClickHouse trade-off, independent demo maturity and synthetic-result limit; FAQ SQL reaches its excerpt. No commercial outcome is inferred. |
| RV-04 | Spree case exposes merged migration/model/access changes; Playground query and migration lessons stay synthetic and optional. Neither executes a real database/migration. |
| RV-05 | Kaseya detail provides bounded owner-reported API/integration scope; Playground retry is prepared educational behavior. The proposed private integration case remains unavailable; no verified commercial retry policy is claimed. |
| RV-06 | Spree case/contribution and WebMCP routes retain PR/source links, author scope and non-sole-authorship limits. No external project tests rerun. |
| RV-07 | Adapter/Feedback Inbox and factual article retain human-accountability and unknown AI contribution limits. No private workflow internals or productivity claim. |
| RV-08 | Career detail metadata, project maturity/scope and CV technical-focus text distinguish approved commercial history from independent experiments. No new proficiency or held-title inference. |
| RV-09 | EN/PL navigation retains corresponding core/article routes and theme selection. Shared English 404 limitation remains as above. Translation maintenance and real-language task comprehension remain untested. |
| RV-10 | Playground displays synthetic boundaries before optional controls; PulseLens distinguishes documented synthetic workload from achieved production result. No participant interpretation is established. |

## Verification and remaining gates

`npm run validate` passes: strict checks report zero errors/warnings/hints, lint,
**278 unit tests**, content/publication guards, **71 HTML pages**, exact approved
PDF bindings, local links/anchors/assets, metadata/alternates/RSS/sitemap and
no-remote-runtime checks. No dependency, content registry, PDF, workflow or
production configuration changed. Shell syntax, adapter contracts, workflow
leak/doctor and diff whitespace checks pass. The new browser regression covers
both locales/themes at 320px and 1280px: action targets, notice spacing, semantic
evidence hierarchy, metadata layout, list/panel separation and actual-route reflow.
All 100 local installed-Chrome browser tests pass; the full suite covers
keyboard/focus, axe, forced colors/reduced motion, static/blocked enhancements,
PDF downloads/parity, actual content and optional demo failure/recovery. The
local command used the documented installed Chrome executable override with
`npx playwright test --project=chromium --workers=2`. Ubuntu CI verifies the
three configured engines separately; final head/check evidence belongs in the PR.
An OS-network-denied rebuild passed and reproduced all 86 output file hashes.
Independent read-only review inspected the full diff, report, all four committed
screenshots and captured metrics/probe evidence: no actionable findings. No
material decision remains open for this bounded handoff.

Actual home direct HTML/CSS/JS response bodies total **5,616 gzip B**, versus
G14's 5,455 B (**+161 B**): direct CSS 2,234 B and JS 760 B. All-emitted CSS is
2,435 B, JS 11,381 B; home plus all emitted assets is bounded by 16,438 B.
These are response-body compression measurements, not headers/transport, CWV or
field evidence. No new runtime or eager optional demo loading was introduced.

REQ-001–014/019/020 gain bounded actual presentation and journey evidence;
VAL-009/010/011 gain rendered locale, hierarchy, reflow/fallback and regression
checks. Canonical acceptance text and all historical IDs remain unchanged.
VAL-010 remains PARTIAL: full screen-reader listening (including both PDFs),
real 200%/400% browser-UI zoom, native contrast and physical devices still need a
human accessibility reviewer with the owner before acceptance. Keyboard/axe/
media/viewport checks supplement those tasks. VAL-007 is NOT RUN with evaluators;
HYP-001–008 remain UNTESTED and field CWV UNKNOWN.

The owner/research lead must separately resolve DG-02 private storage, access,
consent, retention/deletion, capacity and pilot authority before outreach or
collection. The [G14 gate table](factual-integration.md#stage-14-gates-owners-and-triggers)
retains owners and triggers. D-022 operational decisions and REQ-015/016 P2
services stay deferred. V01 does not close stage 14 or authorize launch.
Rollback is a signed forward revert PR; public record/PDF bindings remain intact.
