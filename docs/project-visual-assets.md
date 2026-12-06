# R02 — Authentic project imagery and original 2D assets

Prepared for [Goal #54](https://github.com/szymoniwacz/personal-website/issues/54),
2026-12-06, following the merged [R01 specification](readability-first-design.md).
Open the local [English gallery](design/r02/index.html) or
[Polish gallery](design/r02/pl.html). The [inventory](design/r02/asset-inventory.json)
records every asset's exact path, SHA-256, bytes, intrinsic dimensions, locale,
source, claim IDs, rights, allowed future routes, reviewed alt text and caption.

This is an asset preparation goal. These files stay under `docs/`, outside
production output; no route, factual registry, CV/contact binding, dependency,
preview/noindex safeguard or release configuration changes. Later integration
must explicitly select these reviewed items and rerun actual page-transfer and
rendered checks. Final subjective visual acceptance remains R05. Native manual
accessibility, empirical, field CWV, privacy/collection and operational gates in
[stage 14 acceptance](stage14-acceptance.md) remain open.

## Item review and allowed use

| Group | Prepared material and source | Individual review / limitations |
|---|---|---|
| PulseLens · PROJ-01 / PE-021–022 | Real local Rails dashboard at public revision `7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7`; original UI, no UI injection or reconstructed values | MIT app, copyright 2026 Szymon Iwacz; synthetic-only isolated stores. Main crops show real range totals. Full detail captures include filters, chart, exact daily values and top event names. Counts are generated demo values, not benchmark, adoption, throughput or production evidence. |
| Feedback Inbox · PROJ-03 / PE-024 | Real local UI at public revision `012dbd250893b1d76c74b1fad12cb5d05491b447`; supplied `db/seeds.rb` | MIT app, same copyright; three synthetic seed items only. Original unstyled UI is preserved. Main crops show category filters and the first actual item; detail captures show all three. No private workflow UI, copied adapter internals or productivity result. |
| Hero · ID-01–02 | Original flat typographic focus map, grounded in cleared identity/positioning | Ruby/Rails, APIs/integrations, data and AI-assisted work. Not an architecture, technology endorsement or new career claim. |
| PulseLens storage · PROJ-01 / PE-021 | Original diagram grounded in pinned README and cleared [portfolio evidence](project-portfolio.md) | Rails branches separately to PostgreSQL application metadata and ClickHouse events. Both stores remain siblings on mobile. Detail routes only; never a third home column beside the dashboard. No atomicity, queue or production guarantee. |
| WebMCP · OSS-01 / PE-005 | Original before/after state-flow illustration from cleared [PR #82](https://github.com/GoogleChromeLabs/webmcp-extension/pull/82), merge `c620d5530bd0d90deb8ad296c6f5b2405c01b1c2` | Completed history retained; pending call stopped at checkpoint. Concept label, no simulated UI, copied code, logo, sole-authorship or Google-employment claim. Does not guarantee absence of all side effects. External tests were not rerun. |
| Spree · CASE-05 / PE-001–003 | Original three-row scope diagram from cleared PR #11182 / #11155 / #11000 and [professional evidence](professional-content.md) | Reference widening, store association for credit, current-user Storefront card collection. Separate contributions, not a workflow chain. No copied code/logo, tenant-isolation, zero-downtime, comprehensive access or sole-authorship claim. External tests were not rerun. |

Each original diagram has distinct EN/PL desktop and mobile layouts, a `title`
and `desc`, large labels and a nearby equivalent in the gallery. Dark frames use
R01's primary/secondary text and restrained blue, with label/position rather than
color alone carrying meaning. Screenshots retain English source UI in both
languages; localized captions describe the same scope without pretending a
Polish product UI exists. Native mobile captures are separate compositions,
not downscaled wide screenshots. SafeLog is optional and omitted from this pack.
No photos, stock media, AI raster artwork, private names/assets or third-party
logos are included. Project names are descriptive attribution, not endorsement.

Public app archives and license files were read at exact reviewed revisions.
Both app licenses have SHA-256
`d2925f36dc431f941c3c0d17b5c9154fd6fa6cc2817a7756d753516f93d1f608`;
the identical full notice is retained in [PROJECT-LICENSE.txt](design/r02/PROJECT-LICENSE.txt).
Retain this notice and pinned source attribution with future use of screenshots.
Original diagrams use this repository's MIT license. Owner delegation covers
these original public-safe diagrams and synthetic captures; it does not clear
other assets or confidential material. Checks here are bounded source/rights
review, not a blanket legal or confidentiality certification.

## Capture provenance and reproduction

The [capture record](design/r02/capture-record.json) contains actual UTC capture
times, browser version, viewport, crop coordinates, selected synthetic totals and
external-request count for each capture. Dates inside Feedback Inbox are the
actual local seed timestamps, not invented project/publication dates. Fresh
reproduction changes those timestamps; capture hashes identify the reviewed
bytes rather than promising byte-identical browser rendering across machines.

Environment: macOS x86_64, Ruby 3.4.13, PulseLens Rails 8.1.4.1 / Puma 8.0.1,
Feedback Inbox Rails 8.1.4 / Puma 8.0.2, Docker Engine 28.1.1, Chrome
150.0.7871.125, existing pinned Playwright 1.64.1 and Sharp from the existing npm
lockfile. No new dependency was added to this website. Feedback Inbox's README
names Ruby 3.2.3; this capture used installed Ruby 3.4.13. Its Bundler 2.4.20
added Darwin platform variants for the same locked gem versions (`ffi`,
`nokogiri`, `sqlite3`, `thruster`), without changing application code or dependency
versions. This host observation is not a claim that the source's advertised
runtime was retested. PulseLens's entire `Gemfile.lock` remained unchanged
(SHA-256 `da7a5629084876d10a8a443c4f7559d7ce60ea0f1ee715edc0e07e0e75d08c70`).

Use fresh temporary directories and only the two anonymous public archives; do
not initialize private submodules, reuse local project databases or copy local
working trees. Example download:

```sh
gh api repos/szymoniwacz/pulselens/tarball/7a8740c536b51a5d0c4dafcc8f34c409b4fa06d7 > pulselens.tar.gz
gh api repos/szymoniwacz/feedback-inbox/tarball/012dbd250893b1d76c74b1fad12cb5d05491b447 > feedback-inbox.tar.gz
```

For PulseLens, extract and use Ruby 3.4.13; install locked gems locally using
`bundle config set --local path vendor/bundle` then `bundle install`. Copy
`.env.example` to `.env`, generate fresh local-only database passwords without
printing them, and keep that file outside Git. Set `POSTGRES_PORT=15454`,
`CLICKHOUSE_URL=http://127.0.0.1:18154`, `PORT=3054`. Copy the public compose file
to `compose.r02.yaml`, change its project name to `r02visual54` and ClickHouse's
host binding to `127.0.0.1:18154:8123`. Keep the pinned images
`postgres:17.12-bookworm` and `clickhouse/clickhouse-server:26.8.46.6`; PostgreSQL
already interpolates its host port. Use new project-scoped volumes and export
`.env` privately, then:

```sh
docker compose -f compose.r02.yaml up -d --wait
bin/rails db:prepare
bin/rails clickhouse:setup
# Copy docs/design/r02/pulselens-demo.rb from this website into the temporary app.
bin/rails runner pulselens-demo.rb
bin/rails server -p 3054
```

The [demo runner](design/r02/pulselens-demo.rb) creates exactly two new synthetic
applications with fixed demo UUIDs, generates their key digests without printing
or retaining plaintext keys, then invokes the application's real
`events:generate` task: **3,000 total events, seed 54, generator v1, UTC
[2026-11-01, 2026-11-08)**. The first application receives 2,000 events and the
second 1,000. The selected first application's exact dashboard totals are
**2,000 events / 212 synthetic users**, consistent in both main captures. This
small visual dataset does not reproduce or replace PE-022's million-event
experiment. Never rerun this runner in an existing database; insertion appends
and the fixed UUID creation will fail rather than silently duplicate a demo.

For Feedback Inbox, extract the other pinned archive into a fresh directory,
install its locked dependencies as above, and run:

```sh
bin/rails db:prepare db:seed
bin/rails server -b 127.0.0.1 -p 3055
```

Only the supplied three synthetic categories/items are used; no real feedback,
logs, credentials or provider calls. Both services bind to loopback. The capture
helper rejects any browser request beyond `127.0.0.1:3054/3055` and requires
HTTP 200 plus the expected selected totals/row counts. No external runtime
request occurred. Source/dependency downloads are setup activity, not visitor
requests. Temporary secrets, app logs, database files and archives remain outside
this repository. No terminal/browser chrome, host paths or real account/user
identifiers appear in the assets; visible UUIDs in full PulseLens captures are
the fixed, explicitly synthetic application IDs from the demo runner.

From the website root, with the two isolated apps running:

```sh
# Set PLAYWRIGHT_CHROMIUM_EXECUTABLE to installed Chrome if bundled Chromium is unavailable.
node docs/design/r02/capture.mjs
node docs/design/r02/prepare-graphics.mjs
node docs/design/r02/catalog.mjs
python3 docs/design/r02/audit.py
node docs/design/r02/verify-gallery.mjs
```

Capture uses 960/600/390px CSS viewports, 1000px initial height, device scale 1,
UTC, en-GB browser locale. Full-page screenshots are retained for 960/390px.
Main crops come from the full-page pixels at 600/390px: PulseLens range-total
panels; Feedback Inbox heading/filter and first item. The exporter never changes
CSS, UI text, metrics or DOM. Lossless local WebP conversion strips metadata by
default; the audit parses RIFF chunks and rejects EXIF/XMP/ICC/unknown chunks.
Original SVG uses only reviewed passive elements/attributes, no stylesheets,
script, event handlers, external references, animation or `foreignObject`.
Raw PNGs are transient buffers, not committed. Crop coordinates and dimensions
are independently compared with the inventory. After capture, stop only these
temporary Rails processes and `docker compose -f compose.r02.yaml stop`; leave
other applications, databases and volumes untouched.

## Responsive use and budgets

Use one main image per project block. Select mobile at 600px and below with a
`picture` source, explicit source/image dimensions, `height:auto`, meaningful
localized alt and the required visible caption. At desktop, display the main
PulseLens crop at about 536px (native width 560px), and Feedback Inbox at about
536px (native width 600px). Main UI text stays close to native size. Do not
squeeze either into a three-column card. At narrow widths preserve native
mobile layouts and nearby text equivalents. Full-page screenshots are for
explicit detail/full-size links; their small UI text must not become the main
thumbnail. Keep the existing project summary/evidence limitations and detail
links visible if an image fails. Treat screenshot totals as demo data, never
headline portfolio outcome metrics.

Diagram desktop sources are 720px wide; mobile sources are 360px wide and
recompose labels rather than shrinking the desktop layout. At R01's 294px
mobile feature interior, equivalent nearby HTML copy remains required, including
for smaller supporting labels. Gallery supports both themes without tinting
source screenshots. Production integration must retain forced-colors text
meaning, no-JS routes and the existing theme/storage behavior.

Existing limits remain **CSS ≤40 KiB gzip, JS ≤50 KiB gzip, home initial transfer
≤500 KiB including images** (REQ-020). Additional targets: **home images
≤300 KiB, first visible image ≤150 KiB**. Image transfer is conservatively counted
as raw file bytes, without assuming further gzip savings. The audit computes
EN/PL desktop/mobile candidate totals for exactly five main visuals: hero,
PulseLens, Feedback Inbox, WebMCP and Spree. Storage and full captures are excluded
from home eligibility, not hidden in a lazy-loading exemption. A future page
must count its actual selected/preloaded image variants, HTML, CSS, JS and all
other initial resources; never add desktop and mobile files to the same preload.

Measured results and integrated verification are recorded below. This pack's
small image cost provides ample headroom; it does not by itself prove a future
layout's total transfer or field performance. No budget or acceptance criterion
has been relaxed.

## Validation and review

Dependency preflight: `READY` on main
`7c21a155c33a3eefa31913addd236c62b3583a00`. Predecessor #53 merged as
[PR #58](https://github.com/szymoniwacz/personal-website/pull/58), with actual
[post-merge CI 47708666796](https://github.com/szymoniwacz/personal-website/actions/runs/47708666796)
passing adapter-contract and product-foundation, including browser journeys.
No previous Goal #54 PR/branch or owner `Changes:` amendment existed at start.

The 24 reviewed files comprise eight authentic lossless WebP screenshots/crops
and 16 original passive SVG variants. Candidate raw image totals:

| Locale | Desktop | Mobile |
|---|---:|---:|
| EN | 21,347 bytes | 21,407 bytes |
| PL | 21,381 bytes | 21,441 bytes |

The largest candidate home image is 12,400 bytes; every detail image is also
below 150 KiB. Hash/dimension/rights-field, exact inventory coverage, SVG
passivity, WebP chunk/metadata and candidate image-budget checks pass. Browser
verification passes all 16 EN/PL × light/dark × 1440/768/390/320px combinations:
images load, no horizontal overflow, no axe AA violations, and no external
requests. All 16 SVGs pass browser text-bound checks. Desktop EN dark and mobile
PL light gallery exports were visually inspected for real UI, unclipped crops,
Polish glyphs, readable labels, meaningful grouping and sibling storage lines.
The first capture exporter clipped images crossing the viewport; it was corrected
to extract crops from the full-page buffer before the reviewed hashes were made.

`npm run validate` passes on Node 22.23.5 / npm 10.9.9: zero strict diagnostics,
ESLint, all 332 tests, released-content/CV/PDF checks and all 71 output routes.
Existing output remains CSS 3,484 / JS 11,441 bytes gzip; home HTML plus **all**
emitted assets is 17,539 bytes gzip. Adding the largest candidate home image set
(21,441 raw bytes) gives a conservative **38,980-byte planning bound**, below
500 KiB. This is a composition estimate for later integration, not measured
wire transfer of an implemented R02 homepage. All inventory routes resolve in
the actual build; none of these review assets is emitted into `dist/`.
Seven focused negative probes reject event attributes, scripts, `foreignObject`,
external references, inline styles, declarations and injected EXIF chunks.

Workflow doctor/leak, all adapter contract tests, shell syntax, changed Markdown
relative links and whitespace checks pass. No private workflow, raw source
archive, temporary database, secret, application log or unrelated user file is
included. Production-browser regressions are left to ordinary exact-head remote
CI because this change does not modify production behavior; gallery browser
checks exercise the new artifacts directly. No external-project test suite,
benchmark, provider request, participant collection or native manual assistive
technology result is claimed.
Independent integrated read-only review found no actionable findings. It compared
the pinned public archive files with both running temporary checkouts, verified
the documented platform-only Feedback lock change and both license hashes,
inspected full desktop/mobile screenshots and diagrams, re-ran the asset audit
and route checks, and confirmed both mobile main images are pixel-exact crops
of their respective full captures. PulseLens's mobile detail faithfully retains
the source UI's horizontally scrolling chart; the exact table and desktop
capture provide all days. No screenshot implies that this native source
limitation was fixed. No deferred material decision remains. Future integration,
R05 owner visual acceptance and the existing manual/empirical/operational gates
are follow-ups, with human review and merge required. Rollback is a signed
forward revert; no database or production migration is part of this PR.
