# P2 — Website Benchmark

Status: bounded P2 Essential closeout approved by the owner on 2026-12-04
(D-013), with documented limitations accepted for this phase only. Essential
sample coverage met with targeted extensions. The owner separately authorized
self-correcting-review auto-merge for PR #4 only and local main synchronization.
No P3, product choice or implementation is authorized. Use the
[evidence](website-benchmark-evidence.md) and
[capture data](website-benchmark-capture.json) to inspect its basis.

## Scope and preparation

The owner's P2 brief authorizes public website research through a review-ready
PR. Prerequisite P0/P1 closeout was approved in D-011 and merged in
[PR #3](https://github.com/szymoniwacz/personal-website/pull/3), local starting SHA
`55616175e7a8c7826d733fa203957e9a55004b06`. The
[benchmark protocol](website-benchmark-protocol.md), [main plan](research-discovery-plan.md),
[literature synthesis](literature-synthesis.md) and evidence rules were read first.
Literature recommendations informed proof, navigation and contribution questions;
they did not select the site's audience or design. Outstanding literature gaps
remain required inputs before dependent positioning/branding/visual decisions.

Use Essential qualitative comparison, no scores, winner, weights or aggregate
ranking. Freeze seven independent author groups and eight starting surfaces
before detailed capture. This extends the four-group minimum to cover Senior,
Staff, Ruby and builder perspectives without switching the entire study to the
12-group Extended profile. Only uncertain observations received extra depth:
Staff role provenance; Ruby contribution vs consultancy presentation; external
article access; focus/resize transitions and an external link opening a new tab.
No paid tools, accounts, outreach, participant recruitment or personal-data
collection. No code/demo execution, form submission, booking or intrusive scans.

## Sample and search log

Sample v1 frozen 2026-12-03; pages selected by the protocol's homepage, profile,
first featured project (otherwise first listed), and latest dated substantive
article/index rules. Exact URLs, justified exceptions and task observations live
in SRC-035–SRC-042/OBS-001–OBS-008. Related sites never add independent authors.

| Group | Primary comparison category | Selection basis / secondary coverage |
|---|---|---|
| B01 Simon Willison | Engineering website | Required starting candidate; self-described independent builder with public tools. |
| B02 Julia Evans | Technical blog | Required candidate; teaching archive, Ruby profiler/project references and independently published zines. |
| B03 Gergely Orosz | Personal brand | Required personal and publication surfaces, treated as one group; author/product ecosystem. |
| B04 Brittany Chiang | Portfolio | Added clear project/experience presentation; self-described Senior Engineer with dated experience. |
| B05 Sean Goedecke | Engineering website | Added Staff experience supported by the author's explicit promotion account; writing and experiments. |
| B06 Nate Berkopec | Engineering website | Added focused Ruby consultancy/product publishing; compare with technical contribution narratives. |
| B07 JP Camara | Technical blog | Added Ruby/Principal perspective and project evolution; a second Ruby-oriented comparison avoids treating one consultant's site as universal. |

Primary categories cover the four required lenses. Secondary builder/product
coverage does not imply these authors operate comparable businesses or are all
solo businesses. Roles are attributed public descriptions, not verified present
employment. Seniority, language and geography are not inferred from domains.

Search surface/date: direct public URLs and web search on 2026-12-03; no recency
or geographic filters. Required candidates came from the approved protocol.
Additional candidates were screened through their own pages. Actual queries:
`site:jpcamara.com "staff" "engineer"`, `site:mdswanson.com "Staff" "Engineer"`,
`site:simonwillison.net/about independent datasette founder`,
`site:seangoedecke.com "staff engineer"`. The retained Staff basis is Sean's
explicit account; JP's actual title is Principal. Preflight-only alternatives
included lethain.com, mdswanson.com, brandur.org and petekeen.net; they added less
incremental coverage to this bounded sample and were not scored. Justin Weiss
and noidea.dog About URLs were inaccessible in the text tool. No ranking or
negative site judgment follows from nonselection. Sean's linked résumé was
inaccessible in the text reader; the independently accessible first-person
promotion article supplied role provenance instead.

Inclusion: publicly accessible professional/personal source with enough relevant
content and clear attribution, no authentication required for the retained
tasks. First-party public pages outrank search snippets as evidence. Stop at
access restrictions; retain unsuccessful observations. B04's article remained
in the frozen manifest despite Medium verification; no replacement success was
invented. Supplemental B05 build log did not replace its first-listed repository.

## Capture method and reproducibility

Run `P2-20261203`, evaluator R1, protocol baseline from PR #2, sample v1.
Initial content/screenshots: 2026-12-03 21:25–21:27 UTC. Follow-up keyboard,
semantic and narrow checks: 2026-12-04, starting 07:06 UTC. Additional project
inspection/rechecks are separately timestamped in the manifest/data. The
interruption did not reset the sample or silently choose newer articles.

Environment: local macOS 12.7.6, x86_64; isolated headless Chrome
150.0.7871.125, DevTools protocol 1.3, Node 22.23.3 helper; 1280×900 desktop and
320×900 CSS-pixel narrow emulation, device scale factor 1, initial visual scale 1.
Browser-reported language during follow-up was en-GB despite the launch flag
en-US. Network/CPU were unthrottled; physical network location, connection speed
and latency unknown. No extensions/login; dedicated temporary browser profile,
cookies and cache cleared before technical page captures. Navigation rechecks
were separate, potentially warm-cache runs and not comparable performance data.
No consent buttons, subscription forms or contact actions were submitted.

The observed preferred color scheme was light during follow-up; some initial
screenshots were dark. Site-specific theme behavior and live content varied.
Do not compare palette/contrast across those conditions. Frozen content remains
the December 3 sample; width, focus and semantic results refer to the dated
follow-up. Chrome text, link destinations, headings, metadata, accessibility tree
and screenshots were inspected. Public JSON stores only page identifiers,
metadata, selected measurements and keyboard traces; full captures and temporary
helpers remain outside the repository. No reusable workflow or website code was
changed.

T01–T06 were tool-assisted documentary inspections of the fixed tasks; hyperlink
paths and endpoints were examined, not mouse-click timing experiments. T07 added
actual Tab/Enter dispatch and fresh start conditions. Home routes and article
returns were bounded at 60 Tabs/120 seconds; observed script durations are in the
JSON. Earlier content examination was not timed, so the protocol's proposed
120-second evaluator cap and task-time recording cannot be claimed for T01–T06.
No findability-speed comparison follows. Screen-reader operation and actual
browser zoom were unavailable; the accessibility tree and 320 px emulation are
partial checks, not equivalent substitutes. The owner accepted these deviations
for the bounded P2 Essential closeout
(D-013). They remain evidence gaps; acceptance does not mean the full protocol
was performed. Targeted follow-up requires separate authorization before any
dependent claim or decision relies on the missing evidence.

A delayed second pass revisited evidence during the resumed run and repeated
ambiguous B04 resize, B02/B04 focus, and B06 new-tab observations. The first
blurred/clipped transition captures were retained privately; settled captures
corrected the interpretation. This is a single-evaluator repeat, not independent
rating or empirical replication. Independent document review is a separate
quality gate and does not create audience evidence.

## Comparative findings across the protocol dimensions

| Dimension | Evidence-backed comparison | Project implication, not a decision |
|---|---|---|
| Positioning/identity | Portfolio and consultant homes state role/specialization directly; several writing-first homes need About for professional context (OBS-001/004/005/006/007). | Explore whether immediate role context or topic-first entry fits actual visitor tasks. Neither is universally superior. |
| Professional evidence | Artifact routes differ: product/docs/source, employer/project cards, linked repositories and long technical narratives (OBS-001/002/004/005/007). | Separate a contribution claim, attributable explanation and inspectable artifact. Their existence does not verify competence. |
| Case-study usefulness | DNS and SolidQueue stories expose constraints/alternatives/limitations; course/book/service landings explain an offering instead (OBS-002/003/004/006/007). | Do not demand identical case-study fields from pages with different purposes or mistake sales copy for engineering proof. |
| Content/reading | Topic directories, popular/recent splits, summaries and narrative headings offer different entry depths. Latest posts include non-software interests (OBS-001/002/005/006). | Compare overview plus deeper proof; a publication date is not a relevance score. |
| IA/navigation | In-page anchors suit the compact portfolio; archives/tags suit larger writing collections. Article headers preserve different amounts of global context (OBS-001–007). | Test direct entry to an article/project, not just homepage navigation. Page count remains undecided. |
| Contact/next steps | Social profiles, newsletter following, direct communication expectations and consultancy booking are different tasks (OBS-001–007). | Decide the desired relationship later; a prominent subscription button does not establish a good collaboration route. |
| Visual communication | Screenshots range from typographic archives to branded editorial hubs and a project-card portfolio. Theme/condition differences were observed. | No style winner or “authenticity” judgment without owner/audience evidence; preserve reading and proof tasks in future comparisons. |
| Accessibility | Keyboard paths were exposed, but semantic/image naming gaps also appeared; see OBS-008. | Carry actual barriers into later validation instead of borrowing another site's appearance as evidence of accessibility. |
| Discoverability/metadata | All sampled homes had titles; selected description/canonical tags varied. B07's description included a platform-follow HTML string. Only observed metadata was inspected. | Later check accurate page-specific identity/content summaries; no search-result, indexing or ranking claims. |
| Performance | No repeated lab runs or field measurements. Script elapsed times include automation/load overhead. | Performance unknown; no “fast/lightweight” conclusion from appearance, framework hints or file layout. |
| Privacy/resilience | Cross-domain reading, profiles and booking add external dependencies. Medium blocked one article. No request inventory, script-off test or security audit. | Investigate failure paths and disclosure burden if selecting external capabilities; do not infer privacy/security quality from public UI. |
| Lifecycle/maintenance | Project-page staleness disclosure, old/current work labels, remaining technical sharp edges and a cross-channel biography mismatch are visible (OBS-002/004/007). | Define honest maturity/freshness labels and ownership later. Public clues cannot reveal internal maintenance cost. |

## Patterns, anti-pattern risks and contrary evidence

| Pattern / risk | Supporting observation and counterexample | Interpretation |
|---|---|---|
| Short identity plus deeper evidence | B04's immediate role overview and B06's specialization contrast with B01/B05/B07's profile-dependent context. | A candidate pattern for limited-time evaluation, not proof that feeds are ineffective. |
| Explain decisions near artifacts | B02/B07 expose reasoning and limits; B01's product site emphasizes use and docs rather than a retrospective. | Match the explanation to the reader's question; a tool landing page is not defective merely for lacking a career story. |
| Multiple discovery modes | B02 categories and B05 popular/recent paths; B04's small portfolio uses simple section anchors. | Scale organization to actual volume/tasks. Copying a large archive's taxonomy could create unnecessary maintenance. |
| External proof can become an access boundary | B04 Medium restriction and external course biography mismatch; B01 product/docs and B06 business routes remained available in sampled captures. | External links are useful evidence routes with failure/freshness costs, not inherently an anti-pattern. |
| Social proof can crowd out verifiable scope | Commercial ranking/testimonial language appears on B03/B06 surfaces, while B07 states remaining implementation edges. | Treat attention/sales claims as claims, not demonstrated engineering competence or requirements for this project. |
| Unnamed controls and image-only links | B03 logo and B07 sampled tree include unnamed destinations; B06 image links nevertheless have accessible names. | Empty visible text alone is insufficient to identify a naming barrier. Inspect exposed names and purpose. |
| “New” and “current” can be ambiguous | Older pinned snippets before B07's new article; B02 warns its project list may be stale; B04's external biography refers to an earlier role. | Avoid implying all surfaces share one freshness state; do not conclude the author is inactive or inaccurate overall. |

## Proposed recommendations and tests

These extend, rather than approve, literature REC-001–006/HYP-001–003. Confidence
is medium for observed patterns' relevance, low for benefits to Szymon's unknown
audience. Each remains reversible research input until separately approved.

| ID / trace | Proposal and alternatives | Validation/dependency, effort and risk |
|---|---|---|
| REC-007 / OBS-001/004/005/006/007, Q014/Q023/Q069 | Compare a short factual professional introduction with a topic-first entry; retain deeper evidence in both. Alternative: one plain profile, or defer until audience tasks are known. | Later evaluate comprehension/proof retrieval using literature HYP-001/VAL-001. Owner facts/rights and audience evidence needed; small content exercise, effort unknown. No selected headline, role label or layout. |
| REC-008 / OBS-002/005/007, Q043/Q044/Q046 | Compare project explanations that distinguish problem, contribution, decisions, outcome limits and maturity, linked to authorized artifacts. Alternative: concise annotated links where evidence is limited. | Later VAL-002/006, content/rights audit first. Content effort may exceed card descriptions; avoid confidential disclosures and invented metrics. Revisit when evidence cannot substantiate the claim. |
| REC-009 / OBS-001–007, Q068/Q071/Q075 | Include article/project deep-entry orientation and external-destination failure scenarios in later IA/validation work. Alternatives: retain external links with honest context or provide a permitted on-site summary. | Test return paths and inaccessible destinations after IA scope exists; no copying third-party articles. Low-cost path exercise, maintenance cost unknown. |
| REC-010 / OBS-003/004/006, Q029/Q073/Q079 | Distinguish following content, professional contact and paid-service conversion before choosing a next-step capability. Alternative: one appropriate link rather than several forms/services. | Audience/owner goals and privacy boundaries first. No contact form, scheduler, newsletter or chatbot approved; external services add maintenance/disclosure risk. |
| REC-011 / OBS-008, Q108–Q110/Q164/Q179 | Use semantic names, keyboard routes, settled responsive states and manual assistive-technology checks as later validation cases. Alternative: simpler native links/layout, still tested. | Literature REC-004 remains a proposal. Actual screen-reader/zoom and broader state coverage required before conformance claims. Targeted technical review effort unknown. |
| REC-012 / OBS-002/004/007, Q047/Q055/Q138/Q152 | Propose content maturity labels, dated reviews and a cross-channel correction check for the eventual content inventory. Alternative: fewer maintained surfaces. | Verify ownership/rights and actual update capacity; no publishing cadence or automatic synchronization chosen. Revisit stale links, role changes and unsupported outcomes. |

Candidate HYP-004 (untested), Q068/Q071: a clear route back to identity and proof
from an externally entered article reduces uncertainty. Compare content-equivalent
navigation alternatives later; observe correct orientation and evidence retrieval,
and reject the hypothesis if extra navigation distracts or adds no benefit. Order,
prior familiarity, reading goals and network conditions confound results. No test
participant evidence or adoption decision is produced by this benchmark.

## Limitations and closeout

| Gate / limitation | Result and dependent action |
|---|---|
| Essential sample/categories | Met: seven groups, eight starting surfaces, all four required categories; required starting candidates retained, Senior/Staff/Ruby/builder perspectives added. No broad-industry prevalence inference. |
| Fixed pages/tasks | All T01–T07 have records, including partial/blocked outcomes. B02's frozen newest post covers battery repair, so T04 technical-topic coverage is partial. B04 article usefulness/return path unavailable; no replacement or bypass. Some first project pages serve publication/service purposes rather than engineering retrospectives. |
| Timing/procedure deviation | Content tasks were untimed and tool-assisted, not protocol-timed user trials. Keyboard traces are bounded scripted checks only. Accepted for bounded P2 closeout (D-013); timing evidence remains absent and must be investigated before dependent speed/findability claims. |
| Accessibility coverage deviation | Keyboard, selected semantics, image attributes, color pairs and narrow widths inspected. Actual screen-reader, browser zoom, mobile menu interaction and full states remain untested. No conformance, privacy or security verdict. |
| Repeat/review | Delayed same-evaluator pass and ambiguity rechecks performed. Independent document review found no blocking issues; its minor task-coverage clarification was applied. Documentation/evidence checks, adapter contract tests and workflow leak checks passed. These checks cannot replace missing audience or assistive-technology evidence. |
| Selection/causality | English, visible public-work/publishing-heavy sample; prominence/survivorship and researcher familiarity bias. No hiring, revenue, credibility or comprehension outcomes measured. No participant recruitment, sample saturation or causal claims. |
| Resource boundary | Zero spending; one frozen comparison cycle plus scoped rechecks. No owner-approved hour budget or long-term maintenance capacity inferred. No Extended 12-site scoring claim. |
| Owner closeout | Bounded P2 Essential closeout approved and documented limitations accepted for this phase only on 2026-12-04 (D-013). No claim that all protocol checks were performed. Preserve blocked/partial task, timing, assistive-technology, zoom and mobile-menu gaps for targeted investigation before dependent decisions. |
| P3 and decisions | P3 not started or authorized. Literature access, audience, contribution/rights, privacy, capacity and standards-target gaps remain open. No audience, positioning, visual identity, feature, stack or implementation scope approved. |

The owner authorized self-correcting-review auto-merge for PR #4 only after
eligibility and CI verification, then synchronization of local main. Reopen only
a separately authorized targeted question when an access barrier, conflicting
evidence or consequential dependent decision needs
more investigation. Do not copy these sites' content, identity or design assets.
