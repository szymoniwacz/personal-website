# G08 integration and stage 14 handoff

## G14 current factual handoff

The G08 fixture evidence below is historical. The [G14 factual integration report](factual-integration.md) supersedes its missing-content and corpus counts with actual cleared records and executed checks; manual accessibility, empirical, DG-02, P2 and D-022 gates remain open.


Goal [#16](https://github.com/szymoniwacz/personal-website/issues/16), local owner
instruction, 2026-12-05, D-034. This report audits the synthetic G01–G07 build and
records bounded integration corrections. It is not approval to publish personal
claims, collect participants, merge, launch or deploy. Requirement acceptance text
remains in the [canonical register](../.ai/docs/project-requirements.md).

## Dependency preflight

`READY` against main `8be99d8acbe5f39eafc5e787089c909c84ab8302`. GitHub PR merge
state, target `main`, merge ancestry, actual registries/routes/scripts/tests and
successful PR/post-merge CI were checked before implementation. Issues #9–15 are
closed, but closure was not used as proof. No open conflicting PR, existing #16
execution or eligible owner `Changes:` directive was found. The local start
instruction supplies execution authority; no command comment was posted.

| Prerequisite | Merge in main | Passing PR CI | Passing main CI |
|---|---|---|---|
| [Bootstrap #17](https://github.com/szymoniwacz/personal-website/pull/17) | `274fb2e` | [47493445889](https://github.com/szymoniwacz/personal-website/actions/runs/47493445889) | [47494176763](https://github.com/szymoniwacz/personal-website/actions/runs/47494176763) |
| [G01 #19](https://github.com/szymoniwacz/personal-website/pull/19) | `4b4a75d` | [47496865261](https://github.com/szymoniwacz/personal-website/actions/runs/47496865261) | [47498176721](https://github.com/szymoniwacz/personal-website/actions/runs/47498176721) |
| [G02 #20](https://github.com/szymoniwacz/personal-website/pull/20) | `f6c3971` | [47499502096](https://github.com/szymoniwacz/personal-website/actions/runs/47499502096) | [47500332648](https://github.com/szymoniwacz/personal-website/actions/runs/47500332648) |
| [G03 #21](https://github.com/szymoniwacz/personal-website/pull/21) | `a881577` | [47501208872](https://github.com/szymoniwacz/personal-website/actions/runs/47501208872) | [47502203473](https://github.com/szymoniwacz/personal-website/actions/runs/47502203473) |
| [G04 #22](https://github.com/szymoniwacz/personal-website/pull/22) | `b09dd03` | [47503171060](https://github.com/szymoniwacz/personal-website/actions/runs/47503171060) | [47504622449](https://github.com/szymoniwacz/personal-website/actions/runs/47504622449) |
| [G05 #23](https://github.com/szymoniwacz/personal-website/pull/23) | `4839ea7` | [47505476775](https://github.com/szymoniwacz/personal-website/actions/runs/47505476775) | [47506414712](https://github.com/szymoniwacz/personal-website/actions/runs/47506414712) |
| [G06 #24](https://github.com/szymoniwacz/personal-website/pull/24) | `75557e9` | [47509322220](https://github.com/szymoniwacz/personal-website/actions/runs/47509322220) | [47511509416](https://github.com/szymoniwacz/personal-website/actions/runs/47511509416) |
| [G07 #25](https://github.com/szymoniwacz/personal-website/pull/25) | `8be99d8` | [47512358890](https://github.com/szymoniwacz/personal-website/actions/runs/47512358890) | [47513320360](https://github.com/szymoniwacz/personal-website/actions/runs/47513320360) |

## Environment and reproducible commands

Local: Intel x86_64 macOS 12.7.6, Node **22.23.5**, npm **10.9.9**, Astro
**7.4.14**, TypeScript **5.9.3**, Vitest **5.1.2**, axe **4.14.1**, Playwright
**1.64.1** with one aligned core. Installed Chrome **150.0.7871.125** is used
through `PLAYWRIGHT_CHROMIUM_EXECUTABLE`. This is observed compatibility on an old
host, not supported bundled-browser/macOS evidence. Configured ordinary CI uses
Ubuntu **24.04**, the pinned runtime and all three Playwright engines; it is not
cloud Goal execution. No CI configuration, package version or lockfile changed.

```sh
# Select the exact runtime in .nvmrc first.
npm ci --ignore-scripts
npm ci --offline --ignore-scripts --cache /path/to/populated-cache --no-audit
npm run validate
# On a supported OS; browser installation is separate from offline build.
npx playwright install --with-deps chromium firefox webkit
npm run test:e2e
# Reproduce the three cold samples for each lab profile:
npm run test:e2e -- --project=chromium --grep 'repeatable prelaunch lab'
bash -n scripts/*.sh tests/test-adapter.sh
bash tests/test-adapter.sh
bash scripts/check-workflow-leak.sh
bash scripts/ai-workflow-doctor.sh
git diff --check
```

The first offline install used an older cache missing `playwright-core` 1.64.1
and failed `ENOTCACHED`; locked installation into a fresh temporary cache then
reported zero known vulnerabilities and the offline reinstall passed. No lockfile
change or weakened validation followed. Build, strict checks, lint, 135 unit/command
tests, content/publication validation and 38-route link/anchor/asset/output checks
pass. Final browser counts, deterministic build and output-negative results are
recorded below after execution; PR head CI is the final cross-platform handoff.

## Polish search labels

`searchKindLabel` supplies localized option/result type names, including
`Doświadczenie`, `Projekt`, `Studium przypadku`, `Biografia`, `Przykład testowy`
and `Artykuł`. Machine values remain `experience`, `project`, `case`, `about`,
`fixture` and `writing`; `CV` is unchanged. Names do not alter matching or the
public-text projection. The browser test checks the full Polish option set,
project/case counts, result metadata, reset and the ordinary project route.
The static no-JS index receives the same labels. Technical tags/source IDs keep
their original meaning; this is not approval of eventual factual translations.

## Initial theme rendering

Previously, the deferred page module restored saved themes after parsing,
allowing an initial system-theme paint. `theme-init.js?url` now emits one tiny
local synchronous head asset before the body, applying only a saved `light` or
`dark` override. It performs no writes. System, invalid and denied storage follow
CSS; the page module synchronizes the select, handles changes and remains a
fallback if the bootstrap fails. No-JS uses system CSS and static navigation.

The output checker requires one exact head tag per HTML page and verifies the
emitted bootstrap bytes against the reviewed source. Astro's `is:inline` here
means preserve the external script tag, not inline JavaScript; all inline code
and other classic script tags remain forbidden. No remote script, CSP/deployment
setting or generalized output allowance was added. The extra synchronous request
is bounded but can delay parsing on a slow connection; lab samples include it.

Five regressions abort every page module and capture the theme when the body first
appears: saved light against a dark system, saved dark against a light system,
system, invalid and denied storage. Thus a deferred module cannot hide the old
bug. A separate failed-bootstrap test verifies module recovery. These establish
parser ordering and rendered CSS, not a physical display/high-speed video study
or a guarantee against browser/extension/network-specific paint behavior.

## Playwright compatibility reassessment

Rechecked official sources on 2026-12-05: npm [latest stable metadata](https://registry.npmjs.org/@playwright/test/latest)
still selects **1.65.2**. Its [bundle manifest](https://raw.githubusercontent.com/microsoft/playwright/v1.65.2/packages/playwright-core/browsers.json)
still specifies Firefox **159/build 1572**. [Issue #43967](https://github.com/microsoft/playwright/issues/43967)
reports 1.64.1 as last good and a fix expected with the next Firefox roll;
[#44135](https://github.com/microsoft/playwright/issues/44135) is its duplicate.
Issue closure is not proof of inclusion in the stable bundle. The G06 actual
crashes and passing pinned rerun remain the relevant runtime evidence; G08 did
not re-run the known-bad 1.65.2 bundle or install a development release.

Retain exact aligned `@playwright/test`/`playwright-core` **1.64.1**: bundled
Chromium **156.0.8078.4/build 1248**, Firefox **157/build 1555**, WebKit
**27.2/build 2370** on Linux. All three projects, axe rules and the direct
ARIA-reflection/named-role regression remain enabled. Reassess when a stable
release includes a changed/fixed Firefox roll, then validate the full suite in
all engines before updating both pins. This is a bounded compatibility hold,
not a claim that older browsers provide indefinite security coverage.

The [current requirements](https://playwright.dev/docs/intro#system-requirements)
list macOS 14+ and Ubuntu 24.04 support. A fresh local install attempt with a
writable temporary browser directory fails `Playwright does not support chromium
on mac12`. No local Firefox/WebKit success is claimed or emulated by Chrome.

## Accessibility and rendered integration review

Existing cross-engine tests cover light/dark axe scans, native theme controls,
mobile menu/resize/Escape, skip links, hover/active/disabled/error states,
320/640/960/1280px reflow, no-JS and failed-enhancement fallbacks. Core/writing,
search/filter, navigator and static/enhanced playground routes retain their own
axe and reflow coverage. Token tests check unrounded specified text/control/focus
contrast ratios; they do not prove every possible rendered combination.
G08 adds Polish search keyboard focus/reflow under forced-colors and reduced-motion
emulation. There are no text overlays, personal images or external fonts to audit.

Operator-directed Chrome keyboard/visual inspection: Tab first reached Skip to
content; Enter focused `main`; Polish query `artykulu` announced `Wyniki: 1` with
`Artykuł` metadata; keyboard reset returned focus to `query`; Enter opened mobile
navigation, Tab reached the first link and Escape returned focus to `menu-toggle`.
Desktop light main focus, 320px dark open Polish navigation and forced-color search
screenshots were inspected. Links, visible focus, native controls and text remained
readable without horizontal clipping; forced-color query focus was a 3px outline,
reduced-motion transition 0s, document/viewport widths both 320px. Accessibility
snapshots exposed named searchbox, localized options, status and result links.
Screenshots are temporary inspection artifacts, not product assets.

Manual screen-reader listening, actual browser-UI 200% zoom, physical devices and
native OS contrast settings were not available through these session tools.
They remain human acceptance checks, with explicit skips, before REQ-019/VAL-010
can pass. Accessibility-tree inspection is not screen-reader output; viewport
reflow is not browser zoom, and media emulation is not a native-device check.
No WCAG conformance claim follows from axe, token math or these observations.

## Lab profile and budgets

`integration.spec.ts` records three fresh-context cold navigations per profile,
cache disabled, no external traffic, DPR 1: desktop 1280×900, CPU 1, unthrottled
loopback; mobile-size 390×844, CPU slowdown 4, CDP latency 150ms, download
1.6Mbps/upload 750Kbps. This is viewport/network/CPU emulation on a desktop host,
not a physical phone. Chromium-only CDP samples are explicitly skipped in Firefox
and WebKit; all functional/accessibility journeys run in all engines.

Each sample logs browser version, requested paths, raw and gzip response-body
bytes, navigation load timing and Paint Timing entries. The preview server does
not promise HTTP compression: reconstructed gzip sizes measure the compressed
payload budget, not actual on-wire transfer with headers/protocol overhead.
Raw bytes are separately logged. No optional playground module may load on home;
its on-request boundary is also tested by the playground suite. Timing samples
are lab proxies without pass thresholds; CI host timings may differ.

Current static gzip check: all emitted CSS **2,224 B**, all JS **11,438 B**;
home HTML plus all emitted assets **15,719 B**. Home direct assets: JS **760 B**,
CSS **2,023 B**, HTML plus direct assets **4,840 B**. Playground before activation:
**8,556 B**; optional activation module separately **5,896 B**. The all-emitted
bound includes transitive assets and optional code even when unused by home;
direct reports alone exclude transitive imports. Existing JS **50 KiB**, CSS
**40 KiB**, home **500 KiB** budgets remain unchanged and enforced. Lab resource
requests independently check the compressed initial totals including the bootstrap.

Local Chrome results (three samples per profile, 2026-12-05):

| Profile | Home gzip / raw body bytes, each sample | Load event ms, samples 1/2/3 | FCP ms, samples 1/2/3 |
|---|---|---|---|
| Desktop, unthrottled loopback | 4,840 / 13,629 | 288.2 / 356.2 / 264.7 | 356 / 412 / 324 |
| Mobile-size, CPU4 / 150ms / 1.6Mbps | 4,840 / 13,629 | 1272.1 / 1039.2 / 904.6 | 1384 / 1092 / 968 |

Every sample requested home HTML, the 373-byte raw/252-byte gzip theme bootstrap,
one CSS file and the controls module; no optional demo or remote asset loaded.
Parallel local suite activity and host scheduling can affect these small samples;
repeat with the command/profile above rather than interpreting them as a ranking.

Field p75 LCP/INP/CLS by device is **UNKNOWN**: no deployed traffic or sufficient
field dataset exists. Load/FCP lab samples establish no field CWV, interaction
latency, hiring outcome or production performance pass.

## Publication, output and maintenance audit

The release manifest generates 38 HTML routes (including 404), locale metadata,
sitemap and EN/PL RSS from released fixtures. Runtime schemas reject unapproved
published entries, unknown/private fields, bad chronology/identities/relationships
and missing required translations; source references and fork/upstream distinctions
resolve locally. Optional article translation uses explicit unavailable/English-only
states. Search/FAQ project only public text; no draft source object is serialized.
Hostile query rendering, absent-credential answers, cached/stale/error/unavailable
snapshots, bounded retry/migration lessons and failed enhancements retain tests.

Both GitHub allowlist and snapshot cache are empty. No `public/` assets, PDF,
photograph/EXIF, approved factual bio/contact/owner article, real achievement,
credential or new source outcome was introduced. Synthetic CVs and cases are
explicitly fictional. Build output rejects unexpected assets, private workflow
paths, source maps, draft sentinels, remote runtime references, broken links and
unapproved scripts. A bounded tracked/new-text pattern scan found no private-key,
AWS access-key or GitHub-token signatures. Dependency audit reported zero known
vulnerabilities. These are bounded checks, not proof of absence of secrets or a
full security/rights audit; confidential originals must never enter public Git.

Editing, translation keys/paired core approval, optional article translation,
source identities, approval checks, snapshot preparation and local commands were
reviewed in [foundation](foundation.md), [core](content-core.md),
[writing/locales](writing-locales.md), [search/snapshots](search-snapshots.md),
[playground](playground.md) and [navigator](evidence-navigator.md). Source Git
history is the current backup; inspect `git log`/`git show` for the relevant content
before recovery. Use a new signed forward correction/revert on a reviewed branch,
rerun validation and obtain human merge. No published-history rewrite or production
restore drill occurred. Private sources/backups must stay outside public Git.

## Requirement trace and product status

`PASS (technical)` means the stated repository capability was exercised, not
whole-product acceptance. `PARTIAL` means technical fixture evidence exists with
unmet acceptance; `MISSING` means required approved material is absent. `UNKNOWN`
is used for unobserved evidence, `DEFERRED` for separately gated P2. Fictional
content is not substituted for the owner's history.

| Requirement | Status | Evidence and remaining boundary |
|---|---|---|
| REQ-001 | PARTIAL | Static home → experience/CV/contact/projects journeys; actual role/summary/selected work and usable CV/contact await clearance; VAL-007 efficacy unknown. |
| REQ-002 | PARTIAL | Chronology/case/source schemas and no-JS routes tested; real employment dates, scope and PE-linked cases unapproved. |
| REQ-003 | PARTIAL | Index/detail/filter/maturity/limitations/empty states tested; attributable real projects not released. |
| REQ-004 | PARTIAL | Synthetic fork/upstream/individual/team/AI distinctions and sources tested; actual public contribution items await review. |
| REQ-005 | PARTIAL | Article dates/topics/RSS/locale/draft checks pass for labeled fixtures; no approved owner articles. |
| REQ-006 | MISSING | Honest bio/photograph-unavailable route; approved personal bio/assets absent. No EXIF-bearing asset published. |
| REQ-007 | MISSING | Explicit blocker/no-download route and fictional HTML CV only; current owner-reviewed PDF/HTML equivalent/version absent. |
| REQ-008 | PARTIAL | EN/PL core pairing, localized search types, optional English-only article and metadata checks pass; factual translations/capacity unreviewed. |
| REQ-009 | MISSING | Contact unavailability is tested; approved direct email/LinkedIn/GitHub links absent. |
| REQ-010 | PASS (technical) | Native system/light/dark, saved initial rendering, storage denial/invalid, preference changes, no-JS and keyboard tests; broader manual accessibility still open. |
| REQ-011 | PARTIAL | Local published fixture/core/article search and portfolio filters, reset/no-result/privacy/static fallback tested; real corpus relevance/efficacy unknown. Playground/FAQ use conventional navigation, not full-text indexing. |
| REQ-012 | PARTIAL | Pinned identity/cache/provenance/error/stale tooling tested offline; public allowlist/cache empty pending item-level approval, no live refresh exercised. |
| REQ-013 | PARTIAL | Six static/prepared examples, on-request keyboard/reset/failure/text equivalents tested; comprehension and larger optional labs unvalidated. |
| REQ-014 | PARTIAL | Four bilingual deterministic FAQ topics, matching/unknown/ambiguity/source/fallback tested; real public corpus/evaluator relevance absent. No LLM. |
| REQ-015 | DEFERRED P2 | Actual LLM absent; provider/budget/threat/factuality/abuse/privacy gates not authorized. |
| REQ-016 | DEFERRED P2 | Newsletter/scheduling absent; consent and operating decisions separately gated. |
| REQ-017 | PARTIAL | Release-only canonical/hreflang/RSS/sitemap/noindex tested at preview.invalid; production domain/indexing/config deferred. |
| REQ-018 | PARTIAL | Fixture schemas, publication/source/output/private-field negatives tested; no item-level factual/asset clearance or general confidentiality guarantee. |
| REQ-019 | PARTIAL | Axe/token/keyboard/reflow/state/media evidence above; screen reader, actual zoom and physical-device acceptance missing. |
| REQ-020 | PARTIAL; field UNKNOWN | Repeatable lab budgets enforced, optional module separated; no sufficient field p75 LCP/INP/CLS. |
| REQ-021 | PASS (technical) | Locked offline reinstall/build, strict tests, local static output and 404; deterministic comparison recorded below. No required remote API. |
| REQ-022 | PARTIAL | Local-only requests/theme-only persistence, safe text rendering, schema/output/credential-pattern review and audit; no full secret/security assessment or production settings claimed. |
| REQ-023 | PASS (technical) | Existing adapter plus product CI covers pinned install, typecheck/lint/unit/build/content/link/output and all three engines; G08 PR head CI verified at handoff. |
| REQ-024 | PASS (source maintenance) | Editing/translation/approval/preview/tests/source backup/signed forward-revert documentation reviewed; no production recovery claim. |

## VAL and RV evidence

| Validation | Integration evidence | Outstanding acceptance |
|---|---|---|
| VAL-007 | Routes and truthful missing-material states exercised | NOT RUN with evaluators; role/CV/contact findability and comprehension unknown. |
| VAL-008 | Schema/source/attribution/draft/output negatives and content/asset audit | PARTIAL; factual wording/dates/confidentiality/rights/CV equivalence approval missing. |
| VAL-009 | Locale routes, alternate metadata, XML parsing, release-only feeds/sitemap | Technical fixture PASS; production domain/config and factual translations pending. |
| VAL-010 | Automated axe/contrast and bounded keyboard/visual/media/reflow review | PARTIAL; explicit manual screen-reader/zoom/device skips above; no WCAG claim. |
| VAL-011 | Locked offline checks/build, deterministic logic, journeys/fallbacks and maintenance review | Technical fixture evidence only; real corpus/user comprehension not assessed. |
| VAL-012 | Repeatable prelaunch profiles, logged sizes/timings and unchanged budgets | Lab proxy only; field metrics UNKNOWN. |
| VAL-013 | Bounded dependency/credential/output/privacy/rendering audit | PARTIAL; full security/rights and operational assessment absent; P2 services deferred. |

All ten RV scenarios were exercised as desk-derived fixture paths/assertions in
`core.spec.ts`, `writing.spec.ts`, `playground.spec.ts`, `navigator.spec.ts` and
unit tests; none is a participant observation or proof of the owner's skills.

| Scenario | Fixture evidence | Real-world gap |
|---|---|---|
| RV-01 | Home → experience/example role, CV blocker, contact unavailable; no-JS | Actual specialization/CV/contact and evaluator findability missing. |
| RV-02 | Example role → decision/contribution/source links | Actual leadership scope/password-sharing case unapproved; comprehension unknown. |
| RV-03 | Example decision/database FAQ → source, trade-offs and limitations | Real SQL/Spree/PulseLens evidence and outcomes not released. |
| RV-04 | Prepared Rails scope/preload and conceptual migration failure/checkpoint/reset | No real DB/migration execution, safety or skill inference. |
| RV-05 | Case retry text and bounded Retry-After calculations | Actual integration policy/outcomes unverified. |
| RV-06 | Example fork → explicit upstream synthetic source and attribution | Real public contribution inspection/publication still gated. |
| RV-07 | FAQ/project individual/team/AI statements and accountable-human labels | No private workflow or productivity guarantee; real evidence unapproved. |
| RV-08 | Commercial/educational metadata and project context filters | Schema/unit checks cover independent context; released core has no independent-work example. Actual technology/seniority interpretation unknown. |
| RV-09 | Corresponding EN/PL routes, no-JS switch, explicit English-only article; Polish search labels | Factual translation review and sustainable capacity unresolved. |
| RV-10 | Synthetic disclaimers, no-measured-outcome FAQ, prepared query/retry/migration labels | Participant distinction/comprehension untested. |

**HYP-001, HYP-002, HYP-003, HYP-004, HYP-005, HYP-006, HYP-007 and HYP-008 all
remain empirically UNTESTED.** Fixture success, palette math and desk routes do
not test comparative hiring benefit, credibility, language value or demo efficacy.

## Stage 14 and release gates

Technical integration supports preparing a bounded fixture walkthrough after human
review; it does not make the product release-ready or authorize a study. Stage 14
participant collection is **NOT READY**. DG-01/02/08 and prior research limitations
remain in the [gap register](research/discovery-gaps.md).

| Gate / responsible next action | Current state |
|---|---|
| Owner approves claim-level factual copy, dates/attribution/rights and assets | MISSING: categories approved under D-017 do not clear individual publication. |
| Owner supplies/reviews usable PDF + equivalent HTML CV and direct contact links | MISSING: retain honest unavailable states until cleared. |
| Human accessibility reviewer listens with screen reader, checks actual zoom and representative devices | MISSING: fix findings and revalidate affected routes before acceptance. |
| Owner approves participant scope, consent/notice, voluntary recruitment and accommodations | UNRESOLVED; no outreach/collection authorized here. |
| Owner establishes private storage/access owner, retention/deletion/withdrawal and backup boundaries | UNRESOLVED: proposed storage/30-day deletion in prior research is not approved or verified setup. No participant records in public Git. |
| Owner confirms capacity/time and grants separate pilot authority | UNRESOLVED; then a pilot within the proposed 2–3 evaluators can use neutral RV tasks and explicit disconfirmation. No session or success result exists now. |
| Review field measurement necessity and sufficiency after an authorized release | UNKNOWN; no analytics/collection enabled by this goal. |
| Owner revisits domain/DNS, provider/costs, production security/config/recovery and release approval | DEFERRED under D-022 until before stage 15; no launch/deploy/production operations here. |

Source maintenance recovery remains signed forward PRs with human review/merge.
REQ-015/016 and larger labs remain separate future scope. Historical source,
research, publication and D-001–D-033 boundaries are preserved.

## Executed integration results

- Full local installed-Chrome suite: **64/64 passed**, including the nine G08
  tests and all previous journeys. Supported CI runs 64 cases per engine, with
  only the two non-Chromium CDP lab instances intentionally skipped; final PR
  checks/logs are verified and linked in the PR handoff rather than inferred
  from this local result.
- `npm run validate` also passed under `sandbox-exec` with OS network access
  denied: zero strict diagnostics, lint, **135 unit/command tests**, content,
  build and output checks. Two builds produced byte-identical hashes across
  **51 output files**. The populated-cache offline reinstall passed separately.
- Six temporary negative output probes rejected inline code, an unreviewed
  classic local script, deferred theme bootstrap, bootstrap outside the head,
  remote module and changed bootstrap source. Every mutation was restored;
  the positive output check and complete output hashes passed afterward.
- Shell syntax, adapter contracts, workflow doctor/leak, whitespace, changed-doc
  relative links and unique ordered 24-REQ/10-RV trace checks passed. Private
  reusable workflow/submodule contents were not changed or published.

Independent read-only review of all 18 changed/new files found no actionable
issues and independently confirmed the matching 51-file output hashes.
The PR records the reviewed integrated revision, any subsequent findings,
signed commit, final remote head, applicable CI stabilization and diff-risk.
Human review/merge remains required. No merge or deployment was performed.
