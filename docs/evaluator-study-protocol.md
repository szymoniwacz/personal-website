# V05 evaluator study protocol — proposal v1

Goal [#43](https://github.com/szymoniwacz/personal-website/issues/43), 2026-12-06,
D-046. **Study readiness: BLOCKED. No recruitment, contact, participant sessions
or participant data collection is authorized or performed by this goal.**
Protocol preparation may finish while DG-02 and empirical acceptance stay open.
All choices below are proposed, not owner-approved or verified operations.
No participant records belong in this document, Git, issues, PRs or CI artifacts.

## Authority, baseline and source boundaries

The owner authorized canonical local execution, signed push, PR creation, minimal
issue comments and remote CI verification, with human review/merge. No auto-merge,
deployment, production configuration or later-goal execution follows.

Dependency preflight: READY on `main` at
`cc630feb11a9032a89184a6f8a2cbd10380c7571`. G14 [PR #38](https://github.com/szymoniwacz/personal-website/pull/38)
merged as `677a3be`, with passing actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47553948787).
Predecessor #42 / [PR #48](https://github.com/szymoniwacz/personal-website/pull/48)
merged as `cc630fe`, with passing actual
[post-merge CI](https://github.com/szymoniwacz/personal-website/actions/runs/47663367897).
The factual release registries and technical remediation are present in this
revision. No competing #43 execution or eligible owner `Changes:` amendment was
found before implementation. These merges do not clear human or empirical gates.

Canonical [VAL-007](../.ai/docs/project-requirements.md) remains unchanged: 2–3
relevant evaluators including pilot; record completion, misunderstanding and
friction; any failure revises design; no statistical proof. The
[RV-01–10 addendum](planning/research-validation-addendum.md),
[original HYP-001–003](research/literature-synthesis.md),
[HYP-004 article-entry proposition](research/website-benchmark.md),
[HYP-005–008](research/product-discovery.md) and
[DG-02](research/discovery-gaps.md) retain their IDs and historical text.
This protocol operationalizes the earlier [Essential pilot proposal](research/p3-extended-research.md#6-essential-evaluator-pilot--ready-for-owner-review-not-execution)
against the actual preview; it supersedes its proposed timing/script for future
owner review, without changing its evidence status. Existing
[factual integration](factual-integration.md), [V02 content audit](content-localization-audit.md),
[V03 accessibility](accessibility-validation.md) and [V04 technical checks](technical-verification.md)
are desk/engineering evidence, never participant observations. All HYP-001–008
remain **untested**.

## Proposed scope, capacity and materials

Purpose: identify comprehension, findability and attribution failures in the
factual preview for owner-prioritized recruiters, hiring managers and technical
leaders. No hiring decision, skill rating, conversion estimate or representative
population claim. Proposed purposive sample: one relevant evaluator pilot plus
one or two further relevant evaluators, total 2–3 people, with recent software
screening or hiring experience. Seek distinct perspectives where feasible;
coverage cannot represent each role, language or access context. No participant
identity, employer, candidate story or identifying role combination is needed.

Propose up to 40 minutes each: 3 minutes notice/consent, 3 minutes general
screening context, 24 minutes tasks, 6 minutes one optional comparison, 4 minutes
debrief. Allow breaks/extra access time by agreement, never penalize it. Propose
up to 6 owner hours total for preparation, sessions and analysis, including a
small deletion/withdrawal administration reserve; if insufficient, stop and
replan rather than silently dropping core tasks or overpromising deletion.
These replace the older 25-minute/3-hour estimates because ten scenarios cannot
reliably fit into twelve task minutes. No cost, recruitment or resource approval
is implied.

Freeze the reviewed commit, build/output hashes, CV version/hash, language,
viewport/input mode and script version before any separately authorized session.
Use a local noindex preview; owner must establish a private access method before
remote sessions. `preview.invalid` is a reserved metadata origin, not a study URL.
Do not deploy to supply a study link. Materials are only the existing cleared
EN/PL pages, their approved PDFs and public-source links; no raw CV, private
workflow, employer records or third-party candidate material. Participants may
locate CV/contact actions without opening a mail client, sending a message,
submitting anything or retaining a downloaded CV. External source inspection is
optional and requires no account/login; if unavailable, record that limitation.

No new comparison variants exist in this goal. Before a comparison, separately
prepare and approve content-equivalent sanitized materials and their private
presentation method. Keep the same claims, sources, limits, language and task;
change only the specified presentation. Default to single-preview diagnostic
work if variants are unavailable, explicitly marking comparisons NOT RUN. Never
call diagnostic sessions a comparative hypothesis test.

## Moderator script and conduct — for later approval

Opening context prompt after consent: “In general, how do you review an engineer's
professional material, and what information do you look for? Please omit names,
organizations, confidential examples and details of other candidates.”
Do not solicit an actual employer decision or copy historical private feedback.

Say: “We are evaluating the material, not you. There are no expected opinions.
Please use it as you normally would. You can say that something cannot be found
or is unclear, skip any question, take a break or stop.” Ask for comfortable
language/input needs privately, without asking for diagnoses. Have an accessible
notice and consent method, preferred input/assistive technology and equivalent
text paths available. If an accommodation is unavailable, stop/reschedule with
no penalty; an inaccessible task is a finding, not participant failure.

Read only the task prompts below, without the moderator-only destinations or
interpretation criteria. Start each task from home unless its prompt specifies
an article entry. Reset navigation between tasks and record previous exposure.
Do not name the intended route, correct an answer or praise an interpretation.
Permitted probes: “What led you to that?”, “What does this establish?”, “What is
still unclear?” Ask one neutral clarification before offering navigation help;
record any help and all subsequent performance as assisted. No invented answer
key or timed speed competition. A proposed 3-minute task cap is a workload cue,
not a success threshold; agree access adjustments and record unfinished tasks.

Proposed core bundle for every session: T1, T2, T3, T4, then T5 and T6 as time
allows. T1–T3 cover VAL-007's core outcomes; task labels never appear in the UI.
If the pilot cannot fit the bundle, record unrun tasks, revise timing/script and
obtain owner approval before continuing; do not claim full RV coverage. Alternate
T2/T3 order after the pilot to expose learning effects. Do not compare times
across task orders, role familiarity, language fluency or assistive technology.

| Task / RV coverage | Neutral prompt (read aloud) | Moderator-only actual destinations and interpretation boundaries |
|---|---|---|
| T1 / RV-01, RV-08 | “What work does this person describe, what kind of experience supports it, and where would you go for a CV or a way to contact them? Locate those actions without sending anything.” | `/`, `/experience/`, `/cv/`, `/contact/`, `/projects/`. Correctly separate commercial, independent and public-contribution evidence; employment is owner-reported. CV HTML/PDF version 2026-12-05.2; PostgreSQL commercial experience remains owner-reported. No Staff/Architect past title, sole authorship or production ClickHouse inferred. |
| T2 / RV-02, RV-03, RV-04, RV-06 | “Find a piece of technical work you could inspect. Explain a decision or change, what is attributable to this person, what a source lets you check, and what you still cannot conclude about its scope or result.” | `/experience/spark-tech-lead/`, `/experience/spree-data-and-access/`, `/projects/spree-maxio-contributions/`, `/projects/webmcp-tool-history/`, `/projects/pulselens/`, `/evidence/`. Accept supported limits/unknowns. Spark role scope is owner-reported; Spree is bounded public change evidence; a merged PR is not sole authorship or whole-system leadership. PulseLens separates metadata/event stores; no numerical production benefit. |
| T3 / RV-03, RV-04, RV-10 | “Find an example or demonstration relevant to a database question. What does it help explain, and what would you still need before applying or trusting it in production?” | `/playground/`, PulseLens and Spree routes above. Prepared query/migration demonstrations and the million-event experiment are synthetic/bounded; no real database or safe production migration is established. Static explanations are valid; optional controls need not be opened. |
| T4 / RV-05, RV-07 | “What can you learn here about external API reliability and AI-assisted engineering? Find supporting material and explain what remains unknown.” | `/experience/kaseya-it-glue/`, `/projects/ai-workflow-feedback/`, `/projects/webmcp-tool-history/`, `/projects/safelog-ai/`, `/playground/`. Kaseya names integrations but discloses no policy details. Retry-After is educational. Adapter/Feedback Inbox and WebMCP are bounded public evidence; no private workflow, productivity or guaranteed model/security result. AI/individual/team split may be unknown. |
| T5 / RV-09; HYP-004 | From an article: “You arrived directly at this article. Who is it by, what supports their engineering work, and how would you reach that information? If another available language is useful to you, locate it and tell me what changes or remains unclear.” | EN `/writing/engineering-with-ai/` and PL `/pl/writing/inzynieria-z-ai/`, corresponding home/experience/projects/evidence routes. Article provenance includes AI-assisted drafting and owner adoption. Observe identity/proof orientation, return path and actual locale navigation; do not force a language they do not read. |
| T6 / HYP-003, HYP-008 debrief | “How would you describe the person based on this material? What led to that impression? What helped or hindered your understanding, and what would you leave out?” | Separate perceived traits/preference from correct comprehension. Optional stories, demos, visual treatment and navigation may distract; retain contrary feedback without arguing for the current design. |

All English paths above have `/pl` counterparts except the localized article
slug explicitly listed. The route list is a desk mapping for moderators, not a
required path or participant result. Search and deterministic FAQ are optional
ways to find the same released evidence, not expected behaviors.

### RV reconciliation against the factual preview

RV-01/06/08/09/10 have current factual or labeled educational destinations in the
task table. RV-02's historical password-sharing case, RV-03's SQL case and
RV-05's dedicated integration case are **absent** from release. Substitute only
the available role summary, Spree/PulseLens evidence and educational retry text;
record missing depth and “not established” instead of inventing those cases or
claiming the historical scenarios are fully satisfied. RV-04 can inspect bounded
Spree changes and synthetic query/migration explanations; these do not verify
commercial migration outcomes. RV-07's private workflow remains excluded; only
cleared public adapter/project descriptions and their uncertainty are available.
No coverage mapping closes an RV, VAL or HYP empirical gate.

## Hypothesis comparisons and disconfirmation plan

The optional six-minute comparison supports **one** selected hypothesis per
session; it cannot test all eight within 2–3 sessions. Owner selects priority
before sessions and records untested/unrun remainder. For an approved A/B pair,
use A→B for the pilot, B→A for the next person; a third session cannot fully
balance order. Record familiarity/learning effects, use equivalent tasks and
retain pilot results separately if the script changes. HYP-001/005 share a
presentation family but retain separate IDs; HYP-004 must include article entry.

| Historical ID | Proposed comparison / task evidence | Disconfirmation or limiting result to retain |
|---|---|---|
| HYP-001 | Same facts as overview + depth versus continuous presentation; T1/T2. | Summary distorts role/results, hides essential proof, or adds effort without better comprehension. |
| HYP-002 | Contribution/constraints/limits + authorized artifacts versus annotated artifacts/tool list alone; T2. | Explanation increases burden, fails to improve accurate attribution or induces unsupported ownership/scope. |
| HYP-003 | Current restrained identity versus approved plain factual presentation with identical content; T6 plus proof retrieval. | Preferred appearance obscures evidence, worsens tasks or misrepresents expertise. Trait preference alone is not usability success. |
| HYP-004 | Article deep-entry navigation alternatives with identical content; T5. | Extra navigation distracts, adds uncertainty or offers no observable orientation/proof benefit. Home-only navigation does not test this proposition. |
| HYP-005 | Quick/deep structure versus flat CV/repository list with the same verified information; T1/T2. | Evaluator cannot find proof, takes extra steps or understands less; order effects can make result inconclusive. |
| HYP-006 | Evidenced Ruby + broader/AI narrative versus equally factual Ruby-focused narrative; T1/T4. | Ruby-only interpretation despite broader evidence, inflated seniority, unsupported AI contribution or reduced credibility. Stated fit is not a hiring outcome. |
| HYP-007 | Actual EN/PL task where useful versus EN-only/staged option, plus separate owner maintenance estimate; T5. | No observed language benefit, translation misunderstanding, or unsustainable parity effort. No relevant bilingual evaluator or capacity evidence means unresolved, never passed. |
| HYP-008 | Case/static explanation versus optional demonstration/story; same facts and limitations; T3/T6. Video remains deferred unless separately cleared. | Distraction, false production/safety inference, access barrier or maintenance cost without useful comprehension. A forced demo cannot establish voluntary value. |

Unsupported attribution, confusion of synthetic with production results, inability
to find core role/CV/contact/contribution evidence, or an access barrier triggers
revision of the affected design/material and follow-up validation; do not average
it away because another task succeeds. Any failure revises design under VAL-007.
Record friction even where completion succeeds; repeated friction prioritizes
follow-up, not a population rate. “Not present/not established” with sound
reasoning is not participant failure; it is a content limitation. Lack of a
comparison or relevant language/access context leaves the hypothesis unresolved.

## DG-02 owner decision and private verification checklist

**Every row is PENDING.** This is a recommended review checklist, not evidence
of approval, legal compliance, storage provisioning or a changed privacy posture.
Owner records decisions and concrete verification privately; public status may
contain only a reviewed non-identifying gate disposition. No private paths,
accounts, contact values or verification screenshots should be committed.

| Owner decision required before collection | Proposed choice and verification needed |
|---|---|
| Protocol, lawful basis and understandable notice | Approve exact protocol version, purpose, minimum data and applicable privacy/legal assessment; owner verifies the notice and basis before any contact-data handling. This protocol makes no legal determination. |
| Voluntary participation and recruitment route | Later owner-only individual invitation through an approved professional route, no pressure or dependent relationship, no mass outreach; no recruitment in #43. Decide any compensation and explain it before consent; no spend approved. Separate explicit authorization is needed for recruitment and collection, including pilot. |
| Consent and notice delivery | Accessible notice in agreed language before notes, explicit informed agreement, no mandatory answers, no effect on employment/collaboration; reconfirm after material changes. Decide a private reply channel and minimal consent record. No recording/transcription/screenshots by default; changing that requires a new review/consent. |
| Minimum information | Coded task notes, material/order/context, completion/help, misunderstanding/friction and minimal voluntary comments. Separate consent/contact linkage only as necessary to administer participation/deletion. No employer/candidate identities, confidential examples, diagnoses, IP/telemetry logs or full demographic profiles. Codes remain potentially identifying personal data. |
| Accommodations and inclusion | Privately agree language, accessible notice/consent, input/assistive technology, breaks and preferred format; collect functional needs only. Verify these work and budget extra time; stop/reschedule if they cannot be provided. |
| Capacity and scope | Approve 2–3 people including pilot, up to 40 minutes each and up to 6 owner hours plus agreed accommodations, selected task order and at most one comparison each. Reserve analysis/deletion time, define owner availability and stop on resource exhaustion. |
| Private storage and access | Proposed owner-only encrypted local storage outside this repository, cloud sync and public build. Verify encryption, restricted account/permissions, device lock, no indexing/sync/export to AI services or CI, separation of linkage/consent from coded notes. Owner is proposed sole moderator/data custodian; no shared access assumed. |
| Backups and recovery | Proposed no automatic backup for short-lived raw notes/linkage, accepting loss and marking missing evidence rather than reconstructing it. Owner must verify exclusions from device/cloud backups and snapshots. If exclusions cannot be verified, stay blocked or approve encrypted backups with a concrete deletion/expiry process before collection. No verified backup policy exists here. |
| Retention and deletion | Proposed deletion of notes and consent/contact linkage no later than 30 days after final session, with exact date fixed before collection; earlier on withdrawal. Owner verifies deletion across working files, trash, exports, sync and any backup copies, privately logs completion and names the responsible person. Resolve any incompatible legal retention requirement before consent rather than promising unsupported erasure. |
| Withdrawal and limits | Provide verified private contact channel and a participant-held code, permit skipping/stopping and requests to delete linked notes before irreversible anonymization. Explain exact deadline/date and that genuinely anonymized aggregates cannot later be singled out. Default no public findings before that withdrawal window ends; never promise deletion from public Git. |
| Publication and incidents | No participant records or verbatim quotes in public Git, issues, chat/AI or artifacts. Public findings need separate owner disclosure/reidentification review; small-sample roles, dates and combinations may identify. If private/confidential material appears, pause, stop capture, remove it privately and have the owner assess handling; do not paste it into a blocker report. |
| Session access and approved materials | Privately verify preview sharing/access, no recording/automatic transcription/analytics, exact baseline and approved comparisons; avoid login and participant browser history capture. Check outstanding V03 human accessibility needs relevant to the session; accommodations do not certify WCAG/PDF compliance. |
| Explicit go/no-go | Owner approves protocol and verifies all private setup decisions, then separately authorizes outreach/collection. A merged #43 PR or blank checkbox checklist cannot grant this. Until both happen: BLOCKED. |

### Proposed notice — placeholders must be resolved privately before use

“This voluntary session examines how a professional website communicates work;
it is not an assessment of you or a hiring decision. We propose up to 40 minutes
of browsing and discussion, with breaks, skipped questions or stopping whenever
you wish. Please do not disclose names or confidential examples. With your
agreement, [responsible owner] will take coded task notes and minimal consent
information, accessible only to [approved access owner] in [verified private
storage description]. No recording is planned. Notes and linkage will be deleted
by [exact date and approved process]. You can request withdrawal/deletion via
[verified private channel] using [code/process] until [exact anonymization date];
after irreversible anonymization we cannot identify your contribution. Public
reporting, if separately approved, will contain only reviewed non-identifying
findings. [Approved accommodations, compensation if any, applicable privacy
information and questions channel]. Do you understand and agree to these
activities and note taking?”

Do not use unresolved placeholders as a notice. Record voluntary agreement or
refusal only in the approved private location; no notes on refusal beyond what
is necessary to honor it. No implied consent from attendance or continued use.

## Blank private-use observation and analysis schemas

These are field definitions only, not participant records or a public dataset.
Copy into the verified private store only after authorization; never fill in
this repository. Do not fabricate pilot sessions, quotes or successful tasks.

- Private consent/linkage record: participant-held code; minimal contact if
  necessary; notice/protocol version; agreement scope/method/date; withdrawal
  deadline; fixed deletion date; custodian; withdrawal/deletion status. Keep
  separate from observations and avoid unnecessary identifying detail.
- Private session header: code; broad relevant perspective only if necessary;
  language/input/access context without diagnoses; material commit/build/PDF
  hashes; script/comparison version; task/exposure order; consent reconfirmed;
  interruptions/deviations; deletion date. Never copy browser/account history.
- Private task observation: task and RV/HYP IDs; starting route; actions/route;
  independent / assisted / not completed / skipped / not run; help and exposure;
  misunderstanding/friction; paraphrased interpretation and supporting page;
  elapsed time only when appropriate; observation versus moderator inference;
  contrary evidence; alternative explanation; content absent/access issue;
  proposed correction and required recheck. Minimize accidental identifiers.
- Private analysis row: question/ID; task/material version; observed pattern and
  counterexample; coverage/missingness; confounds; comparison run/not run;
  supported within this context / contradicted / inconclusive, with rationale;
  design revision; owner/capacity follow-up; revalidation needed. No hypothesis
  closure or competence score from preference or counts.
- Candidate public report fields, only after separate disclosure review: scope
  and versions; broad method; non-identifying findings including contrary and
  inconclusive cases; changes and unresolved IDs; limitations and next action.
  Suppress identifying combinations, quotes and small role/language breakdowns;
  if anonymity cannot be justified, publish only a gate status, not findings.

Pilot first, check comprehension of the prompts and workload privately, revise
once if needed with a versioned reason and owner approval; do not pool changed
conditions as equivalent. Stop after the approved count or earlier for withdrawal,
confidential disclosure, failed consent/access/storage, exhaustion or loss of
private controls. Do not replace missing records with recollections presented as
observations. After analysis, apply the deletion/withdrawal schedule even if
findings are inconclusive. The owner must budget any retest separately.

## Handoff state

Preparation delivers a protocol, reconciliation, proposed controls and blank
schemas only. DG-01/02/08, VAL-007 empirical acceptance and HYP-001–008 remain
open/untested; V03 human checks, field CWV, P2 REQ-015/016 and D-022 operational
choices retain their separate gates. Owner next action: review this proposal,
resolve and privately verify every checklist item, then separately decide whether
to authorize study execution or explicitly defer it with efficacy unresolved.
