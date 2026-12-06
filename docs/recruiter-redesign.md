# Recruiter-first portfolio redesign

Local Agent Goal [#51](https://github.com/szymoniwacz/personal-website/issues/51),
2026-12-06. Baseline: main `7752fbf`. This is a presentation redesign of the
cleared EN/PL preview, with no release or deployment authority.

## Presentation choices

The primary navigation now has five destinations: selected work, experience,
About, writing and contact. CV has a hero action and footer link; all projects
has a showcase and footer link. Search, Evidence Navigator and Playground remain
static, directly linked footer resources on every page, alongside sources/scope.
They retain their existing functionality and no-JS alternatives.

The home hero leads with Szymon's name, approved role and existing tagline. Its
first approved positioning sentence supplies the short introduction; the remaining
sentences appear verbatim in the experience/approach section below selected work.
The two actions lead to work and the HTML CV. The contact section leads to the
unchanged cleared contact destinations.

Selected work retains the approved ID-06 order: PulseLens, AI workflow adapter +
Feedback Inbox, WebMCP, followed by the Spree contribution case. The primary project
has a larger card; each project retains its approved summary, role and maturity/
context, and PulseLens retains the synthetic experiment/omitted benchmark caveat.
The profile source link still explicitly identifies owner-reported positioning.
Principles remain available on About. Homepage writing becomes a simple article
list; educational Playground is available through secondary navigation.

The shared system uses warm neutral light surfaces, restrained green accents,
calmer dark surfaces, system sans typography and a local serif tagline. No font,
image, tracking or runtime network dependency was added. Supporting pages use
editorial dividers and open spacing rather than repeated boxes. Evidence notices
remain visible and readable; their wording and all detailed source/limitation
records are unchanged. Historical design reports describe earlier revisions.

## Verification and limits

Local validation on Node 22.23.5 / npm 10.9.9: `npm run validate` passes with
zero strict diagnostics, lint, 332 unit tests and the 71-route static/output checks.
Shell syntax, adapter contracts, workflow doctor and leak checks pass. The full
Chromium run on installed Chrome 150.0.7871.125 passes 110 scenarios; seven old
heading/palette expectations were then corrected and both affected files rerun
with all nine scenarios passing. All 117 scenarios are therefore covered across
those runs, including the new EN/PL recruiter paths. The temporary test copies
changed only loopback port 4321 to 4323 to preserve the owner's dev server; the
committed Playwright configuration is unchanged. Linux three-engine CI results
belong in the PR handoff.

Rendered inspection includes EN desktop in both themes, PL desktop light,
EN mobile light and PL mobile dark, plus About and Contact desktop layouts.
Screenshots are local review artifacts, not new published site assets.
Independent review found and resolved Safari list semantics with explicit
`role="list"` on the five marker-free content lists; focused re-review is clean.
Existing
strict/content/output/unit and browser tests cover static routes, noindex, PDF
bindings, privacy, no-JS, keyboard, themes, EN/PL, axe and reflow. New navigation
coverage checks five primary destinations, footer tools, the two hero actions,
CV/contact paths and the synthetic experiment caveat without JavaScript.

This visual direction is an owner-requested design choice. Recruiter preference,
hiring effectiveness, all HYP and empirical stage 14 acceptance remain untested.
Native screen-reader/PDF listening, browser-UI zoom/native contrast and physical
mobile acceptance retain the [existing pending gates](stage14-acceptance.md).
No new factual claim, content clearance, stronger evidence inference, PDF change,
production configuration, deployment or merge is included. Roll back via a reviewed
signed forward revert; published history remains append-only.

## Subsequent design direction

Goal #53's [R01 readability-first specification](readability-first-design.md)
supersedes this appearance as the next design reference. It includes concrete
annotated desktop/mobile mockups; it changes no production presentation. The
record above remains evidence of #51, and R05 final visual acceptance stays open.
