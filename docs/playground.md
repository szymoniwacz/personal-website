# G06 educational playground

Goal [#14](https://github.com/szymoniwacz/personal-website/issues/14) is authorized
for local implementation, validation, review and one PR after bootstrap #17 and
G05 #23 merged into main `4839ea7`. G05 PR CI 47505476775 and post-merge CI
47506414712 succeeded. No merge, deployment, later goal or factual publication
approval is included.

## Examples and editing

`/playground/` and `/pl/playground/` contain six original synthetic educational
examples. Every explanation, prepared Ruby/query result, terminal command and
migration stage is static HTML. Conventional links reach projects, about and
writing; the terminal is an optional additional route. Navigation, reciprocal
language metadata, sitemap, noindex and the fixture origin use the existing
release manifest. The existing search index remains limited to its approved
fixture/core/article corpus; Playground is reachable through ordinary navigation.

- Terminal recognizes exactly `help`, `projects`, `skills`, `about`, `clear`,
  ignoring case and surrounding whitespace. Inputs are limited to 80 characters.
  Unknown text receives a fixed response; it is never evaluated or echoed.
- Ruby provides two prepared `map` input/output cases, including empty input.
  There is no editor, Ruby VM, shell, eval or arbitrary execution.
- Analytics totals ten invented events with all/read/retry/missing category
  choices. Percentages always use all ten events; these are neither visitor
  analytics nor owner achievements. No telemetry or visitor data is collected.
- Retry is a synchronous calculation over prepared HTTP sequences, not a network
  integration. Only 429/503 retry; at most three attempts and 60 virtual waiting
  seconds. Waits are the greater of exponential backoff and Retry-After. Numeric
  seconds and HTTP dates use fixed virtual UTC time (1 January 2026); elapsed
  virtual time advances when retrying. Malformed/missing hints use backoff;
  past dates add no server wait; waits over budget stop rather than retry early.
  Real policies need context, idempotency, jitter, timeouts and validation.
- Database lesson 1 compares unscoped/lazy, paid-scope/lazy and paid/preload
  prepared Rails code. Invented counts 4/3/2 assume exactly three orders, two paid,
  distinct customers and no query cache. This is not a real query measurement,
  benchmark, optimization guarantee or skill assessment.
- Database lesson 2 advances expand/backfill/switch/contract to a conceptual end.
  Backfill failure blocks advancement, retains a checkpoint and old reads, and
  recovery resumes at backfill. Reset returns to expand. Text explains conceptual
  schema/row locks, compatible readers, synchronized writes and destructive
  contract limitations. Controls do not verify preconditions, model real locks,
  execute a migration or establish database safety.

Edit prepared logic in `src/lib/playground.ts`, bilingual copy in
`src/lib/playground-content.ts`, static equivalents in `Playground.astro`, and
optional DOM behavior in `src/scripts/playground.ts`. Keep the two database
lessons bounded. Review EN/PL together; update text equivalents whenever a
scenario changes. Do not copy private source material or real measurements into
fixtures. Real examples, claims, CV/contact and third-party assets still need
item-level accuracy, confidentiality, wording and rights clearance.

## Loading, keyboard and failure behavior

A small page-specific loader reveals the Load local controls button only when
JavaScript works. The larger demo module is dynamically imported on activation;
controls stay hidden until enhancement succeeds. A load failure leaves the
explanations and ordinary links intact, announces unavailability and enables
another load attempt. Browsers may cache a failed module import until reload;
reload the page if retry still fails. No optional demo code loads on home.

Native labels, inputs, selects and buttons support keyboard operation. Submit
with Enter or the action button; reset restores prepared defaults and focuses
the primary control. Output uses text nodes and polite atomic status regions.
The terminal clear action only clears its own response. Migration completion and
failure disable advance; recovery/reset are explicit actions. There are no timers,
animation, custom keyboard traps, query storage, URL encoding or external calls.

## Validation and limits

REQ-013/018/019/020/021/022/024 and VAL-008/010/011/012/013 are covered within this
synthetic capability boundary. Unit tests cover allowlist/hostile input, prepared
empty cases and query fixtures, synthetic empty filtering, Retry-After malformed,
past/future/over-budget values, bounded attempts, migration order, immutable
checkpoint recovery and reset. Browser tests cover keyboard/load/reset,
EN/PL, static no-JS links/text, failed optional module, narrow reflow and axe.
RV-04/05/10 assertions check database/retry destinations and explicit synthetic,
skill/safety/outcome limitations; RV-01–RV-10 remain desk-derived scenarios, not
observed participant comprehension or hiring success.

Run pinned Node 22.23.5/npm 10.9.9: `npm run validate`, then `npm run test:e2e`
on a supported host. Existing content/publication/output/link checks remain.
`check:output` retains conservative all-emitted JS/CSS/home budgets; optional
activation bytes are recorded separately from initial home/page resources.
Execution counts, actual browser observations and measured bytes are recorded
in the PR handoff. Gzip output sizes exclude HTTP headers/cache and are lab proxies,
not CWV, field p75 or production performance evidence.

Actual execution: `npm run validate` passed strict checks, ESLint, 131 unit/command
tests, content/publication checks and the 36-route static build. All 41 local
Chromium journeys passed against the stable build, including the original five
playground cases and prior regression suites. Linux PR CI then twice reported a
Firefox page crash when optional controls loaded after repeated axe scans in one
page session (122/123 cases passed); push CI on the same commit passed all 123.
The eight locale/theme/static-or-enhanced scans now run in separate fresh pages,
retaining every scan and reflow assertion. After this test-only isolation, strict
checks, lint and all 12 focused Chromium playground cases passed locally. The
configured suite now has 48 cases per engine; final Linux CI results are recorded
in the PR handoff. This isolation did not resolve Firefox crashes: subsequent
CI still crashed during enhanced axe scans. The documented native ARIA reflection
regression in [Playwright #43967](https://github.com/microsoft/playwright/issues/43967)
and [#44135](https://github.com/microsoft/playwright/issues/44135) matches the pinned
Firefox 159/build 1572. Its fixed browser build is on the development branch; npm
latest stable was still 1.65.2 at this check. Development-only `@playwright/test`
and its explicit axe peer `playwright-core` are now pinned together to the reported
last-good stable 1.64.1 (Firefox 157/build 1555), with all scanner rules and engines
retained. A direct ARIA-reflection/role-lookup assertion guards this boundary.
Mixed core versions initially produced type mismatches; the explicit peer pin
keeps one deduplicated version. Installation reported zero known vulnerabilities.
With the aligned pin, full `npm run validate` and the 12 focused local Chromium
cases (including the direct reflection assertion) passed; typecheck/lint also
passed after the assertion was added. No application or CI configuration changed. Revisit this pin after a stable
Playwright release includes the fixed Firefox build and the complete suite passes.
Shell syntax, adapter contracts,
workflow doctor, workflow leak and whitespace checks passed.

Actual local measurement (Node 22.23.5, Chrome 150.0.7871.125, macOS 12.7.6):
with browser cache disabled, home requested only its HTML, shared CSS and shell
controls. Playground initially added its HTML, scoped CSS and small loader.
Activation requested exactly one additional local JS module, with no external
request. Gzip sizes recomputed from actual response bodies matched the build:

| Boundary | Gzip bytes |
|---|---:|
| Home HTML + directly linked JS/CSS | 4,505 |
| Playground HTML + directly linked JS/CSS before activation | 8,261 |
| Optional module requested after activation | 5,896 |
| All emitted JS (includes optional, search and filter code) | 8,983 |
| All emitted CSS | 2,224 |
| Home HTML + all emitted assets, conservative budget check | 13,181 |

The desktop introduction/limitation/navigation view and Polish dark backfill-failure
state were visually inspected at 1280px and 320px respectively; document
scroll width was 320px. The browser accessibility snapshot exposed disabled
advance/failure buttons, an enabled checkpoint recovery button and the full
Polish failure status. These are rendered/semantic observations, not a human
screen-reader listening result or participant comprehension evidence.

Manual screen-reader listening, physical-device and browser-UI zoom acceptance,
participant comprehension and full release validation remain unperformed.
Automated accessibility assertions inspect semantics and axe, not actual assistive
technology experience. No empirical HYP, publication or research gate closes.
D-022 domain/DNS, provider/costs, production configuration and deployment remain
separate. No live database, Ruby, migration or external API was exercised.

## Maintenance and recovery

Changes require a reviewed branch, bilingual prepared/static equivalence checks,
unit and browser validation, source/output inspection and asset-budget checks.
Keep dependencies unchanged unless separately justified. Use `git log --
src/lib/playground.ts` to inspect prior versions. Recover with a new signed
forward correction or revert in a reviewed PR, rerun validation and obtain human
merge; never rewrite published history. A broken enhancement can be removed
while retaining the static explanations and links. Deployment rollback remains
outside this goal.
