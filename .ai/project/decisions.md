# Project Decisions

Record approved project direction separately from unresolved choices. Initial
approval comes from the owner's project context initialization brief, not from
completed research or discovery.

## Decisions

| ID | Approved decision | Basis |
|---|---|---|
| D-001 | Adopt the vision and long-term outcomes in [Product Context](product-context.md). | Owner's product vision. |
| D-002 | Use a research-driven, evidence-based process before committing to product, design, or technical choices. | Owner's project principles. |
| D-003 | Explicitly distinguish verified facts, hypotheses, recommendations, open questions, and approved decisions. | Owner's evidence requirements. |
| D-004 | Prioritize authenticity, credibility, usability, accessibility, maintainability, privacy, and performance. | Owner's quality priorities. |
| D-005 | Never invent achievements or personal information; never expose private information or private AI workflow files. | Owner's authenticity and privacy constraints. |
| D-006 | Write project documentation in English; website language strategy remains open. | Owner's documentation constraint. |
| D-007 | Follow the phase order in the [Roadmap](roadmap.md), keeping later choices open until relevant discovery is complete. | Owner's roadmap and open-decision constraints. |
| D-008 | Limit this task to the three requested project context files; exclude website implementation, technology selection, implementation issues, and reusable workflow changes. | Owner's explicit task scope. |
| D-009 | After context initialization is merged, prepare a separate Research & Discovery Plan PR and update roadmap/context links. This authorizes planning documentation, not research execution or product/technical choices. Keep that PR open for review. | Owner's follow-up research-planning brief. |
| D-010 | Execute P0 public-source preparation and P1 literature/official-guidance research under the merged PR #2 plan, using Essential research and selective Extended investigation for consequential uncertainty. Do not initiate paid purchases, external outreach or personal data collection. | Owner's research-execution brief, 2026-12-02. Execution scope and pending closeout: [research record](../../docs/research/research-execution.md). |
| D-011 | Approve the bounded P0/P1 Essential research closeout and accept documented literature access limitations for this phase only. Preserve all outstanding literature gaps for targeted investigation before dependent positioning, personal branding and visual design decisions. Authorize self-correcting-review auto-merge for PR #3 only, local main update and repository verification; do not start P2 or subsequent phases. | Owner's explicit closeout approval and PR #3 merge authorization, 2026-12-02; [closeout](../../docs/research/research-execution.md#closeout-against-the-approved-plan). |
| D-012 | Execute P2 Website Benchmark using Essential research with selective extensions for experienced Senior/Staff Engineers, Ruby developers and independent product builders. Perform public website research, update evidence/context/roadmap, validate and independently review, then create a review-ready PR. Do not merge, start P3, approve product choices or implement the website. | Owner's P2 brief and 2026-12-04 resume; [benchmark report](../../docs/research/website-benchmark.md). |
| D-013 | Approve the bounded P2 Essential benchmark closeout and accept its documented limitations for this phase only. Preserve outstanding literature and benchmark gaps before dependent decisions. Authorize self-correcting-review auto-merge for PR #4 only and synchronization of local main; do not start P3. | Owner's explicit closeout approval and PR #4 merge authorization, 2026-12-04; [limitations](../../docs/research/website-benchmark.md#limitations-and-closeout). |
| D-014 | Import the owner-approved P3 handoff: accept questionnaire proposals, goal/interest ratings and corrections as owner preferences and candidate directions, retain all evidence gaps and add Interactive Engineering Playground to the candidate backlog only. Initial domain szymon.iwacz.pl selected; no initial ruby.pl integration; English primary / Polish secondary preferred pending validation. Authorize documentation/roadmap updates, validation, independent review, signed commit, push and a review-ready PR only. Do not merge, imply full P3 completion, begin outreach/collection or start P4. | Owner import brief and supplied handoff, 2026-12-04; [SRC-043 provenance and P3 status](../../docs/research/product-discovery.md), [responses](../../docs/research/discovery-responses.md). |
| D-015 | Import all three supplied P3 research documents into docs/research after privacy review, preserve evidence/limitations and owner decisions, reconcile source IDs, update gaps/hypotheses/indexes/context, validate, independently review, commit, push and open one PR. Preserve unrelated untracked files. Do not merge, close P3 or start P4; no outreach, new private-data collection, purchases, publication approval or product/technology selection implied. | Owner's explicit three-document import brief, 2026-12-04; [import provenance/source index](../../docs/research/p3-research-index.md). |
| D-016 | Import professional-evidence-register.md into docs/research after privacy review, reconcile evidence IDs, record the owner-approved preparation scope, update relevant P3 documentation/gaps, validate, independently review, commit, push and open one PR. Preserve unrelated files. Do not merge, close P3 or start P4; no fresh private collection, outreach, website publication or product selection is authorized. | Owner's explicit import brief, 2026-12-04; [SRC-096 provenance](../../docs/research/p3-research-index.md#professional-evidence-register-import-2026-12-04). |
| D-017 | Accept all nine categories for further content preparation, none excluded: employment history and roles; former employer names; non-confidential commercial project descriptions; public GitHub projects; open-source contributions; AI use in software development; certificates and distinctions; education; community activity and mentoring. Each item still requires accuracy, confidentiality, publication wording and rights verification. This does not authorize publication, private employer artifacts or third-party disclosure, content architecture, case-study priority or a later phase. | Owner approval reported in supplied SRC-096 section 2, 2026-12-04, recorded at owner's request in D-016. Original approval conversation was not supplied or independently checked. |

## Open decisions

The choices below remain **unresolved** within the stated boundaries. The investigation column identifies future
work to inform a decision, not an approved answer or authorization to begin it.
Completing an investigation alone does not approve a choice; record the owner's
approval and supporting evidence before treating a recommendation as decided.

| Decision area | Open question | Relevant investigation |
|---|---|---|
| Target audience | Who should the website primarily serve? | Research, benchmark, and product discovery. |
| Positioning | How should Szymon's professional identity and value be expressed? | Product discovery, strategy and positioning. |
| Domain operation | Initial domain szymon.iwacz.pl selected (D-014); ownership/DNS, costs and configuration unverified. No initial ruby.pl integration. | Later authorized ownership/operation checks and requirements. |
| Language strategy | English primary / Polish secondary preferred (D-014); what scope and capacity does evidence justify? | Audience discovery, requirements, and content strategy. |
| Content structure | What content belongs on the website, and how should it be organized? | Content audit and strategy, information architecture. |
| Functionality | Which capabilities serve validated needs? | Product discovery and requirements. |
| Visual identity | Which visual direction authentically supports the positioning? | Strategy and positioning, UX/UI design. |
| Technology stack | Which technologies fit the validated requirements and constraints? | Requirements and technical architecture. |
| Hosting | Which hosting approach meets the requirements? | Requirements and technical architecture. |
| Implementation scope | What should the initial release include? | Discovery, requirements, content strategy, and design, before implementation. |

## Research and recommendation status

Public-source findings are recorded in the
[literature evidence register](../../docs/research/literature-evidence.md).
The [synthesis](../../docs/research/literature-synthesis.md) proposes research
recommendations and untested hypotheses; no audience, positioning, product,
numeric quality target or technical architecture choice is approved by this work.
The owner approved the bounded P0/P1 Essential closeout and phase-limited
literature access gaps (D-011). All outstanding literature gaps remain queued
before dependent positioning, personal branding and visual design decisions.
P2 public-site observations and proposed REC-007–REC-012/HYP-004 are now recorded
in the [benchmark report](../../docs/research/website-benchmark.md). The owner
approved its bounded Essential closeout and accepted the documented
limitations for this phase only (D-013). Outstanding gaps remain open for targeted
investigation before dependent decisions. D-014 now authorizes the bounded
[P3 response import](../../docs/research/product-discovery.md), not empirical
completion or P4. Owner interests and accepted proposals do not establish
audience findings, professional claims or approved release requirements.
Preserve the distinction between evidence, proposals and approved decisions.

D-015 extends the P3 documentation record with a partial artifact audit, bounded
secondary audience research and feasibility/pilot proposals. It does not revise
D-014 owner preferences or D-011/D-013 phase-limited gap acceptance. No new
positioning, budget, provider, quality-target or release decision is approved.

D-016 adds the claim-level professional evidence register without replacing prior
records or decisions. D-017 records preparation categories, not claim-level
publication permissions. Candidate narratives and case studies remain proposals;
all P3 gaps, untested hypotheses and later-phase gates remain in force.
