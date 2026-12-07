# R05 rendered visual review and regression evidence

Goal [#57](https://github.com/szymoniwacz/personal-website/issues/57), executed
locally on 2026-12-07. **Owner visual acceptance remains pending.** This report
provides actual rendered review material, not subjective approval or stage 14
closeout. No merge, deployment, indexing or production configuration.

## Baseline and comparison

Dependency preflight: READY on `main` `12558ba567c04afd024e168d66420c5bc44963fc`.
R04 [PR #61](https://github.com/szymoniwacz/personal-website/pull/61) is actually
merged into main and its [post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47806968398)
succeeded. R03 #60 and the R01/R02 work are present in that history and current
code. No competing open PR or existing Goal #57 branch was found. The exact
issue description contains the latest refinements; no owner `Changes:` comments
were present at start. The user expressly authorized this local execution.

[The paired screenshot index](design/r05/README.md) contains 132 before/after
pairs: eleven routes × EN/PL × light/dark × 1440/768/390px. Each pair uses the
same route, theme, system fonts, device scale 1 and initial viewport: 1440×900,
768×900 or 390×844. Full-page JPEG captures preserve all below-fold content;
quality 82 avoids a much larger review-only PNG set. These are browser screenshots
of actual built Astro output, with all lazy images decoded before capture.
They are neither design mockups nor synthetic product UI. The baseline build was
captured completely before rebuilding the changed source. Images are outside
production output. Chrome 150.0.7871.125 on macOS 12.7.6 is observed compatibility;
Ubuntu CI owns supported Chromium/Firefox/WebKit verification.

The comparison reference is the single
[readability-first R01 direction](readability-first-design.md), especially its
HTML/CSS mockups. R03/R04 original captures remain in their historical folders;
the new baseline recaptures their merged result at the requested viewport sizes.

## Refinement dispositions and observations

| Requested refinement | Disposition and rendered observation |
|---|---|
| Meaningful original 2D hero | APPLIED. Four flat CSS symbols represent an application window, connected services, data stores and a review checklist beside the unchanged approved labels. No bitmap, logo, animation, neon or fake architecture claim. Name, role and both CTAs remain in the first viewport. |
| Feedback overview prominence | APPLIED. The project index reuses the homepage's conceptual delivery graphic; the authentic Feedback Inbox screenshot remains on its detail page. Exact Feedback asset permissions were narrowed to detail routes. |
| Complete mobile PulseLens chart | APPLIED. Both responsive variants use the exact complete 660×365 seven-day crop from the reviewed 960px source, preserving every pixel. The raster labels shrink on narrow screens, so a native disclosure provides localized 17/18px HTML values and the full capture remains linked. This is an explicit readability alternative, not a claim that tiny raster text becomes readable. |
| Redundant role labels | APPLIED. Chronology omits a separate role line when that exact role already appears in the title. All twelve dates, titles, summaries and detail destinations remain. |
| Empty related-work sections | APPLIED. Empty related-work placeholders disappear; nonempty related links and all substantive sources, claim IDs, limitations and contribution boundaries remain. |
| Repetitive headings | APPLIED. The index's curated-work heading distinguishes it from the page title. Evidence sections retain distinct provenance/contribution headings needed for navigation. |
| Long repository list | APPLIED. Eight native named disclosures keep source metadata available by keyboard and without JavaScript while shortening the initial index. No client filtering or new runtime code. |
| Calm, readable layout | ALREADY_SATISFIED and preserved. Single-column mobile timeline, normal-size body text, shared restrained palette, distinct article/CV/contact/tool layouts. At 768px the homepage now stacks its compositions early so diagrams retain useful width and the focus panel keeps two columns. The homepage remains long because substantive limits and supporting sections remain available. |

Objective capture measurements are in `before.json` and `after.json` beside the
screenshots. Main text is 18px/29.7px at 1440/768 and 17px/28.05px at 390;
reading content retains the existing 68ch maximum. Image captions remain at least
14px. No capture has document horizontal overflow. Existing browser checks add
320px reflow, 200% root text, text spacing, reduced motion, forced colors,
keyboard/axe and no-JS/missing-image paths. Root-text enlargement does not enlarge
raster labels; the exact HTML table is the alternative. The original source
capture visibly records the seven rows transcribed into that table. Independent
review checked all rows; no metric was inferred from bar heights.

These observations do not prove design preference, native WCAG conformance,
physical-device usability or screenshot readability for every reader. The owner
should review both locales/themes and record acceptance or further revisions.

## Policy, validation and review

The exact image inventory, source hashes/dimensions, route/locale restrictions,
passive SVG policy and license bindings remain enforced. The mobile crop is
regenerated offline by `node scripts/prepare-home-visuals.mjs`; its SHA-256 now
matches the complete desktop crop. No new visual asset group, external request,
source/claim approval, dependency, production setting or CV artifact was added.
The output vocabulary adds only passive `details`, `summary` and table elements
plus `scope`; negative tests retain rejection of event handlers and external
resource attributes. There is no general HTML or asset bypass.

Independent review found a CSS symbol-selector mismatch and an existing browser
journey that needed to open the new repository disclosure. Both were corrected,
with matching geometry/keyboard regressions. Re-review found no remaining
actionable code findings. The complete after set was regenerated after the
symbol and tablet-layout corrections. The unrelated `mise.toml` remains untouched.

Fresh final checks (pinned Node 22.23.5 / npm 10.9.9):

- `npm run validate`: zero strict diagnostics, lint, 338 unit tests and all 71
  output routes, including exact source/contact/CV/localized metadata policy.
- Two `npm run build` invocations under OS network denial: identical SHA-256
  maps for all 105 output files. Network-denied visual preparation reproduces
  all 19 visual/license files and the inventory byte-for-byte.
- R02 inventory audit: 24 source assets retain hashes, dimensions, provenance,
  passive SVG and metadata checks. Unit tests compare every production chart
  pixel to its reviewed crop and reject altered/unapproved images/markup/routes.
- Read-only PyMuPDF 1.27.2.3 extraction: both unchanged two-page A4 PDFs retain
  exact approved SHA-256, normalized text, language and structural tagging, with
  no images, embedded files or active script/form objects. EN: 60,416 bytes,
  `a9c115d54590336119ea1ab6ea120c4682d19cb91bf5e244728330ae69606d77`;
  PL: 64,463 bytes,
  `80a3f45da710067859c2c3727279363aa145533c2d54c9910c17d733a922dfc5`.
- Workflow doctor/leak, adapter contracts, shell syntax, Markdown local targets
  and whitespace checks pass. No reusable workflow or dependency change.

The full installed-Chrome run passed 153 cases; the new no-JavaScript enlarged-text
test initially timed out in the test harness's style-tag load signaling. It now
uses the same test-side root font-size assignment as the existing accessibility
suite. All three affected visual-acceptance tests then pass (including the
no-JS 320px case), and focused lint passes. This correction changes only the test
harness; screenshots and production output are unchanged. The first complete
three-engine CI run then passed 456 cases (two CDP-only lab cases intentionally
skipped outside Chromium) and exposed four new-test races: Firefox/WebKit read
lazy-image dimensions before load. The assertion now uses the existing retrying
image-check pattern while still requiring exactly 660px. Final-head remote CI
results belong to the PR handoff.

The existing lab passed all six samples. At 1280px CPU1 unthrottled loopback,
load was 403–426ms, FCP 476–496ms and reconstructed bodies 17,947 B gzip.
At 390px CPU4, 150ms latency and 1.6Mbps/750Kbps, load was 1,547–1,567ms,
FCP 1,572–1,600ms and bodies 10,530–17,429 B gzip. Native lazy-image requests
vary across samples; the all-assets budget below does not depend on that timing.
These are local emulation samples, not physical-device or field results.

Final static payload: CSS **5,712 B**, JS **11,176 B** gzip; raw visual/license
bytes **126,841 B**. Home HTML plus every emitted runtime/visual asset is
**148,759 B**, within the existing 500 KiB bound. This conservative total includes
images; PDFs are explicit separate downloads. Direct home HTML/CSS/JS is
10,530 B gzip before lazy image requests. These are response-body reconstructions,
not HTTP wire bytes or field CWV. Final browser/lab results, remote signed head
and three-engine CI links are recorded in the PR handoff.

## Remaining human and launch gates

Owner rendered visual approval is **OPEN**. Native screen-reader and PDF listening,
actual browser-UI zoom/native contrast and physical-device checks are **NOT RUN**.
Scripted keyboard/axe/root-text checks are bounded engineering evidence only.
All HYP remain untested, evaluator/participant findings remain absent, DG-02 stays
blocked, field p75 CWV stays unknown, and P2/D-022 operational decisions remain
deferred under [stage 14 acceptance](stage14-acceptance.md). No participant
collection, deployment, indexing, purchases, auto-merge or launch acceptance.

Reproduce captures with the pinned tools, a stable `npm run build`, and
`npm run preview -- --port 4321`; then `node docs/design/r05/capture.mjs before`
on the baseline and `node docs/design/r05/capture.mjs after` on this change.
Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for another local installed Chromium; omit it
on this host to use the documented Chrome path. Run ordinary three-engine
`npm run test:e2e` on a supported OS; installed Chrome here uses the same variable
and `--project=chromium --workers=2`. A reviewed signed forward revert is the
rollback; published history remains append-only and human merge is required.
