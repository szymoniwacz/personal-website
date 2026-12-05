# G12 public CV and contact

## G14 version 2026-12-05.2

The owner explicitly authorized meaning-preserving editorial refinements and the commercial PostgreSQL correction under accuracy, confidentiality and rights checks. CV-02 now describes PostgreSQL among selected technologies and states that commercial PostgreSQL experience is owner-reported; it assigns no employer, duration, proficiency level or impact. Source/claim mappings and exact contact destinations are unchanged. The regenerated layout keeps all CV text, dates, source paths, attribution and limits in logical order with equivalent HTML/PDF. [G14 report](factual-integration.md) records final page counts, page inspection and parity/download evidence. G12 version .1 results below are historical.


Goal [#30](https://github.com/szymoniwacz/personal-website/issues/30), D-039,
owner authorization and bounded review on 2026-12-05. G08 PR #26 remains merged
as `a922c98`; G11 PR #35 merged into main `140d59d`. Both required outcomes
exist in that target revision; prerequisite checks and G11 post-merge run
[47528813324](https://github.com/szymoniwacz/personal-website/actions/runs/47528813324)
passed. No conflicting open PR or prior G12 execution was found. Preflight:
**READY**. No eligible owner amendment existed at implementation start.

## Publication disposition

Only the individually authorized CV-01–05 and CONTACT-01–03 slices are released.
The private handoff and original recruitment CV are excluded from Git. Public Git
is a publication boundary, including draft PRs and noindex output.

| Slice | Released material and accuracy boundary |
|---|---|
| CV-01 | Owner-authored EN/PL profile and professional positioning. Rails since 2009 describes calendar history, including gaps; Senior Software Engineer is positioning. SRC-044, EXP-01–12, ID-01/02 and PROJ-01/03/05 remain the basis. |
| CV-02 | Approved technical focus; independent technologies are grouped separately. TypeScript explicitly says public contribution. No equal proficiency, rankings, certification, Go or Rust claim. |
| CV-03 | EXP-01–12 only, resolved from the released factual registry with exact localized titles, summaries and actual month dates. CASE-05 is outside employment. Open-ended independent work, professional development and gaps remain intact. |
| CV-04 | Released PROJ-01/03/05, CASE-05 and OSS-01 retain exact localized summaries, source paths and limitations. OSS-02 is a concise bilingual equivalent limited to the Maxio fork Braintree nonce lookup; Spree appears once as CASE-05. No invented project periods, upstream employment, sole authorship or production adoption. |
| CV-05 | Owner-reported education and languages, English B2 explicitly self-assessed. The three Rails Girls coaching listings match the already cleared ID-04/05, PE-033/034 and SRC-104–106 evidence. No original diploma/language certificate was inspected. |
| CONTACT-01 | Exact owner-approved professional email destination. Syntax and publication authority checked; no email was sent and mailbox deliverability was not tested. |
| CONTACT-02 | Exact owner-approved LinkedIn URL, including `www` and trailing slash. Anonymous inspection was unavailable; no profile contents, availability or private data inferred. |
| CONTACT-03 | Exact GitHub profile. Fresh anonymous public inspection confirmed the account name Szymon Iwacz and existing repository identity. |

`src/content/cv-contact.json` contains only the approved localized copy,
claim/source mappings and per-slice review records. `src/lib/cv.ts` resolves
released chronology and selected work into **one projection per locale**.
Both formats use the same semantic renderer and visible text; neither maintains
an independent experience list or duplicate dates. Review covers wording,
translation, provenance, bounded accuracy, confidentiality and rights. It does
not independently verify employment, credentials, personal traits or outcomes.
No confidential implementation details, recruitment consent, private locators,
phone/address, location, availability promise, salary, family detail, awards,
uncleared certificates, private interests or third-party media are included.

## Routes, formats and source paths

- HTML: `/cv/`, `/pl/cv/`; version **2026-12-05.1**, reviewed **2026-12-05**.
- PDFs: `/cv/szymon-iwacz-cv-en.pdf`, `/pl/cv/szymon-iwacz-cv-pl.pdf`.
- Contact: `/contact/`, `/pl/contact/`; direct email, LinkedIn and GitHub only.

Home and existing navigation now lead to real pages. Fictional CV fixtures stay
in a separately labeled section outside the public CV and PDF until G14. No
form, tracking, scheduling, external font request or runtime integration is added.
Reserved preview canonical metadata and `noindex, nofollow` remain unchanged.

The PDF is a single-column A4 document with three pages per language, selectable
text, embedded Noto Sans and logical source reading order. Chromium creates
structural tags and headings; the audit checks the actual structure root and
marked-content flag after normalization. This is **not PDF/UA certification** or
screen-reader listening evidence. HTML is the accessible alternative. Source
paths are identical visible text in both formats; they link within HTML and
are plain text in the downloaded PDF because no production origin is approved.
PDF email/profile links are active and individually checked. Establishing
production source URLs remains part of D-022 release operations.

## Reproduction and stale-artifact gate

Normal `npm run validate` / build remains offline after the existing locked
Node dependencies are installed. PDF generation is a separate **local** step;
CI and ordinary build do not launch a browser, fetch fonts or install Python.

```bash
# Existing pinned Node 22.23.5 / npm 10.9.9 environment.
# Generation additionally requires Python 3 + PyMuPDF 1.27.2.3 and Chromium.
# On a supported OS, the existing Playwright browser installation can be used.
npm run cv:generate
npm run validate
npm run test:e2e
```

This run used existing Playwright 1.64.1, installed Chrome 150.0.7871.125 and
PyMuPDF 1.27.2.3 (binding 1.27.2). On this older macOS host, set
`PLAYWRIGHT_CHROMIUM_EXECUTABLE` to the installed Chrome executable. This is
observed local compatibility, not supported bundled-browser/macOS evidence.
The generator blocks network requests and embeds repository-local font data.
PyMuPDF normalizes author/title/language, dates and trailer ID, audits every
page, extracts reading-order text and checks its equality to the projection
before writing the artifact manifest. No temporary browser file or personal
path is committed. Browser/Skia versions may change binary output; regenerate,
review and validate rather than assuming byte identity across versions.

`src/content/cv-artifacts.json` records actual PDF SHA-256, extracted text, links,
page counts, language/title, tag check and tool versions. CI verifies the exact
reviewed PDF bytes in both `public/` and `dist/` against that manifest and verifies
extracted-text equivalence to the current canonical projection. It also binds
the manifest to projection, input, renderer, generation/audit code and font
bytes. A version/content/source/generator change cannot silently leave the
committed PDF stale. CI uses the locally executed extraction evidence bound to
exact PDF hashes; it does not independently rerun PyMuPDF extraction. Browser
journeys additionally compare served HTML text, extracted manifest text and
actual download response hashes. Never hand-edit the manifest to bypass review.

After an authorized content change, update the version/review date and the
normalized metadata date in `scripts/cv-audit.py` for that release, regenerate,
inspect **every page** and metadata/link/privacy audit, rerun validation and
browser tests, then obtain independent review. Withdrawal is fail-closed: a
changed/drafted source with old PDFs stops validation. Remove/update public
artifacts and regenerate/review before publishing a replacement; never leave
withdrawn PDF files at stable public paths. A missing/invalid CV pair keeps the
REQ-007 release blocker.

## Tool and font rights

No npm dependency or lockfile change. Playwright is Apache-2.0 licensed;
[PyMuPDF](https://pymupdf.readthedocs.io/en/latest/about.html) is available under
AGPL/commercial licensing and is used here as an existing local generation/audit
tool, not shipped to visitors. Installed Chrome is a local tool; its binary is
not redistributed. The renderer and audit scripts are repository code.

Noto Sans Regular and Bold are vendored unchanged in `scripts/cv-assets/`,
with their copyright and SIL Open Font License 1.1 in `OFL.txt`. Source:
[notofonts/noto-fonts](https://github.com/notofonts/noto-fonts/tree/ffebf8c1ee449e544955a7e813c54f9b73848eac/hinted/ttf/NotoSans),
revision `ffebf8c1ee449e544955a7e813c54f9b73848eac`.
The [license](https://github.com/notofonts/noto-fonts/blob/ffebf8c1ee449e544955a7e813c54f9b73848eac/LICENSE)
permits embedding and redistribution with its notice. The fonts are embedded
in the PDFs; the original font files are not emitted as visitor assets. No
proprietary system font is embedded. The repository MIT license does not replace
the font license or grant rights to unpublished sources.

## Executed validation and remaining gates

- Strict typecheck, lint, 247 unit/command tests, content and build/output checks
  pass across the existing 80 HTML routes. No script/source/privacy/budget check
  is disabled. New contact exceptions are exact markup on localized CV/contact
  pages; only the two exact reviewed PDF assets are allowed.
- Negative tests cover every review flag (including drafts), unknown fields,
  unapproved/malformed/alternate contact destinations, duplicate/mismatched
  locale, source publication and rights, stale review/version and absent PDFs.
- Eleven temporary actual-output/input probes rejected unapproved email,
  query-bearing LinkedIn, approved contact on About, PDF on contact, wrong-locale
  PDF, altered/missing PDF bytes, stale version, drafted CV, mismatched locale and
  unauthorized phone field. All mutations were restored.
- Local generation audited A4 bounds, exact text/read order, EN/PL glyphs,
  language/title, embedded fonts, actual structural tags and exact direct links.
  Every one of six pages was visually reviewed. No raster images, embedded
  files, scripts/actions, forms, external resources or personal filesystem paths.
- Existing CSS/JS gzip budgets pass: CSS 2,273 B, JS 11,438 B; home plus all emitted
  CSS/JS assets 16,963 B. Home plus direct assets 6,084 B. PDF downloads are
  separate explicit requests; no eager PDF request occurs on home. These are
  compressed-body checks, not wire transfer or field CWV evidence.

All **91 local installed-Chrome browser tests pass**, including actual download
hashes, served HTML/extracted-text parity, no-JS, keyboard, light/dark axe and
320px reflow. The initial reflow run found a displayed contact URL overflow;
wrapping was fixed and older unavailable-state assertions were updated. The
full rerun passes. Desktop EN and mobile dark PL CV/contact screenshots were
visually inspected. A repeat ordinary build produced byte-identical hashes
across all **95 emitted files**.

Independent read-only review of the complete 35-file diff found **no actionable
findings**. The reviewer independently checked authorized wording against the
private handoff, PDF objects/text/hashes/links, font binaries/license and all six
rendered PDF pages, and reran content/output validation successfully. No private
input is staged. Remote head/signature and CI stabilization are recorded in the
PR handoff after completion. REQ-001/007/008/009/018/019/020/022/024 and
VAL-007/008/009/010/011/013 have this bounded implementation evidence. The cleared
CV pair resolves the missing-source/asset part of REQ-007 for this version; it
does not close full accessibility, empirical or release acceptance. Manual
screen-reader listening, physical devices, browser-UI zoom/native contrast,
original employment/credential verification, audience research, all HYP,
DG-02 readiness and D-022 operational decisions remain open. REQ-015/016 stay
P2. G13/G14 require separate local starts after verified predecessor merge.
No merge, auto-merge, deployment, indexing or outreach.
