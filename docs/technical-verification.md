# V04 technical, privacy and performance verification

Goal [#42](https://github.com/szymoniwacz/personal-website/issues/42) reverifies the
factual preview after V03. This records bounded engineering evidence, not a
production security assessment, WCAG/PDF certification, field CWV result or
stage 14 acceptance. Canonical REQ/VAL/RV/HYP text and historical IDs are preserved.

## Authority and baseline

The owner authorized canonical local execution and verified technical/security/
privacy/performance fixes, signed push, PR creation, issue comments and remote CI.
Human review/merge remains required. No auto-merge, deployment, indexing, outreach,
participant collection, production configuration or additional factual publication.

Dependency preflight: READY on `main` / `020dc7327fe3defc60494cbcd91736cb44cddfc0`.
G14 [PR #38](https://github.com/szymoniwacz/personal-website/pull/38) is merged as
`677a3be8ee14cc892ddde61a6c070d34a5a280f6`, with successful actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787).
Predecessor #41 / [PR #47](https://github.com/szymoniwacz/personal-website/pull/47)
is merged as `020dc73`, with successful actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47643993752).
The required code exists in the examined branch. No owner `Changes:` amendment
or competing execution was found before implementation. Merge does not clear
V03's human accessibility checks or any empirical gate.

Executed 2026-12-06 on macOS 12.7.6 (21H1320), x64, pinned Node 22.23.5/npm 10.9.9,
Playwright/core 1.64.1, axe 4.14.1 and installed Chrome 150.0.7871.125. Installed
Chrome is observed compatibility on this OS, not supported bundled-browser/macOS
evidence. Ordinary Ubuntu CI verifies the configured Chromium/Firefox/WebKit
engines; final remote head/signature and CI evidence belong in the PR handoff.

## Verified defects and fixes

| Finding | Actual reproduction | Correction and preserved regression |
|---|---|---|
| Executable HTML and unreviewed submission could pass the output gate | Temporary actual home-output mutations containing `onclick="void 0"` and a form action to `//unapproved.invalid/` each passed `check:output`. | Check opening tags and attributes against the current reviewed native HTML vocabulary. No event handlers, inline style, alternate submission/beacon attributes, active embedded elements or redirect metadata are permitted. Quoted values are consumed together so escaped code/public text is not treated as executable markup. Exact local module and external destination checks remain separate and unchanged. |
| CSS resource loads bypassed the no-remote-runtime check | An actual emitted stylesheet with a protocol-relative `@import`, or a `url(//unapproved.invalid/pixel)` background, passed the checker. | Current styling uses system fonts and CSS colors/shapes, with no approved CSS resource load. Reject imports/resource functions and escapes that could hide their spelling. Comments are excluded from this check. Future CSS resources/escapes need a reviewed policy update. |
| Non-regular output entries were ignored | A temporary `dist/unreviewed-link.txt` symlink to the harmless repository LICENSE passed the output check. It was never served or published. | Fail on symlinks and other non-regular entries before scanning output. A unit case constructs a real temporary regular tree and symlink without following it. |
| Optional Playground retry could not recover | In installed Chrome, abort the optional module, restore the route, and activate the offered load button again: the same error remains and zero forms appear. The document retains the failed module import. | After failure, restore keyboard focus and offer an explicit localized **Reload page to retry** action. A fresh document retries the same reviewed local module; no cache-busting URL or remote service is introduced. Then load controls normally. EN/PL keyboard tests prove failure, retained text, reload, persisted theme and six working forms with focus on the command input. |

Every temporary output mutation was restored. The repaired checker rejects all
four original active-markup/CSS probes, the symlink and the existing remote-script
negative control; positive output checks pass. Thirty-eight new unit cases cover
these families, escaped CSS spellings, alternate active markup, quoted/escaped
public text, ordinary generated markup/CSS and real filesystem entry types.
Independent review also exposed noncanonical attribute spellings that the initial
guard accepted but downstream double-quoted URL checks did not inspect. The
correction fully consumes lowercase attribute syntax, requires exact double-quoted
assignments, and limits boolean attributes to the emitted vocabulary. Eight
additional copied-output CLI probes passed the original checker and are rejected
by the correction; the served build was not mutated. Independent re-review found
no remaining actionable findings and separately accepted all 71 actual HTML pages
and both stylesheets.

These are verification-gate defects and an actual enhancement recovery defect.
No exploit against the existing factual pages or private-data disclosure was
observed. Ordinary content already uses Astro escaping; the sole `set:html`
renderer escapes public CV text and double-quoted destinations from its validated
projection. Interactive output uses text nodes. The gate remains specific to this
project's generated output, not a general HTML/CSS/JavaScript sanitizer, secret
scanner or defense against arbitrary malicious source/build-tool changes.

## Technical and privacy checks

- Pinned baseline strict/lint/278 unit/content/build checks passed. After the
  fixes, strict/lint, all **316 unit tests**, content and the **71-page** build/
  output checks pass. No timeout or validator was weakened.
- Locked `npm ci --offline --ignore-scripts` succeeds from a populated cache:
  386 packages added, 387 audited including the root. The current lock contains
  459 dependency entries, all with npm registry URLs and integrity fields; npm's
  separate advisory response reports zero known vulnerabilities on this date.
  This is an advisory result for the lock, not a supply-chain security guarantee.
  Astro is build tooling for static output; these packages are not all shipped to
  browsers. No dependency, lockfile, workflow or permission change.
- Two builds run under an OS sandbox denying network access produce byte-identical
  SHA-256 maps for all **86 emitted files**. Test fixtures remain in `.test-dist/`;
  the ordinary build contains factual routes plus explicitly educational examples.
- Actual output review counts **64 external anchors to 29 unique reviewed
  destinations**, all with `noreferrer`; the 210 absolute metadata links use only
  `preview.invalid`. The normal checker retains exact per-page/locale contact,
  source, PDF and metadata exceptions, local route/anchor/asset checks, exact XML
  feeds/sitemap and draft/private-workflow/retired-fiction exclusions. Third-party
  availability and external project behavior are not inferred from link strings.
- Fresh read-only PyMuPDF 1.27.2.3 extraction verifies both unchanged CV artifacts:
  exact hashes, normalized text, EN/PL language, structural root, approved links,
  two A4 pages each, no images/embedded files/active script/form objects and page
  bounds. EN is 60,416 bytes; PL is 64,463 bytes. Existing served-download tests bind
  the exact bytes to HTML text and the manifest. Actual PDF listening remains pending.
- The bounded credential-pattern scan of repository tracked/new text found no
  matches for selected token/access-key/private-key patterns. Private ignored
  workflow/original inputs were excluded. This and the workflow leak check are
  not comprehensive secret or rights audits; no private input was introduced.

`tests/e2e/technical.spec.ts` exercises every actual route plus 404, in EN/PL with
scripts enabled, all page scripts blocked, and JavaScript disabled. It records
browser requests, rejects any external origin, and checks static content/navigation/
form fallbacks. Enabled paths exercise hostile synthetic canaries in search,
navigator and terminal, resets, theme and lazy demo activation. Instrumentation
checks transport/database/service-worker API use, storage write keys and final
storage/cookies without logging query values. Only explicit theme changes persist;
queries stay out of request URLs and storage. No PDF or optional demo module is
requested before an explicit action. These are bounded exercised paths, not proof
that arbitrary future code cannot send data.

The eight focused privacy/recovery cases and all **115 final installed-Chrome
browser tests pass**. Independent review found one parser gap, corrected and
re-reviewed with no remaining actionable findings. Supported three-engine CI and
remote signature/head results are recorded in the PR handoff. Existing checks also exercise no-JS/source/counterpart paths,
keyboard/axe/reflow/media, storage denial, search/filter unknown/reset states,
snapshot fallback logic, all six demos and static alternatives.

## Payload and reproducible local lab

Actual gzip response-body reconstruction and all-emitted asset budgets:

| Measure | Before | After | Existing budget |
|---|---:|---:|---:|
| All emitted CSS | 2,437 B | 2,437 B | 40 KiB / 40,960 B |
| All emitted JS (conservative, includes optional code) | 11,381 B | 11,441 B | 50 KiB / 51,200 B |
| Home HTML plus all emitted CSS/JS | 16,440 B | 16,500 B | 500 KiB / 512,000 B |
| Home HTML plus direct assets | 5,618 B | 5,618 B | Same home total budget |
| Home direct JS / CSS | 760 / 2,236 B | 760 / 2,236 B | Same JS/CSS budgets |
| Playground HTML plus direct assets | 8,779 B | 8,839 B | Home budget does not assert a Playground target |
| Optional demo activation module | 5,896 B | 5,896 B | Separately loaded on request |

The 60-byte gzip JS increase buys actual error recovery. No budget or measured
performance defect was established, so no speculative optimization was made.
PDF sizes above are separate explicit downloads, not eager home requests.

Reproduce `tests/e2e/integration.spec.ts`'s lab test with the pinned tools. It opens
three fresh, cache-disabled browser contexts per profile, sets CDP CPU/network
conditions, records every response body/request type and load/FCP timing, and
reconstructs gzip with Node's `gzipSync`. Routing disables HTTP cache and blocks
external requests. The two profiles are 1280×900, device scale 1, CPU 1× and no
network throttle; and 390×844, device scale 1, CPU 4×, 150 ms latency, 1.6 Mbps
down / 750 Kbps up. The latter is a lab emulation, not a physical mobile device.

Three actual samples per profile on the environment above:

| Profile | Load event range | FCP range | Reconstructed response bodies |
|---|---:|---:|---:|
| 1280px, CPU 1×, unthrottled loopback | 271–317 ms | 328–364 ms | 5,618 B gzip in each sample |
| 390px, CPU 4×, 150 ms, 1.6 Mbps / 750 Kbps | 938–1,099 ms | 980–1,156 ms | 5,618 B gzip in each sample |

Each sample requested four resources: HTML, one stylesheet, the theme bootstrap
and shared controls. Response-body reconstruction is HTML 2,622 B, CSS 2,236 B
and JS 760 B gzip. No eager PDF, optional demo or external request was captured.

Compressed body sizes exclude HTTP headers, transport, cache and actual wire
compression; preview may serve uncompressed bodies. Timings are noisy loopback
lab samples on a shared host. Load/FCP are not LCP/INP/CLS or a production speed
guarantee. **Field p75 CWV remains UNKNOWN**; sufficient post-launch data by device
would be required. Production TLS, headers, provider/cost/DNS and recovery remain
D-022 decisions. No production security, load or recovery claim follows.

## Reproduction, review and remaining gates

Use pinned Node/npm, `npm ci --ignore-scripts`, `npm run validate` and, on a
supported OS after installing test browsers, `npm run test:e2e`. On this observed
macOS setup set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to installed Chrome and run
`npm run test:e2e -- --project=chromium --workers=2`. Keep the built output stable
while serving browser tests. `npm run check:output` checks an existing build.
Offline reproduction after installation uses two `npm run build` invocations
under OS network denial and compares every relative output path/hash.

REQ-010–014/017–024 and VAL-009/011/012/013 gain these technical checks without
rewriting acceptance. Human screen-reader/PDF listening, actual browser-UI zoom,
native contrast and physical devices remain pending under the
[V03 protocol](accessibility-validation.md). All HYP remain untested; RVs are
desk-derived scenarios, DG-02/participant readiness remains open and REQ-015/016
remain deferred P2. [Stage 14 and release gates](factual-integration.md#stage-14-gates-owners-and-triggers)
remain authoritative. Human review is required for the security-sensitive output
gate. Rollback uses a reviewed signed forward revert; published history remains
append-only. No outreach, collection, auto-merge, deployment or stage 14 closeout.

## PR #48 follow-up: fail-closed markup tokenization

The owner's explicit resume identified another gap in `assertPassiveHtml`:
`matchAll` searched past opening tags containing unmatched quotes in unquoted
attribute values. The previous guard accepted, for example,
`<button title=x" onclick=alert(1)>Probe</button>` and
`<form title=x' action=//unapproved.invalid/>Probe</form>`, as well as an
unreviewed `img` tag with the same syntax and an unterminated quoted tag.
Browser error recovery can recognize such unquoted attributes; the output guard
must reject them rather than silently omit their containing opening tag.

Tokenization now starts exactly at every literal `<` and fails if a token cannot
be consumed. Only the canonical emitted doctype and allowed end tags bypass
opening-tag attribute inspection. Comments, other declarations, noncanonical
end tags and incomplete tokens fail closed; public text must escape literal `<`
outside quoted attributes. Complete quoted values still consume embedded `<`,
`>` and single quotes without inspecting their text as markup. The existing
attribute vocabulary and downstream exact URL/module checks are retained.

Sixteen additional unit cases cover both unmatched quote characters, event/form/
resource variants, incomplete tokens, declarations/comments/end tags, surrounding
valid markup and a valid quoted markup-like value. This repairs the existing
generated-output boundary, without changing factual content, assets, runtime,
dependencies, production configuration or the report's security limitations.

Follow-up validation: pinned strict checks, lint, all **332 unit tests** and the
**71-page** build/output check pass. Six actual-home-output mutations are accepted
by the previous guard and rejected by the corrected output CLI. All **86 output
hashes** are restored after the probes and the positive output check passes.
Shell syntax, adapter contracts, workflow doctor/leak and whitespace checks pass.
Independent read-only review reproduced the original skip, checked additional
malformed tokens, accepted every actual HTML page and ran all **54 policy tests**;
no actionable finding remained. Full supported-browser CI for the new signed
forward commit is verified separately in the existing PR #48 handoff. No new PR
or merge is authorized.
