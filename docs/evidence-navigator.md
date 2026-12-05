# Evidence navigator — G07

## G14 factual corpus

The public navigator now quotes four prepared topics per language from cleared OSS-02, PROJ-01 and EXP-01 records. Synthetic career topics remain outside release. [G14 evidence](factual-integration.md) records the actual unknown/ambiguous/source/privacy checks. Earlier fixture results below remain historical desk evidence.


The EN `/navigator/` and PL `/pl/navigator/` routes provide four prepared FAQ
topics: contribution/origin, database trade-offs, AI accountability and outcomes.
All current content is fictional. It establishes no owner achievement, title,
credential, expertise, seniority, commercial outcome or productivity measurement.
There is no approved factual career corpus in this implementation.

## Corpus and editing

`src/lib/navigator.ts` defines topic questions, keywords and item selectors.
`src/lib/navigator-registry.ts` builds the public projection from the existing
validated release registry. Only published, approved, rights-confirmed synthetic
core items are eligible. Each FAQ copies the selected item's public excerpts and
limitations and resolves its localized source IDs to ordinary evidence anchors.
Missing sources fail the build; unavailable items omit their topic. An empty
eligible corpus shows an explicit unavailable status and conventional routes.
No raw item, approval object, private locator, research feedback or PE register is
serialized. Real PE IDs remain in research documentation; synthetic sources must
never masquerade as evidence for those real claims. The existing Search route
provides the broader approved public index; this FAQ is a deliberately bounded
subset, not a full-text answer engine.

Edit questions/keywords and their EN/PL equivalents together. Matching uses all
normalized whole words (case/diacritics ignored) against questions and keywords,
without stemming, fuzzy matching, language fallback or semantic interpretation.
For example `SQL` selects the database excerpt; `example` matches several EN
topics. Full prepared FAQ questions match their topic. Arbitrary natural-language
questions may be unknown even if a related excerpt exists. Empty/whitespace input
and reset browse all topics. Punctuation-only, unsupported words, hostile text,
unknown claims and inputs over 200 characters return unknown; nothing is inferred
from failure to match. Multiple topics remain visible in stable prepared order,
with an explicit ambiguity message. There is no generated answer or AI assistant
label, LLM/provider/tool/secret dependency or network retrieval. Future LLM support
remains a separately gated REQ-015 interface decision.

Before adding content, review item-level accuracy, contribution, confidentiality,
wording and rights for **public Git as well as website output**. Publication flags
are assertions, not permissions or confidentiality controls. Current selectors
intentionally reference synthetic examples; factual support requires a separately
reviewed schema and selector extension with approved evidence. Do not copy real
CVs, private sources or employer records into fixtures, including excluded drafts.

## Interaction and fallback

`EvidenceNavigator.astro` renders every eligible FAQ excerpt, its limitations,
full example link and synthetic source anchors as static HTML. Native search/reset
controls are hidden until the page script has built its topic index and handlers.
No-JS or failed-script access retains all static content and ordinary links to
Search, Sources and Playground. No-JS is the baseline fallback, not an unknown
answer. JS filtering changes visibility only; it creates no answer HTML.

Keyboard users submit with Enter or the Find topic button, and reset returns
focus to the query. A polite atomic status announces result count and explicit
browse/matched/ambiguous/unknown/unavailable state. Unknown and unavailable states
retain the conventional links. Input never enters a URL, storage, cookie, log or
request; filtering is in memory in the tab. Status rendering uses fixed text via
`textContent`; Astro escapes corpus text. There are no timers or custom key traps.

## Validation and remaining gates

REQ-014/018/019/021/022/024 and VAL-008/010/011/013 receive bounded synthetic
capability evidence. Unit tests cover known/ambiguous/unknown/unavailable/reset,
whole-word/locale/diacritic behavior, input bounds, source resolution, direct
excerpt fidelity and exclusion of drafts, missing approvals/rights, factual
maturity and unknown private metadata. RV-03/04/06/07/10 desk-derived fixture
assertions check database sequencing, individual/team/fork attribution, AI human
responsibility and absence of measured outcomes. They are not evaluator results;
RV-01–RV-10, empirical hypotheses and audience comprehension remain untested.

Browser tests cover keyboard matching/reset/source navigation, ambiguity and
hostile unknown queries, EN/PL switching, light/dark axe, 320px reflow, no-JS,
blocked enhancement and absence of query requests/storage. Existing search,
publication, locale, metadata/feed, build/link and privacy checks are retained.
Run pinned Node 22.23.5/npm 10.9.9: `npm run validate`, then `npm run test:e2e`
on a supported host. Local macOS 12 system-Chrome observations are compatibility
evidence only; configured Linux CI checks Chromium/Firefox/WebKit. Actual counts,
asset measurements and remote CI results are recorded in the PR handoff.

Manual screen-reader listening, physical-device/browser-UI zoom, empirical,
item-level factual publication and release acceptance remain open. Automated
semantics/axe checks do not establish full WCAG compliance. Reserved fixture
origin/noindex and all D-022 operational/domain/DNS/provider/cost/deployment gates
remain. No collection, tracking, live service, factual publication approval,
subsequent goal or deployment is included.

## Recovery

Inspect `git log -- src/lib/navigator.ts` and the content history before editing.
Recover with a new signed forward correction or revert in a reviewed PR; rerun
validation and obtain human merge. Never rewrite published history. A broken
query enhancement can be removed while preserving static FAQs and source links.
No production deployment rollback is exercised here.

Observed local evidence: pinned Node 22.23.5/npm 10.9.9 passes strict checks,
ESLint, all 135 unit/command tests and the 38-route static build with existing
publication/locale/link/output checks. Adapter contract tests, shell syntax,
workflow doctor, workflow leak and whitespace checks pass. An initial strict
check caught a widened DOM locale type; an explicit Locale annotation fixed it.
The sandbox denied the first preview listener; the permitted local browser run
uses the same built output with loopback access.

Chrome 150.0.7871.125 on macOS 12.7.6 requested only local navigator HTML/CSS/JS.
With browser cache disabled, gzip response-body sizes were HTML 2,380 bytes,
CSS 2,224 and JS 3,004 including the transitive shared normalizer: 7,608 total.
All emitted JS is 11,186 bytes gzip and CSS 2,224; the conservative home-plus-all
assets check is 15,442. Budgets are unchanged. These exclude HTTP headers/cache
and establish no CWV or field performance result. Desktop EN introduction and
320px Polish dark AI excerpt were visually inspected; scroll width remained
320px. The accessibility snapshot exposed the named searchbox, submit/reset,
matching status, FAQ region and localized source link. This is semantic evidence,
not screen-reader listening or participant comprehension.

All 55 local Chromium journeys passed, including the seven new navigator cases
and all existing core, design-system, playground, search and writing regressions.
Configured Linux CI runs 55 cases per engine (Chromium, Firefox and WebKit); the
PR records its final results. No test engine, scanner rule or budget was disabled.
