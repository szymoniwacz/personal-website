# Research Evidence and Decision Templates

Status: empty instruments for future work. IDs and placeholders below are format
examples, not populated research records or approved choices. Use with the
[main plan](research-discovery-plan.md), [questionnaire](discovery-questionnaire.md),
[source review](source-review-plan.md), and [benchmark](website-benchmark-protocol.md).

## Record rules

Keep stable, unique IDs and explicit links, not just free-text summaries:
`Q### -> SRC/INT/OBS -> EVD -> HYP -> REC -> DEC -> REQ -> VAL`.
A link describes the relationship; it does not prove a claim. Record contradictory
and negative evidence, missing information, context, reviewer, and date. Do not
renumber existing IDs when adding evidence. Correction supersedes a prior version
with a reason; retain history. Required unknown fields say “unknown,” not a guess.

Record types:

| Prefix | Type | Meaning |
|---|---|---|
| SRC | Source | Bibliographic or official source metadata and exact locators. |
| INT | Interview | Consented session summary, pseudonymous role and context. |
| OBS | Observation | Directly observed behavior or website fact within a recorded scope. |
| EVD | Evidence claim | Scoped factual proposition supported by sources/observations; confidence and limitations explicit. |
| HYP | Hypothesis | Untested or evaluated proposition with a falsification plan. |
| REC | Recommendation | Proposed action and alternatives with evidence and trade-offs; no approval implied. |
| DEC | Research decision record | Owner decision proposal/approval record, linked to the canonical project decision ID after approval. |
| REQ | Requirement candidate | Traceable functional/quality statement; status remains proposed until approved. |
| VAL | Validation | Reproducible check of a requirement, hypothesis, or outcome. |

Canonical approved project decisions remain in `.ai/project/decisions.md`.
Research DEC records link to those entries; they must not create a competing
approval ledger. Never overwrite D-001–D-008 or silently turn open choices into
requirements. ADRs are for significant later architecture decisions, not a way
to select technologies during plan preparation.

## Proportionate recording

Under [Essential research](research-discovery-plan.md#research-execution-profiles),
one compact register can combine these templates. Keep ID/type, question/decision
scope, date, exact source or observation locator, evidence versus interpretation,
confidence/limitations, alternatives and approval status. Include test/context and
privacy fields when applicable; mark unknowns explicitly. Do not require empty
standalone files or irrelevant fields just to satisfy a template.

Extended may separate records and add detailed coding, sampling, calibration or
raw-measurement references for the specific uncertainty being investigated. Both
profiles retain counterevidence, publication rights and confidentiality controls.
Record execution profile and scope once per study/phase and reference it from
individual entries; a single phase-closeout table can cover multiple packages.

## Source record

```text
SRC-<id> / version / researcher / recorded-at:
Author or responsible organization:
Title / publisher / edition / ISBN if book:
Canonical URL / exact page, section or criterion:
Publication/update date / access date / standards status:
Access scope: full relevant text | excerpt | metadata only | unavailable
Question IDs and phase:
Claim type: normative | empirical | framework | anecdote | marketing
Method, sample and context (or not disclosed):
Authority / methods / recency / relevance / conflicts / corroboration:
Credibility tier with rationale:
Paraphrased claim / separately labeled project interpretation:
Limitations / contradictory sources / next verification:
Rights and permitted evidence storage:
```

## Interview or observation record

```text
INT-<id> or OBS-<id> / version / date / researcher:
Protocol and sample versions / question or task IDs:
Participant code and relevant role/context (no identifying details):
Consent scope and approved private consent-record reference:
URL and element locator for public-site observation:
Environment / materials / task / starting condition:
Observed behavior or scoped statement:
Reported opinion (separate from observed behavior):
Outcome / timing / assistance / error or counterexample:
Private raw-evidence reference (never credentials or public participant identity):
Researcher interpretation (explicitly separate):
Confounds / missing data / confidence / reviewer:
Retention/deletion deadline and approved access owner:
```

## Evidence claim and synthesis

```text
EVD-<id> / version / date / owner:
Question IDs / phase / narrowly scoped factual claim:
Supporting SRC/INT/OBS IDs with exact locators:
Contradictory or missing evidence:
What was verified, by whom, and within which scope:
Sample/context, transfer limits and uncertainty:
Confidence: low | medium | high, with claim-specific reason
Possible interpretations (not decisions):
Next verification / review trigger:
```

## Hypothesis and experiment

```text
HYP-<id> / version / owner / date:
Question IDs / evidence motivating the hypothesis:
If <candidate change/context>, then <observable outcome>, because <reason>.
Status: untested | testing | supported in scope | contradicted | inconclusive | deferred
Population/context and recruitment route:
Method / instrument / comparison or baseline:
Predeclared success threshold and disconfirming evidence:
Sample rationale / stopping rule / analysis plan:
Privacy/access constraints / resource cap / dependencies:
Observed result and EVD/VAL IDs: blank until executed
Alternative explanation / confidence / limits:
Recommendation or next experiment (separate from approval):
```

A supported hypothesis is not a universal fact or an approved product choice.
Approve thresholds before collecting confirmatory observations. Do not tune a
threshold retrospectively; a change creates a new experiment version. Sparse or
conflicting evidence is inconclusive, not implicitly supportive.

## Recommendation and owner decision

```text
REC-<id> / DEC-<id> / version / date / proposer:
Decision area / linked Q, EVD and HYP IDs:
Problem and evidence scope:
Options, including defer or do nothing:
Recommendation and rationale:
Costs, privacy/accessibility effects, trade-offs and uncertainty:
Dependencies / reversibility / review trigger:
Status: proposed | awaiting owner | approved | rejected | deferred | superseded
Owner identity / approval date / exact approval record: blank until approved
Canonical project decision ID and link: blank until approved
Superseded record and why:
Affected roadmap, content, requirements or later validation:
```

No preference score, source quotation, plan approval, or interview answer supplies
product approval by itself. After an explicit owner decision, update the canonical
ledger and directly affected documentation through a scoped reviewed change.

## Requirement, metric, and validation record

```text
REQ-<id> / proposed or approved / version:
User task and objective / decision and evidence IDs:
Requirement statement and boundary:
Metric: name, formula, numerator/denominator, units and exclusions
Baseline and observation window, or unknown with collection plan:
Proposed target, rationale and owner approval reference:
Measurement method / instrument version / environment:
VAL-<id>: task, expected outcome, dataset/sample and date
Actual result and raw evidence: blank until executed
Pass/fail/inconclusive / uncertainty / regression and review trigger:
```

For professional achievements, additionally record claim owner, individual/team
attribution, baseline, time window, evidence provenance, confidentiality review,
publication permission, approved wording, and recheck date. Omit unsupported claims.

## Benchmark row and phase closeout

```text
BENCH run / protocol / sample versions / evaluator / UTC date:
Candidate / stratum / inclusion rationale / frozen URLs:
Task / observation IDs / environment manifest:
Dimension / score 0–4 or unknown or N/A / evidence / confidence:
Raw metrics and capture failures / coverage / disagreements:
Interpretation / transfer limitations / candidate HYP IDs:
```

```text
Phase / execution profile / decision scope / accountable owner / date / status:
Entry dependencies verified:
Methods and scope actually executed (deviations from plan):
Deliverables and evidence IDs:
Exit criteria checked / reviewer / findings:
Outstanding gaps and approved deferrals with reasons:
Decisions proposed vs approved / approval references:
Next-phase prerequisites / blockers / revisit trigger:
```

## Storage and safe publication

This repository is public. Commit only sanitized research protocols, evidence
summaries with appropriate rights, and approved project documentation. Keep raw
interviews, consent records, personal answers, contact details, confidential
artifacts, and sensitive commercial information out of Git history. Before any
collection, obtain owner approval for a private storage location, restricted
access roles, retention period, deletion process, participant notice, and consent
method; none is selected by this plan. If these are unavailable, pause collection
and continue only public-source or non-sensitive planning work. A private-reference
ID must not expose a private URL or identifiable file name. Review summaries for
indirect identification, including combinations of employer, role, and geography.
