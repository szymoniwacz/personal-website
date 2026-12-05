# G05 local search and curated snapshots

Goal [#13](https://github.com/szymoniwacz/personal-website/issues/13) is locally
authorized after bootstrap #17 and G04 #22 merged into main `b09dd03`, with
successful PR and post-merge CI. This is synthetic capability evidence, not
approval to publish factual portfolio content or evidence of audience success.

## Search and portfolio editing

`/search/` and `/pl/search/` include static indexes of released fixture, core and
writing entries. The search registry uses the same validated release inputs as
the detail routes. The explicit projection includes only route, language, kind,
title, summary, public body text and tags; it excludes source identifiers,
private locators, raw feedback, dates, approval and internal relationship metadata.
Never add private originals or confidential drafts to public Git. Approval flags
do not sanitize input; see [content editing](content-core.md) and
[writing/locales](writing-locales.md).

Search matches all normalized query tokens, ignoring case and Polish diacritics.
Title matches rank above summary/body matches; ties use route ordering. Language
and content-type filters restrict results. Input is bounded to 200 characters.
Queries stay in the current tab: no query URL, network request, telemetry or
query storage. Submit with Enter or Search; Reset clears the query and type,
announces the result count and focuses the query. No-results text suggests reset.
These are deterministic relevance rules, not measured search quality.

Project indexes filter exact stack, context and maturity in their original order.
G10 adds factual demo/prototype/tooling/experiment/contribution filters alongside synthetic maturity; [portfolio evidence](project-portfolio.md) records the current cleared corpus. All controls use native labels,
buttons and selects; result counts use polite status announcements. Without JS,
or when the enhancement module is blocked, controls remain hidden and all static
links remain available. No remote index download is needed. Routes retain shared
canonical/alternate generation, noindex and the reserved fixture origin.

## Offline snapshot maintenance

`src/content/github-allowlist.json` pins exact case-sensitive `owner/repo` names
and numeric repository IDs. `src/content/github-snapshots.json` holds reviewed
public snapshots. The original G05 lists were empty. G10 now supplies eight individually cleared pins and captures; [portfolio evidence](project-portfolio.md) owns their current disposition. Durly remains excluded. Fixture pins/responses
exist only in unit tests and are not represented as the owner's GitHub work.

No live refresh adapter, production token, scheduled task or cloud job is enabled.
Normal build and tests never contact GitHub. A separately authorized future live
adapter would need the same public identity checks, timeout bound, no private
discovery and explicit permission before activation. Fork collection is currently
rejected; the existing fictional fork portfolio example is independent of this
snapshot pipeline. Supporting real forks later needs a scoped attribution review.

To prepare a candidate **after** individual publication clearance:

1. In a review branch, pin the approved public repository name and numeric ID.
   Keep the list at most 20 entries. Review any addition, removal, rename or ID
   change explicitly; no account enumeration or automatic discovery is supported.
2. Obtain an already captured, public-safe capture envelope separately under appropriate
   authorization. The tool does not acquire responses. Keep it outside public Git
   until inspected; do not capture authenticated/private responses or tokens.
   Format: `{ "capturedAt": "2026-12-05T00:00:00Z", "repository": { ... } }`.
   The repository object is the captured public response. Preserve the actual UTC
   capture timestamp; replay/review must never advance it. The tool validates
   chronology, but cannot independently attest the supplied capture provenance.
3. Run `npm run snapshots:prepare -- owner/repo /path/to/captured-response.json`.
   This offline command reads at most 64 KiB from a regular file. It requires the
   pinned name/ID, `private: false`, `visibility: public`, `fork: false`, exact
   GitHub source URL, valid capture/source dates, bounded description/language and a
   nonnegative integer star count. It emits only a candidate JSON object to stdout,
   stripping unselected response metadata and retaining the capture time as
   `checkedAt`. Failure exits nonzero with a fixed
   message and never overwrites the existing cache or prints raw input/errors.
4. Inspect the description and all values for rights, accuracy and provenance.
   Add the candidate to the cache array in the same reviewed PR. Run
   `npm run validate` and the browser suite, preview EN/PL projects and review the
   diff before human merge. Candidate generation is not publication approval.

The saved source link, last-checked timestamp and source-pushed timestamp are
shown explicitly. Snapshots older than 30 days are labeled stale **at build time**;
otherwise they are labeled cached, never live. A long-lived artifact may age
further: consult its visible timestamp or rebuild; there is no visit-time refresh.
An allowlisted repository without cache says unavailable. Maintenance transport
tests use synthetic responses only, return the existing cache on failure without
changing its date, and distinguish cached/stale/unavailable. A hung transport is
aborted after at most five seconds with no retries. A newly private/deleted or
renamed repository needs human review/removal; public cache never silently adopts
another identity. Previously public data may remain in Git history after removal.

## Validation and remaining gates

REQ-003/011/012/018/019/021/022/024 and VAL-008/010/011/013 have bounded fixture
coverage: public projection/draft exclusion, deterministic query/filter/Unicode
and reset behavior, source pin/public/fork rejection, malformed cache and dates,
timeout/error/stale fallback, and prior route/language/publication checks.
Browser cases exercise keyboard submit/reset, locale matching, no results,
local-only requests, no-JS index/routes, project filters, unavailable snapshot,
axe and 320px reflow. Recorded execution results belong in the PR handoff.

Manual screen-reader/physical-device/zoom checks, empirical search relevance and
audience efficacy remain open. RV-01–RV-10 are desk-derived scenarios, not observed
participant success. No HYP, publication or research gate closes. Real content,
CV/contact approval, editorial capacity, domain/DNS, hosting/cost/provider,
production security and deployment remain separate gates under D-022.

## Recovery

Inspect `git log -- src/content/github-snapshots.json` and the relevant prior
commit before choosing a recovery. Restore a reviewed prior cache or remove a
pin/cache pair with a new signed correction/revert commit on a branch; rerun
validation and obtain human PR review/merge. Search is regenerated from corrected
approved sources. Published history stays append-only. No production recovery,
deployment or automatic merge is performed by this goal.


## G08 integration follow-up

Search type options and result metadata now use localized display names (for
example Polish `Projekt`, `Studium przypadku`, `Artykuł`), while `project`, `case`
and `writing` remain stable internal filter values. A Polish browser regression
checks the names, filtered counts, reset and conventional result link. Technical
integration results and remaining acceptance gates live in the
[integration/readiness report](integration-readiness.md).
