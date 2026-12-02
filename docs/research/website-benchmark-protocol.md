# Reproducible Website Benchmark Protocol

Status: proposed protocol; no websites have been benchmarked or scored. Reference
lookup identifies starting URLs only. This study will observe patterns, not infer
business outcomes or copy another person's identity. See the [main plan](research-discovery-plan.md)
and [record templates](evidence-templates.md).

## Questions and sample

Investigate how professional engineering websites communicate expertise,
contribution, identity, credibility, and routes to relevant evidence or contact.
Compare task support, content, information architecture, accessibility,
discoverability, maintenance signals, and trade-offs, not just appearance.

Initial owner-requested candidates, subject to eligibility checks:

| Candidate | Starting URL | Proposed comparison lens, not an observed finding |
|---|---|---|
| Simon Willison | <https://simonwillison.net/> | Engineering identity, technical publishing, project evidence, archives and cross-linking. |
| Julia Evans | <https://jvns.ca/> | Technical explanation, portfolio/publishing relationships, personal voice and topic discovery. |
| Gergely Orosz | <https://blog.pragmaticengineer.com/> | Professional positioning, engineering writing, personal-brand and publication relationships. |

Proposed first sample: 12 distinct people/sites, with at least three examples
primarily representing each of professional engineering websites, personal
portfolios, technical blogs, and personal brands. Assign one primary stratum per
site to avoid double counting, plus secondary tags. Include the three named
candidates if eligible. Add smaller, less prominent, recently established, and
maintenance-constrained examples; do not sample only successful publishers.
If a candidate does not fit a stratum, document that rather than forcing it.

Once market and language hypotheses exist, include examples relevant to them and
record geographic/language uncertainty; a domain suffix is not proof of an
owner's market. Select by relevance and variety, not follower count. Aim for both
polished and plain visual approaches. This is purposive comparison, not a
representative survey of the industry.

Eligibility: public professional/personal website, attributable author, accessible
without logging in for the sampled tasks, enough relevant content to inspect,
and no need to bypass payment or technical restrictions. Record candidate source,
search query/date, rationale, stratum, conflicts, exclusions, replacements, and
an access date. Freeze sample v1 before scoring. Any later change creates a new
sample version with reason; preserve excluded results.

## Fixed capture and task procedure

1. Register run ID, protocol version, sample version, evaluator code, UTC date,
   exact URLs, region, browser/version, OS, viewport, zoom, language, extensions,
   cookie/login state, cache state, connection/CPU settings, and tool versions.
   Use a clean logged-out profile and consistent consent state; record variation.
2. Select comparable pages by explicit rules: homepage; linked About/profile;
   project index and first featured case study (otherwise first listed project);
   publication index and newest dated substantive article at capture time;
   contact route. Record absent pages as observations, not missing capture.
   Freeze article URLs so later reviewers inspect the same content.
3. Capture short, factual notes with page/element locators and timestamps.
   Screenshots or excerpts are optional evidence stored privately when needed;
   do not redistribute full pages, personal contact data, copyrighted images,
   or design assets in this public repository. Record permission/access limits.
4. Perform the same tasks below, in order, from the specified entry point. Use a
   proposed 120-second observation cap per task, fixed before the first run;
   record completion time, path/clicks, assistance, dead ends, and outcome.
   This cap is study administration, not a website acceptance target. Stop on
   access restrictions; do not simulate missing functionality as successful.
5. Independently review observations before scoring. Use two evaluators where
   feasible: both score two pilot sites, discuss rubric ambiguity, revise and
   freeze the rubric, then independently double-score at least 25% of sites.
   Preserve original scores, disagreements, adjudication, and uncertainty. If
   only one evaluator is available, label single-rater bias and perform a
   delayed second pass; do not call it independent validation.
6. Run comparable lightweight technical checks where authorized. For proposed
   lab performance measurements, use a pinned tool/browser and explicit network
   and CPU settings on the homepage, frozen project/case-study page, and frozen
   article, with five cold runs each. Record absent page types as unavailable;
   do not substitute a different type. Save raw
   outputs, median and range, failures, timestamps, and fixture settings. Keep
   warm-cache results separate. Do not mix mobile and desktop runs or field
   data. Record unavailable field data as unavailable, not zero.
7. Complete keyboard navigation, focus, zoom/reflow, headings/landmarks,
   alternative text, contrast, and representative screen-reader spot checks.
   Automated audit scores are supplementary; this limited sample cannot
   establish full-site accessibility conformance or a security audit.
8. Re-run changed/failed captures under the same conditions or label them
   incomparable. Network behavior, dynamic content, and deployments limit exact
   replay. Avoid load testing, form submission, unsolicited contact, intrusive
   scanning, or claiming internal maintenance/hosting costs from public clues.

## Standard task set

| Task | Start | Evidence to record |
|---|---|---|
| T01: Explain who this person is and the work they want to be associated with. | Homepage | Participant/evaluator interpretation, supporting text, uncertainty; no invented career intent. |
| T02: Find credible evidence for a specific engineering contribution. | Homepage | Path to project/experience, individual vs team attribution, evidence and limitations. |
| T03: Understand one project's problem, constraints, decisions, outcome, and learning. | Frozen project URL | Which elements are explicit, absent, or unclear; code/demo availability and broken links. |
| T04: Locate a useful explanation on a chosen technical topic. | Publication index | Topic chosen and frozen per site before task, archive/search path, relevance and reading usability. |
| T05: Identify an appropriate professional contact or next step. | Homepage | Findability, clarity and disclosure burden, without submitting contact forms. |
| T06: Move between identity, projects, and writing after entering from an article. | Frozen article URL | Context recovery, navigation labels, related content, dead ends. |
| T07: Repeat core navigation with keyboard and inspect zoom/reflow. | Homepage plus article | Observable barriers, reproduction steps, browser/assistive-technology details. |

Evaluator task times measure evaluator behavior, not target-user success. Later
participant testing must be reported separately and obtain consent. A hypothetical
feature absent from another site is not automatically a failure: score the
underlying task or mark a genuinely irrelevant dimension not applicable.

## Scoring rubric

Use 0–4 ordinal scores per dimension. For every cell attach OBS evidence, a
reason, confidence, and applicability. Base scores on sampled pages/tasks only.

Before production scoring, publish a versioned calibration appendix with
dimension-specific 0–4 anchors, exact inspection steps, selected performance
metrics/reference bands, and worked examples from the two pilot sites. For
non-task dimensions, anchors must describe observable metadata, privacy, lifecycle
or measurement evidence rather than inferred task assistance. Freeze this
appendix with the protocol after pilot review; retain pilot scores and rescore
them under the frozen anchors. Without that appendix, production scoring is not
ready. These are study settings, not approved product quality targets.

- 0: Relevant task cannot be completed, or sampled evidence contradicts the goal.
- 1: Task/evidence is substantially obstructed or ambiguous; major assistance needed.
- 2: Partly supported, with important gaps, friction, or unclear attribution.
- 3: Clearly supported with minor gaps; evidence is readily inspectable.
- 4: Consistently and clearly supported across the sample, including relevant
  edge paths; no observed material barrier in the tested scope.
- Unknown: Not measured or insufficient evidence; never convert to zero.
- N/A: Dimension genuinely outside the site's stated purpose; explain why.

| Dimension | What the score must inspect |
|---|---|
| Positioning and identity clarity | T01 interpretation anchored to explicit content, rather than evaluator admiration. |
| Credibility and professional evidence | T02 role attribution, provenance, outcomes and honest limitations. |
| Portfolio/case-study usefulness | T03 problem, contribution, trade-offs, result and learning; without requiring a named format. |
| Content relevance and reading | T04 usefulness for stated task, legibility, technical depth, correction/age context. |
| Information architecture and navigation | T04/T06 labels, orientation, route clarity and deeper entry points. |
| Contact and next-step clarity | T05 route, intent, friction and unnecessary disclosure; no preference for forms over links. |
| Authentic visual communication | Alignment of stated identity and perceived qualities; distinguish audience response from taste. |
| Accessibility in sampled tasks | T07 and manual/automated observations; no conformance inference from a single score. |
| Discoverability and publication metadata | Accurate titles, public identity links, indexable content checks within permitted scope. |
| Performance in tested conditions | Raw metrics and repeatability; tie rubric bands to a reference fixed before scoring, never change bands to favor a site. |
| Privacy and resilience in observed use | Public-data exposure, third-party requests, consent behavior, script/network fallback; no unseen security claims. |
| Content lifecycle and maintenance signals | Dates, working links, corrections, broken demos and portable content signals; internal effort/cost remains unknown. |

Default presentation is a dimension matrix and task-level findings, not a single
winner. For optional exploratory aggregates, use equal weights fixed at 1 before
scoring. Define eligible dimensions as all except justified N/A;
coverage = scored eligible weight / total eligible weight.
Only report a total when coverage is at least 80%:
`total = 100 * sum(weight * score) / (4 * sum(scored weights))`.
Report coverage and exclusions alongside the total; it is a descriptive heuristic,
not an interval-scale scientific measure. Run a sensitivity comparison without
aggregates and, later, with owner-approved audience-based weights. Do not compare
totals across materially different eligibility profiles. Critical barriers remain
visible regardless of average score. Weights, threshold, and run counts are
proposed study settings, not approved product quality targets.

## Output and completion criteria

Deliver sample/search log; frozen page/task manifest; environment manifest;
observations and raw measurements; frozen calibration appendix and worked pilot
examples; scored matrix with evidence IDs; disagreement
log; patterns, anti-patterns, counterexamples, transfer limits; and testable
hypotheses for this project's discovery. Record benchmark completion date and
protocol version. Proposed sample is complete when coverage meets the frozen
sample design, every score is traceable, limitations and failed captures are
reported, and owner accepts any sampling/access shortfall. No scores, comparative
rankings, career outcomes, or adoption decisions exist at plan creation.
