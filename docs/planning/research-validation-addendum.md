# Research validation and implementation readiness addendum

> Import reconciliation — SRC-103, D-023/D-024, 2026-12-04.
> Source SHA-256: `82be97534400e06edecab5287a1e6ba888729a85f59d48cd389a6174cc07d509`.
> PR #8 was verified open at `83aff8c`, matching this addendum and the local branch;
> the existing published commit is retained and updates use forward commits only.
> Original root source remains untouched and excluded from the commit. This copy
> preserves all original sections below with this provenance note added.
>
> Statements about the earlier analysis environment, private recruitment materials,
> feedback and prior literature follow-up are supplied-source reports, not fresh
> repository checks or independent corroboration. No underlying private material
> was supplied or inspected during import. RV-01–RV-10 are analyst desk scenarios,
> not participant observations or successful website tasks. No personal recruitment
> feedback, employer decision detail, private locator, contact value or credential
> is imported. Reported npm EAI_AGAIN and cache results were not rerun here; they
> establish neither repository test failure nor Astro incompatibility. No project
> installation, version pinning, build, browser or performance test occurred.
>
> Import checks independently recomputed all ten text-pair and four border ratios
> using the specified sRGB formula: all rounded ratios and unrounded classifications
> agree. White on the dark accent fails; the selected alternative passes. These are
> mathematical token checks only. Rendered states, adjacent colors, forced colors,
> accessibility and empirical comparative HYP-001–HYP-008 remain unvalidated.
> Fresh public-source reads/excerpts, their exact scope, PyPI direct-access failure
> and new/reused IDs are in the [source index](../research/p3-research-index.md#research-validation-addendum-import-2026-12-04).
>
> [Canonical requirements](../../.ai/docs/project-requirements.md) retain
> REQ-001–REQ-024 and BP aliases; REQ-013 is refined, with RV links in
> VAL-007/008/010/011. [Blueprint](preimplementation-blueprint.md) owns the current
> UX/playground specification; this addendum owns the calculation and desk-scenario
> record. [Claim register](../research/professional-evidence-register.md#research-validation-evidence-update-2026-12-04)
> narrows only PE-027/034 support. Existing source classes, permissions and unknowns
> remain unless explicitly updated. [Gap dispositions](../research/discovery-gaps.md#research-validation-dispositions-2026-12-04)
> preserve P3 and publication gates. No full book reading, complete benchmark audit,
> observed hiring efficacy, publication permission or credential verification is added.
> D-022 domain/hosting costs/deployment deferrals remain; G01 can address fixture-only
> compatibility after separate stage 13 authority, merge and bootstrap readiness.
> This import authorizes documentation through reviewed commit/push to PR #8 only;
> no implementation, merge, deployment, collection/outreach, service or purchase.

Date: 2026-12-04. Dependency: PR #8, head 83aff8c, main baseline 9172e44. English project documentation. Owner delegates remaining design and verification choices; no fabricated empirical findings, private disclosure, purchase, or deployment. This addendum is a proposed reviewed update to PR #8, not a merge or stage 13 authorization. Preserve D-001–022, SRC-001–102, REQ-001–024, all Q/FC/PE/HYP/VAL IDs. Allocate new canonical IDs only after checking the ledger.

## 1. Evidence and actual checks

Public sources rechecked in this pass via indexed excerpts, 2026-12-04:

- https://railsgirls.com/krakow2013.html — organizer lists owner as coach, April 19–20 2013.
- https://railsgirls.com/krakow2014.html — organizer lists owner as coach, April 5 2014.
- https://railsgirls.com/cieszyn.html — organizer lists owner as coach, October 15–16 2016.
- https://pypi.org/project/diffrat/ — confirms package publication and indexed release 1.1.2; no download or adoption inference. Refresh release status at publication. Update PE-027 with distribution evidence and PE-034 with Rails Girls evidence, without upgrading WebMuses or other credential claims. Public links do not grant rights to photographs/logos.
- https://docs.astro.build/en/guides/content-collections/ — build-time schema and static routes supported.
- https://docs.astro.build/en/guides/integrations-guide/node/ — static output does not require Node server adapter. Reuse existing Astro sources where possible; distinguish guide capability from actual version compatibility.
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html and https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html — 4.5:1 normal text and 3:1 essential non-text contrast; scope-specific requirements, not full conformance.

Earlier literature follow-up identified supplementary materials for Fitzpatrick, Dunford, Kleon, Anderson, Walter, Rosenfeld/Morville/Arango and Wheeler. Exact excerpts and editions were not re-audited here; retain as leads rather than claim full reading or independent corroboration. Earlier digital-presence and profile-consistency observations remain leads except for the public sources above. No DNS/domain/hosting/cost/deployment investigation is required before local build.

Actual runtime probe in isolated analysis environment: Node v22.16.0, npm 10.9.2; `npm view astro version engines --fetch-retries=0 --fetch-timeout=5000` failed with EAI_AGAIN resolving registry.npmjs.org. No cached Astro package was listed by `npm cache ls astro`. No Astro installation/build, version compatibility, browser test, production CI or performance test performed. Do not equate this network failure with Astro incompatibility. G01 must resolve supported versions, lock dependencies, run actual build/typecheck/tests and record commands before subsequent product tasks. Use synthetic fixtures only in this technical check; keep provider/deployment out of scope.

## 2. Calculated design token validation

Computed in Python using sRGB linearization (c <= 0.04045: c/12.92; otherwise ((c+0.055)/1.055)^2.4), relative luminance 0.2126R + 0.7152G + 0.0722B and (Llighter+0.05)/(Ldarker+0.05). Ratios rounded to three decimals for display; acceptance uses unrounded ratios.

| Background | Foreground | Ratio | Normal text >=4.5 |
|---|---|---:|---|
| #F8FAFC | #0F172A | 17.063 | pass |
| #F8FAFC | #475569 | 7.243 | pass |
| #F8FAFC | #0F766E | 5.231 | pass |
| #FFFFFF | #0F766E | 5.473 | pass |
| #0B1220 | #E5EDF5 | 15.838 | pass |
| #0B1220 | #A8B6C8 | 9.085 | pass |
| #0B1220 | #5EEAD4 | 12.657 | pass |
| #111C2E | #5EEAD4 | 11.547 | pass |
| #5EEAD4 | #FFFFFF | 1.479 | FAIL |
| #5EEAD4 | #0B1220 | 12.657 | pass |

Select button foreground white on light-theme accent #0F766E (5.473), dark background ink #0B1220 on dark-theme accent #5EEAD4 (12.657). Select #64748B as candidate essential control border against light background/surface and dark background/surface (4.548, 4.759, 3.934, 3.589 respectively; all exceed 3:1). Distinguish decorative from essential borders. Use underlined inline links; focus outline must contrast with actual adjacent colors, with offset/two-tone treatment as needed. Test rendered hover, focus, active, selected, disabled, error, text overlays and forced colors separately. These calculations validate specified pairs only, not complete WCAG conformance. Add automated token checks at G02 and manual VAL-010.

## 3. Recruitment-derived requirements and desk walkthrough

Use existing owner-approved recruitment materials, actual application prompts and documented feedback already reviewed in ChatGPT; no new identifiable collection. Private source locators, raw transcripts, employer recruitment decisions and feedback must not be copied to public Git. The following generalized task scenarios are analyst synthesis, not participant observations. Actual employer feedback supports the need to show database reasoning and architecture scope, but not a conclusion that a website would reverse a hiring decision. Application prompts support explicit contribution, public code, engineering workflow and trade-offs; candidate-prepared answers are not independently corroborated outcomes.

| Scenario | Expected route from home | Evidence | Desk coverage / outstanding |
|---|---|---|---|
| RV-01 Identify specialization, experience, CV and contact | Home -> Experience/CV/Contact | PE-015–020, employment chronology | planned direct actions; actual copy and approved CV pending |
| RV-02 Explain technical leadership and scope | Experience -> password-sharing case | PE-008/012/013/015 | planned; no organization-wide authority or numeric adoption claim |
| RV-03 Explain a database decision and trade-off | Experience -> SQL case; Projects -> PulseLens/Spree | PE-001/009/021/022 | planned; qualitative commercial outcome, synthetic measured workload separate |
| RV-04 Inspect migration/model/query reasoning | Projects -> Spree; Playground -> database examples | PE-001/002/009; declared migration knowledge | gap in explicit demo coverage; add conditional educational examples below |
| RV-05 Explain external API reliability | Experience -> integration case; Playground -> retry | PE-010 | planned; actual retry policy details unverified |
| RV-06 Inspect public contribution and challenging work | Projects -> Spree/WebMCP -> source PR | PE-001–007 | planned; shipment patch inspection pending, no claim of sole authorship |
| RV-07 Explain AI-assisted workflow and accountability | Projects -> adapter/Feedback Inbox/SafeLog/WebMCP | PE-005/023–025 | planned; no private workflow internals, productivity figures or model-quality guarantee |
| RV-08 Distinguish commercial and independent technology experience | Experience + Projects maturity/role metadata | PE-014/017/021/027/028 | planned; Python production scope bounded, Swift/ClickHouse independent; no Staff/Architect past title |
| RV-09 Read core information in requested language | Locale switch -> corresponding route | Q081–088 | planned EN/PL parity, actual translations and maintenance effort untested |
| RV-10 Distinguish demonstration from achieved result | Playground -> text explanation/evidence | PE-022 and synthetic fixture labels | planned; no runtime or user test |

Desk review checks that each scenario has a planned destination and evidence relationship; all ten have destinations, RV-04 reveals a coverage improvement. This is specification inspection, not timed navigation, actual task success or representative hiring research. Add these scenarios to VAL-007/008/011 as appropriate, with source evidence and observed results only when executed. Do not invent evaluator participants. Keep actual participant research subject to DG-02 readiness and explicit authority.

## 4. Design refinements and bounded playground scope

Retain Astro static, strict TypeScript, bilingual core, editorial journal, existing 24 requirements and G01–08 order. Refine REQ-013/G06 with two small additional deterministic educational examples: (a) Rails query design (prepared scope/eager loading examples, synthetic query counts), (b) migration sequencing (expand/backfill/switch/contract, conceptual locks and failure/recovery). These are not real database execution, migration safety guarantees or proofs of skill. Keep terminal, prepared Ruby output, synthetic analytics and Retry-After demo. Each must have pure logic or prepared content, test cases, keyboard/reset where interactive, conventional links and equivalent textual explanation. SQL optimizer, broader architecture explorer, payment flow and code review lab are optional later expansions, not mandatory new initial goals. Avoid scope inflation. Use genuine PR evidence for code-review/architecture discussion rather than pretend to execute tools. REQ-014 remains deterministic evidence navigator, not an LLM.

## 5. Hypotheses and gaps disposition

| Hypothesis | What current evidence supports | What remains to test |
|---|---|---|
| HYP-001/005 | Recruitment questions justify overview plus detailed evidence as a design direction | Actual comprehension and findability versus continuous presentation |
| HYP-002 | Explicit contribution and project scope requested in application materials | Whether proposed explanation improves accurate attribution |
| HYP-003 | Palette pairs tested; editorial direction consistent with owner values | Rendered component usability and perceived credibility versus plain factual alternative |
| HYP-004 | Desk scenario routes cover identity/evidence navigation | Real keyboard/mobile paths, backtracking and task completion |
| HYP-006 | Historical role requirements support Ruby plus wider architecture/AI evidence; scope must remain honest | Actual interpretation of fit and seniority by evaluators |
| HYP-007 | English recruitment materials support EN primary; owner prefers PL secondary | Incremental Polish benefit and actual translation maintenance capacity |
| HYP-008 | Engineering questions motivate prepared demos and real case studies | Whether optional demos improve comprehension without distracting or misleading |

All eight HYP remain untested as empirical comparative hypotheses. No invented outcomes or closure. DG-01/02: retrospective analysis is secondary task evidence, not direct website behaviour; participant consent/storage/access/retention/capacity remain gates. DG-03: add narrow public evidence above; all individual claims, rights, credentials and confidential details remain gated before public Git. Unverified 10xDevs/award/Google Data Analytics/WebMuses claims omitted from public product until verified; no repeated owner requests before build. DG-04: no baseline or ranking claims; profile consistency may be addressed in content review, domain/operations deferred. DG-05/06: original access and benchmark limits persist; do not claim new complete audits. DG-07: actual runtime verification blocked here; G01 compatibility/build gates, D-022 operational deferral. DG-08: explicit validation scenarios and contrast calculations are bounded engineering checks, not comparative user experiments. DG-09: empirical P3 not closed; delegated design baseline is sufficient to prepare local foundation subject to separate stage 13 authority and bootstrap readiness. Keep release gates. Do not treat unresolved release issues as a reason to block safe fixture-only local foundation.

## 6. PR #8 integration and acceptance

Update existing PR #8 branch only if current head and authorization match; otherwise stop and report conflict. Import this addendum under docs/planning, update canonical requirements (REQ-013 refinement, VAL-007/008/010/011 scenario/check links), blueprint UX and playground scope, evidence register PE-027/034, source index, gap register, decision ledger and roadmap. Preserve historical evidence scopes and previous decisions; mark new design refinements delegated, not user-tested. Record actual failed npm probe without claiming project test failure. No private source details, raw feedback, contact data or credentials. Verify links, unique IDs, requirement mapping, preserved prior decisions, privacy, workflow leak and adapter tests; independent review and signed commit, push to existing PR. No merge, stage 13 code, deployment, outreach or purchases. Existing untracked files untouched. No need for another owner decision on reversible design details. Report remaining runtime and empirical gates succinctly. Separate authorization to start G01 after merge remains necessary.
