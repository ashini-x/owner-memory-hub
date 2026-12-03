# Benchmark 2 — Optional Captions for Ordinary SSC Photo Doubt Support

Last updated: 2026-12-03 (Asia/Kolkata)

## Status

**In progress — first manual Medium Founder Council round.** The product brief, Astra's Plan Mode proposal and ChatGPT cross-review exist. The Owner's binding scope decision is recorded in PR #14. Astra's response to the remaining Plan Mode findings and Owner approval are pending. No application implementation, test result, delivery result or token-savings result exists.

- Task ID: `photo-captionless-flow-20261202`
- Source repository: `ashini-x/parmar-ai`
- Product task: ordinary SSC Photo Doubt support for captioned/captionless single photos and photo-only albums of up to five images.
- Task tier: Medium, provisional on Astra's source-based assessment; reassess only if new evidence materially changes scope.
- Benchmark purpose: use a genuine product task to evaluate the first manual Medium Council workflow and quality-adjusted Cline/FreeModel consumption. The feature is not itself a hard token cap or proven token-reduction change.

## Repository and artefact baseline

### Owner Memory Hub

- Latest verified `main` before this refresh: `7e2031a6759a43f227cffa27cbe70c8785d64ef9`.
- PR #13 is merged at that SHA. Its decision parks isolated-runner investigation/build and confirms it is not required for Council/Benchmark 2.
- PR #14: [council: add Parmar AI photo-doubt product brief](https://github.com/ashini-x/owner-memory-hub/pull/14).
- PR #14 base: `main` at `7e2031a6759a43f227cffa27cbe70c8785d64ef9`.
- PR #14 branch: `council/parmar-photo-caption-optional-20261202`. Verify its current head before continuing.
- PR #14 task artefacts under `council/parmar-ai/photo-captionless-flow-20261202/`: `00-product-brief.md`, `03-chatgpt-cross-review.md`, and `04-owner-scope-decision.md`.

### Parmar AI

- Latest commit search on December 2 returned `d69fab1028eb41519193d208824e7ce295fe46da` as `main`.
- This matches the product brief baseline. Re-fetch main before any source changes.
- Five pre-existing untracked report files recorded in `memory/current-state.md` are user/workspace data and must remain untouched.

## Product outcome under review

For the ordinary SSC Photo Doubt path only:

- Accept one supported photo or a photo-only album of up to five images.
- Caption remains optional.
- When supplied, a caption guides the task; for albums, retain the documented first non-empty caption behavior.
- When absent, use the existing image-task generation path to interpret visible SSC study content.
- When no discernible SSC task exists or necessary content is unreadable, ask one concise clarification rather than inventing an answer.
- Keep the existing generation path; no preliminary classifier or second AI call.

Preserve the product brief's authentication, privacy, bot isolation, one-photo/album-one-quota-unit, five-photo maximum, 7 MB per-image and 12 MB aggregate bounds, JPEG/PNG/WebP restrictions, video/mixed-media rejection, duplicate handling, Queue retry/idempotency/lease behavior, photo message ordering, transient image bytes and file-ID cleanup. No provider/model, quota algorithm, schema, storage, dependency or infrastructure change is authorized by the brief.

**Scope boundary:** PR #14's `04-owner-scope-decision.md` is binding. Do not inspect or change the permanently excluded area, including indirectly through shared code. If ordinary SSC work cannot be isolated without doing so, stop and report the exact blocker.

## Council review state

- Astra completed an initial Plan Mode technical proposal, supplied in the conversation as `latest_response_20261202_181233_IST.md`.
- ChatGPT's cross-review is in PR #14 `03-chatgpt-cross-review.md`.
- The Owner decision in `04-owner-scope-decision.md` supersedes conflicting earlier wording. CR-01 is closed by that decision and must not be reopened.
- Astra's remaining Plan Mode response is limited to CR-02, CR-03 and CR-04:
  - CR-02: distinguish prompt-contract tests and mocked clarification-packet delivery from actual visual-model quality; keep unverified model-quality claims explicit.
  - CR-03: establish that fallback applies only to valid supported ordinary-SSC photo jobs and does not admit blank non-photo/unsupported inputs, without inspecting the excluded area.
  - CR-04: identify existing Cline reporting/export sources for the next session and mark unavailable telemetry unknown.
- Astra must stop after that response. ChatGPT independently reviews it; the Owner approves material design before Act Mode.

## Initial Plan Mode telemetry

| Metric | Evidence |
|---|---|
| Source report | `latest_response_20261202_181233_IST.md` |
| Cline session ID | Unknown / not exposed |
| Main input | Unknown |
| Main cache-read | Unknown |
| Main output | Unknown |
| Aggregate input | Unknown |
| Aggregate cache-read | Unknown |
| Aggregate output | Unknown |
| Reasoning usage | Unknown |
| Duration | Unknown |
| Teammates | 0 reported |
| Repeated reads | Some repeated/path-correction reads noted; exact count and token impact unknown |
| Source changes / implementation tests | None in Plan Mode |
| FreeModel invoice usage | Not established |
| Token savings | Not measured or claimed |

## Evidence required before closing Benchmark 2

- Exact source repository, starting SHA and final task tier.
- Cline version/model/provider/effort/compaction as actually used; no configuration change for benchmarking.
- Session ID, duration and main/aggregate usage, with unavailable values marked unknown.
- Main-session input, cache-read and output separately; aggregate input, cache-read and output separately; reasoning where available.
- Relevant files read and repeated reads where observable; do not substitute a repository-wide inventory.
- Teammates and assignments only where evidenced.
- Changed files and complete diff.
- Targeted and mandatory test commands with exact outcomes.
- Security, privacy, quota, retry, idempotency, media-limit and cleanup review.
- Independent review findings and corrections.
- PR base/head SHA, checks on exact PR head, merge state and deployment evidence if later separately authorized.
- Owner acceptance.
- A quality-adjusted conclusion. No savings claim without comparable evidence.

## Stop conditions

- Any need to inspect, touch or indirectly change the permanently excluded area.
- Scope expands beyond the approved ordinary SSC behavior.
- New schema, provider, model, infrastructure, storage or quota behavior becomes necessary.
- Required security, data-integrity, tests or authorization safeguards cannot be preserved.
- Material architecture or complexity changes beyond the approved Medium plan.

When a stop condition occurs, report the exact evidence and wait for the appropriate review/decision. Do not silently expand scope.
