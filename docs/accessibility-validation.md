# V03 accessibility validation and remediation

Goal [#41](https://github.com/szymoniwacz/personal-website/issues/41) assesses the
factual preview against the existing WCAG 2.2 AA target. This is bounded technical
evidence, not a WCAG or PDF/UA certification, user study or stage 14 acceptance.
Canonical REQ/VAL/RV/HYP acceptance text and historical IDs remain unchanged.

## Authority and prerequisite evidence

The owner explicitly authorized canonical local execution, verified defect fixes,
signed push, PR creation, minimal issue comments and remote CI verification.
Human review/merge remains required. No auto-merge, deployment, indexing,
participant collection, outreach, private input or additional publication authority.

Dependency preflight: READY on `main` / `ae74f986584352864f9c2da19f426248baa33278`.
G14 [PR #38](https://github.com/szymoniwacz/personal-website/pull/38) is merged as
`677a3be8ee14cc892ddde61a6c070d34a5a280f6`, with successful actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787).
Predecessor #40 / [PR #46](https://github.com/szymoniwacz/personal-website/pull/46)
is merged into main as `ae74f98`, with successful actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47570815620).
Both changes exist in the examined branch. No owner `Changes:` amendment or
competing execution was found before implementation. Waiting for predecessor CI
was required; issue closure alone was not used as evidence.

## Environment and reproducibility

Executed 2026-12-05 on macOS 12.7.6 (21H1320), x64, Node 22.23.5/npm 10.9.9,
Playwright/core 1.64.1, axe 4.14.1 and installed Google Chrome 150.0.7871.125.
Pinned Node was selected explicitly from the existing temporary installation;
the default shell Node is 22.23.3. Installed Chrome is observed local compatibility,
not official Playwright support for this OS. Ordinary Ubuntu CI covers the pinned
Chromium/Firefox/WebKit engines; results are recorded in the PR handoff.

Run `npm run validate`, then on a supported OS `npm run test:e2e`. For this local
macOS environment, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the installed Chrome
binary and run `npm run test:e2e -- --project=chromium --workers=2`. Use the
repository's pinned Node/npm. Preview is loopback-only at port 4321; fixture
preview is separate on 4322. Do not rebuild while browser tests serve a build.

The existing suite covers actual core/detail/source, home/About, CV/contact,
writing, search/filter, navigator, Playground, 404, locale and no-JS routes.
Its axe scans cover light/dark, mobile menu and static/enhanced controls;
keyboard paths cover skip, menu/Escape/resize, theme, search/reset, filters,
navigator and all six Playground lessons, including migration recovery.

`tests/e2e/accessibility.spec.ts` adds every actual release route plus 404 at
320 CSS px, in both themes, separately with 200% root text and WCAG-style text
spacing overrides (1.5 line height, .12em letter spacing, .16em word spacing,
2em paragraph spacing). It checks page and internal prose overflow, and retains
named scrollable code regions. EN/PL keyboard tests use real Tab/Enter events
from skip to query through reset, unknown status, focus return and forced-colors/
reduced-motion emulation. No-JS tests cover enlarged factual lists. Emulation
and CSS overrides do not establish native contrast, actual browser zoom,
screen-reader announcements or physical-device usability.

## Verified defect and correction

An all-71-page baseline probe at 320 CSS px with 200% root text found:

| Actual route | Before: document width | Expected maximum |
|---|---:|---:|
| `/search/` | 340 px | 320 px |
| `/projects/` | 340 px | 320 px |
| `/pl/search/` | 341 px | 320 px |
| `/pl/projects/` | 340 px | 320 px |
| `/pl/experience/` | 334 px | 320 px |

Long words in ordinary list-summary paragraphs overflowed their text boxes;
cards and `.reading` views already had wrapping protection. Inherit
`overflow-wrap: anywhere` from main content, allowing exceptional words to wrap
without clipping or hiding content. Preformatted examples retain native
horizontal scrolling. No claim, translation, PDF, source, script, dependency,
lockfile, runtime or CI configuration is changed. The separate baseline text
spacing probe passed all 71 pages; no spacing defect is claimed.

This combined narrow viewport/enlarged-text stress case supports robustness
under REQ-019 and VAL-010; it is not itself a finding that a particular WCAG
success criterion failed under its prescribed browser-zoom conditions.

## Validation results

- Baseline strict checks, ESLint, all 278 unit tests, content and 71-page build/
  output checks passed; all 100 existing installed-Chrome browser tests passed.
- On the unchanged build, the new EN/PL enlarged-text regressions failed with
  the expected 340/334 px overflows. Both spacing and keyboard cases passed.
  Initial no-JS style-tag injection timed out because its load signaling needed
  page JS; the test harness now sets the root text-size style directly while
  keeping page JavaScript disabled. This was a harness correction, not a product
  defect or an accessibility pass.
- After the fix, strict checks, lint, all 278 unit tests, content and 71-page
  build/output checks pass. An earlier run hit the existing snapshot-command
  test's five-second timeout; the complete unchanged rerun passed, with no
  weakened timeout or assertion. All 108 final installed-Chrome browser tests
  pass, including the eight new accessibility cases.
- Shell syntax, adapter contracts, workflow doctor/leak, whitespace and changed
  document relative-link targets pass. No private workflow or dependency change.
- Independent read-only integrated review found no actionable issues and
  independently rechecked both PDF hashes, extracted text, languages and page
  counts. Remote CI evidence is recorded in the PR handoff.

## PDF checks executed

Fresh read-only PyMuPDF 1.27.2.3 extraction checked both exact committed PDFs
against `src/content/cv-artifacts.json`. Each has two A4 pages; SHA-256 and
normalized extracted text match, `/Lang` is respectively `en`/`pl`, and each
has a structural root, one H1, six H2 and 21 H3 tag objects and four link
annotations. Version 2026-12-05.2 is unchanged. Existing download tests bind
served bytes and HTML text to those manifests. Tags, extraction and parity
are technical evidence only: correct listening order, announcements and PDF/UA
conformance are not established. No regeneration was needed.

## Pending human checks — do not mark complete from this checklist

Owner and an accessibility reviewer own these checks before stage 14 accessibility
acceptance. Record date, exact commit/PDF hashes, OS/device/browser, assistive
technology and version, language/voice, display/settings, steps, actual output,
expected output, pass/fail and reproducible defects. Leave unavailable cases
pending; a simulated accessibility tree or viewport is not a completed case.

| Pending check | Reproducible procedure and pass expectations |
|---|---|
| Actual EN/PL HTML screen-reader listening | On an available real desktop reader/browser pair (record it), listen to both homes, experience, one project/case and its evidence source, About, one complete article, CV/contact, search, navigator and Playground. Navigate landmarks/headings/links; verify page language and EN/PL counterpart, clear names, coherent reading order and evidence limitations. Use the keyboard to open/close mobile navigation, change theme, submit unknown/matching queries, reset/filter results and load/run/reset each demo. Listen for status changes once, meaningful counts/errors, focus continuity and accessible code-region scrolling. Repeat essential reading/navigation with JS disabled. Record spoken output, not merely DOM roles. |
| Both complete PDF CVs | Download `/cv/szymon-iwacz-cv-en.pdf` and `/pl/cv/szymon-iwacz-cv-pl.pdf` from the localized HTML CVs; record the exact artifact hashes. In a real tagged-PDF-capable reader with a screen reader, listen to every page in both languages. Verify heading navigation, continuous paragraph/order across page breaks, Polish glyph pronunciation, version/date, source path text, contact link names/destinations and keyboard operation. Compare against the HTML CV. Record the reader/AT pair and actual spoken order; tags/extraction alone cannot pass this row. |
| Real browser-UI 200% and 400% zoom | On a real desktop browser, start with a 1280 CSS-px content viewport at 100%, record the actual viewport/window and display scale, then set browser UI zoom to 200% and 400%. Repeat representative EN/PL home, experience, project/evidence, long article, CV/contact, search/filter/navigator and enhanced Playground. Reach all content/actions without clipping, overlap or two-axis page scrolling; code may scroll in its named region. Check expanded menu, native select/input, focus visibility and status/reset states. Record actual zoom and resulting viewport. CSS root resizing, viewport emulation and screenshot scaling cannot pass this row. |
| Native high contrast and reduced motion | On an available OS with native contrast themes (record actual OS/theme and browser), repeat EN/PL navigation, form controls, empty/error/selected/disabled states and code regions in both themes. Confirm text, essential boundaries, links/current page and visible focus remain distinguishable; exercise the OS reduced-motion preference. The existing forced-colors/reduced-motion media emulation cannot pass native checks. |
| Physical touch and mobile devices | On actual available iOS/Safari and Android/Chrome devices (record models/OS/browser and unavailable pairs), use portrait/landscape, native text enlargement and touch to navigate EN/PL menu, locale, theme, lists, long article, code regions, CV download/contact links and every enhanced control. Verify reachable targets, no overlap/loss, no hover dependency and correct native keyboard/select behavior. Repeat core paths without JS where feasible. Device emulation cannot pass this row. |
| Physical desktop keyboard/browser and visual review | On available real desktop browser/OS pairs, use only keyboard through skip, header, complete navigation, theme, source and PDF links, all forms and demo controls. Verify logical sequence, no traps, clearly visible/unobscured focus and focus return after reset/Escape/resize. Inspect actual text/control contrast, hover/active/selected/disabled/error and target spacing on the factual content. Record coverage and gaps per pair. Automated input events and token math do not complete this row. |

No listening tool, native contrast environment, browser-UI zoom control or physical
device interaction was available in this execution. These rows remain **pending**,
with no invented pass results. A human finding requires a bounded reproduction,
fix and affected automated/manual revalidation before acceptance.

## Trace, maintenance and remaining gates

REQ-007 retains HTML/PDF equivalence evidence with manual PDF acceptance pending.
REQ-008 retains actual language/counterpart coverage; REQ-010 theme/keyboard,
REQ-013 Playground and REQ-014 navigator retain bounded automated evidence.
REQ-019 / VAL-010 gain the enlarged-text/spacing regression and explicit manual
protocol; VAL-011 retains ordinary build, unit and cross-browser CI evidence.
Canonical acceptance text is preserved; none of these records asserts complete
accessibility or empirical acceptance. RV scenarios remain desk-derived and all
HYP remain untested. DG-02, D-022 operational choices and P2 REQ-015/016 remain open.

Rerun the affected checks after content, typography, focus/navigation/control or
PDF changes. Recheck both PDF hashes/listening cases whenever PDFs change. Keep
manual results per environment rather than turning a single pass into a platform
support claim. Rollback uses a reviewed signed forward revert; published history
is append-only. See the [integration gate register](factual-integration.md#stage-14-gates-owners-and-triggers)
and [CV maintenance guidance](public-cv-contact.md).
