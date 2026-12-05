# G01 foundation and contributor commands

## G14 current routes and regression build

Legacy `/fixtures/` and synthetic career routes are retired from public `dist/`. Browse `/`, `/pl/`, `/experience/`, `/projects/`, `/writing/`, `/cv/`, `/contact/`, `/navigator/` and the educational `/playground/`. `npm run test:e2e` first builds an isolated fixture site into `.test-dist/`, served only by the test harness at loopback port 4322 alongside the factual site at 4321. `npm run build` never loads this separate configuration; output checks reject unexpected files and retired references. Both generated fixture directories are ignored by Git, lint and type checking. Prior foundation examples below describe the historical G01 scaffold.


G01 is merged in PR #19. G02 extends the scaffold under its separate local
authority; [design-system evidence](design-system.md) records current UI,
module output allowances and browser observations. Historical G01 evidence below
describes its original scope.

This is a synthetic static scaffold for [Goal #9](https://github.com/szymoniwacz/personal-website/issues/9),
not a portfolio release. Bootstrap PR #17 is merged in main; this goal was explicitly
started in a local owner session. G02–G08, real career content, publication and
release operations remain separate gates.

## Runtime and dependency selection

Checked 2026-12-05 against official guidance and npm package metadata:

- [Node releases](https://nodejs.org/en/about/previous-releases) lists Node 22 as
  LTS. Pin **22.23.5**, npm **10.9.9**, in `.nvmrc`/`package.json`; engine-strict
  rejects accidental runtime drift. Newer LTS majors are not required here.
- [Astro installation](https://docs.astro.build/en/install-and-setup/) and
  [v7 guidance](https://docs.astro.build/en/guides/upgrade-to/v7/) describe the
  current major. Installed Astro **7.4.14** declares Node `>=22.23.4`, npm `>=9.6.5`.
  The pre-existing Node 22.23.3 was insufficient; it was not used for validation.
- Official Node 22.23.5 darwin-x64 archive SHA-256 verified against
  [SHASUMS256.txt](https://nodejs.org/dist/v22.23.5/SHASUMS256.txt):
  `c53383238206b9ae4db23c5d8a63645e2e753bec8ab51a49cc81939aa64e9422`.
  It was extracted to temporary storage without changing the system installation.
- Actual local host: macOS **12.7.6**, Intel x86_64. Node runs and foundation
  commands pass here. [Node 22 platform policy](https://github.com/nodejs/node/blob/v22.x/BUILDING.md#platform-list)
  lists macOS >=11 but explicitly excludes vendor-EOL OS versions. Treat this as
  observed compatibility on an old host, **not an officially supported macOS claim**.
- [Playwright requirements](https://playwright.dev/docs/intro#system-requirements)
  exclude macOS 12. `npx playwright install chromium firefox webkit` actually failed
  with `Playwright does not support chromium on mac12`. Browser execution requires
  a supported host. Do not downgrade browsers to mask that limit.
- Ordinary validation CI uses **Ubuntu 24.04 x64**, Node 22.23.5, locked npm install
  and current Playwright browsers. Linux support is based on Node's kernel/glibc
  baseline and Playwright's Ubuntu support; actual CI outcomes belong in the PR.
  This is test execution, not a cloud agent or deployment.

Dependencies are exact at the top level and integrity-locked transitively.
Astro supplies static compilation; @astrojs/check plus TypeScript 5.9.3 supplies
strict Astro/TS checks (check's peer range is TS 5/6, so TS 7 was not selected).
ESLint/typescript-eslint/astro plugin lint TS and templates; Vitest tests pure
content behavior; Playwright supplies future journey tooling and a foundation
smoke test; @types/node matches the Node 22 script API. These tools implement the
already selected stack, adding no runtime server, API, database or auth.

Initial install and audit reported **zero vulnerabilities**. `npm ci --ignore-scripts`
is the supported install: the only lockfile install script is optional fsevents;
no dependency lifecycle script is needed by this scaffold. Review package changes
and audit again when dependencies change; a clean audit is not proof of absence
of vulnerabilities. No external fonts, images, tracking or client scripts are used.
Astro telemetry is disabled by the project commands. Lockfile license metadata
was inspected: mostly MIT/ISC/Apache/BSD, with BlueOak/CC0, MPL-2.0 lightningcss
and LGPL-3.0-or-later libvips/Sharp native distributions (including optional
platform variants). These remain dependency licenses, separate from repository
MIT; this scaffold distributes only authored HTML/CSS in `dist/`, not tool
binaries or dependency sources. Revisit notices/licensing before distributing
build tools, containers, optimized assets or other release artifacts.

## Setup and local use

Use a Node version manager to install/select `.nvmrc` (or install that exact
version from nodejs.org), then verify `node --version` and `npm --version`.
Commands target macOS/Linux shells; Windows support is not established.

```sh
npm ci --ignore-scripts
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

Dev/preview bind only to `127.0.0.1:4321`; stop them with Ctrl-C. `--ignore-lock`
keeps these servers in the foreground even when Astro detects an agent terminal.
Visit `/`, `/pl/`, `/fixtures/example/`, `/pl/fixtures/przyklad/` and an unknown
route. Build writes `dist/` containing HTML/CSS and `404.html`; no Node production
adapter is installed. A generic static server can serve this directory; configuring
its unknown-route fallback to `404.html` belongs to the later hosting work.
No production `site` URL or provider has been chosen. Fixture pages carry noindex.

`npm run validate` runs strict typecheck, lint, unit tests, content validation,
static build and output/link checks. `npm run check:content` and
`npm run check:output` can also run separately (output requires a prior build).
After package installation these commands require no network/API. Browser binaries
and Linux system dependencies are a separate one-time test setup on a supported OS:

```sh
npx playwright install --with-deps chromium firefox webkit
npm run build
npm run test:e2e
```

The e2e test follows fixture and translation links, checks the error page and
rejects non-loopback page requests. G02–G08 extend these checks for real journeys;
this smoke test does not establish accessibility or participant success.

## Public content editing and recovery

`src/content/fixtures.json` is the only G01 registry; `src/lib/content.ts` owns its
runtime schema, locale route mapping and release selection. Keep IDs/translation
keys stable across wording edits; slugs are lower-case hyphenated path segments,
EN routes have no locale prefix, PL routes use `/pl/`. Duplicate IDs/routes or
locale members, malformed dates, extra fields and missing published translation
pairs fail. G01 deliberately requires synthetic maturity and bilingual fixture
pairs; later optional article translations need an explicit scoped extension.

Only non-sensitive, rights-cleared content may enter **public Git**, including
excluded drafts. Never paste private CVs, source records or employer material into
this registry. `publicRightsConfirmed`/`publishApproved` are review assertions,
not confidentiality controls or automatic owner approval. Fixture approval applies
only to the original fictional test text. Real claims/assets remain uncleared.

A release includes only `status: published` plus `publishApproved: true` and
confirmed rights. The harmless draft sentinel remains excluded even if its approval
flag changes. Published entries missing approval fail rather than disappearing
silently. Dynamic routes and home links use the same validated release registry;
Astro escapes text, with no raw HTML rendering. Keep evidence references as stable
IDs until later evidence-link support is designed.

Edit approved text/translation together, run `npm run validate`, preview, then
submit a signed reviewed PR. All files in `public/` would be copied by Astro;
G01 intentionally has no such asset directory. The output allowlist rejects
unexpected files, scripts, remote URLs, draft sentinels and workflow paths, then
checks local links/anchors/assets. It is bounded to this simple generated HTML,
not a general HTML sanitizer, secret scanner or substitute for rights review.

Source history is the current backup. Inspect `git log -- src/content/fixtures.json`
and `git show <commit>:src/content/fixtures.json` before restoring anything.
For a published bad change, prepare `git revert <commit>` as a **new signed commit
on a review branch**, validate and obtain human merge. Never rewrite published
history. No production recovery or database migration has been tested.

## Evidence and remaining gates

Local validation: locked install including an offline-cache reinstall; strict
Astro/TypeScript checks; ESLint; 24 content unit cases; five-route static build;
content and local link/anchor/asset/output checks; shell syntax, adapter tests and
workflow leak boundary. Dev returned HTTP 200 for EN home/PL fixture; preview
returned HTTP 200 home and HTTP 404 unknown route. Tests/build were also exercised
with OS network access denied; see the PR for final evidence and CI results.

Local browser execution is unavailable on macOS 12. Linux browser evidence comes
from PR CI. Manual accessibility/screen-reader/mobile/zoom, lab performance,
physical browsers and evaluator sessions have not been performed. RV-01–RV-10
remain desk-derived; no HYP, empirical gate or claim publication gate closes.
VAL-008/011/013 have foundation evidence only, not full product/release acceptance.
D-022 domain/DNS, provider, costs, deployment, production headers/TLS and rollback
remain deferred. Human review/merge is required; no auto-merge or deployment.


## G06 browser-tooling compatibility pin

G06 pins `@playwright/test` and the explicit `playwright-core` axe peer to 1.64.1
to avoid the Firefox 159/build 1572 native ARIA-reflection crash documented in
[Playwright #43967](https://github.com/microsoft/playwright/issues/43967).
The 1.64.1 bundle uses Firefox 157/build 1555. The matching peer pin prevents
mixed-version Page types and duplicate cores. All Chromium/Firefox/WebKit and axe
checks remain enabled; no runtime dependency or CI permission changed.
[Playground evidence](playground.md) records the failed attempts, exact pin and
actual validation. Revisit when a stable bundle includes the Firefox fix; validate
all engines before updating. This is development tooling, not production support
or a waiver of manual accessibility and release gates.


## G08 integration follow-up

The [integration/readiness report](integration-readiness.md) records current
locked offline build, platform/browser reassessment, three-engine CI, lab settings,
requirement coverage and stage 14 gates. The 1.64.1 tooling pin remains intentional;
no dependency or CI permission changed. Historical G01 counts above are snapshots.
