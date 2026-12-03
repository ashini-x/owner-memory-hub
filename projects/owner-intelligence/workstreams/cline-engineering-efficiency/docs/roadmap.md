# Roadmap — Cline Engineering Efficiency and AI Founder Council

Last updated: 2026-12-03 (Asia/Kolkata) — PR #14 documentation and continuation checkpoint verified

## Outcome

Build a two-model AI Founder Council with clear role boundaries, independent technical planning, evidence-based challenge/resolution, shared GitHub records and a safe implementation-to-release process. Reduce avoidable startup discovery, repeated context, duplicate agent work and PR/release polling without sacrificing quality.

A phase is complete only after implementation, verification and recorded evidence. A document or prompt alone does not make a runtime workflow operational.

## Phase 0 — Baseline and discovery

**Status: Complete.**

Established Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, existing FreeModel-compatible provider, cproj launcher/registry, global instructions, local repository mapping and usage reporter.

Verified the initial cproj prompt starts a discovery task as soon as a project is selected. The diagnostic did not prove that all tracked source files are read.

Exit evidence: December 2, 2026 startup diagnostic recorded in memory/current-state.md.

## Phase 1 — Idle project launch

**Status: Complete — Owner-observed idle launch and explicit read-only task passed on 2026-12-02.**

The Owner supplied Cline's final report on 2026-12-02. Cline reported the one-hunk removal of the startup discovery prompt and its trailing argument, backup/hash verification, unchanged permissions, successful `bash -n`, exact prompt-free final invocation and preservation of all preceding cproj logic. These static checks were reported by Cline and were not independently rerun by ChatGPT.

The Owner then ran `cproj parmar-ai` in Cloud Shell. The initial process check showed the Cline Hub daemon (PID 3804) with no child processes; it was intentionally left running. Cline opened and waited for an explicit instruction. In response to a harmless read-only prompt, Cline reported:
- Repository `ashini-x/parmar-ai`, branch `main`, HEAD `d69fab1028eb41519193d208824e7ce295fe46da`.
- No staged or unstaged tracked-file changes.
- Five untracked reports (2026-11-30 remove-flowtest, 2026-12-02 repository-discovery, personalized-revision-quiz, scoped-discovery and `reports/latest.md`); preserve all five as user/workspace data.
- No task began before the Owner's prompt; Cline read only local Git metadata/status and reported no source reads, file modifications, commits or pushes.

This satisfies the Phase 1 idle-start objective and the explicit-task smoke test. The full pre-launch cproj terminal log was not supplied, so detailed fetch/synchronization subchecks are not separately evidenced in this record. The static report says the existing cproj safety/synchronization logic was preserved. The Cline Hub daemon was not stopped.

The reported final invocation remains:

~~~bash
exec cline -i --auto-approve true --thinking medium --compaction agentic
~~~

Rollback information is retained in memory/current-state.md. Preserve the cproj backup; do not change the launcher again absent a concrete regression.

**Phase 1 acceptance: PASS. Phase 2 has since started and remains in progress; see the Phase 2 work-package status below.**

## Phase 2 — Task-aware context and evidence-based delegation

**Status: In progress. Phase 2A implementation audit: PASS. Runtime acceptance: NOT VERIFIED (deferred). Phase 2B response exporter: 29 synthetic tests reported passing and first multi-section live Markdown download received by Owner.**

Phase 2 has two separate work packages.

**Phase 2A — task-aware policy:** the Owner approved three changes to `~/.cline/rules/20-autonomous-engineering-workflow.md`: scope/mode-limited lifecycle; provisional task tiers with explicit risk-based escalation; and delegation with inherited authority and main-agent accountability. The supplied read-only audit reports an exact byte-for-byte match to the approved wording and retained diff, all 19 lifecycle steps in order, verified backup/restore evidence, and six untouched control-file hashes. Original SHA-256: `4971eade7e85508afb3b08f79e55ffa15d1ef8aa7c731db13092d0bcb6e60951`; live SHA-256: `1142eafcbb9982023d5a53044ff5d09b51ac0638ebffe6d85af7566177142635`. Implementation audit is PASS. ChatGPT reviewed Cline's supplied report rather than independently reading the live Cloud Shell filesystem.

The same-day isolation preflight failed for the current Cloud Shell/Cline launch: the session can access the real home/workspace, Cline settings and credential directories, general command tools, GitHub/Cloudflare connectors and local Docker socket. The existing `cproj` launcher does not sandbox Cline. Network restrictions, brokered provider communication and complete isolated-session telemetry remain unverified. No fixture or acceptance session was created or run. **Do not run the nine-case suite in the current environment.** Isolated runner investigation and build are **PARKED**. Reconsider only for a concrete engineering need and with separate Owner authorization.

**Phase 2B — response export:** `$HOME/bin/save-cline-response` is reported installed at mode `0700`, new SHA-256 `99fa36620f08660016bc1e4e15a655e0a9d15bb40eebfb3b6d43cc45e24e73b4`. Cline reports 29 synthetic tests passed. The no-argument selector uses the uniquely latest timezone-aware session-record `updated_at`; tied or invalid activity fails closed. A running session is refused. Detached idle sessions require the Owner to confirm the visible answer by typing `EXPORT`. The Owner has received `latest_response_20261202_160303_IST.md`, a UTF-8 Markdown file of 6,279 bytes and 68 lines containing multiple sections, tables and a fenced code block. This confirms one real multi-section browser download. ChatGPT did not independently compare the file byte-for-byte against the original Cline message artifact.

Keep Phase 2 open and preserve the installed rule and exporter. Deferred synthetic acceptance does not block the first Medium Council round or Benchmark 2.

Desired behavior:
- Read applicable mandatory instructions.
- Identify the requested outcome, affected components, interfaces and dependency edges.
- Read task-relevant entry points, implementation, schemas/contracts and tests.
- Broaden investigation when evidence requires it, not by a blanket entire-repo scan.
- Avoid repeated reads when source/evidence is unchanged.
- Preserve complete required validation and diagnostic output.
- One main Cline agent by default for small/medium work.
- Spawn only genuinely independent bounded tasks with demonstrated benefit.
- Avoid multiple agents duplicating discovery or review.
- Preserve specialist references selectively.

Acceptance: policy diffs do not weaken safeguards; a controlled task demonstrates scoped discovery; main and aggregate usage separately recorded where available; no savings claims without comparable evidence.

## Phase 3 — Dual-model Founder Council

**Status: First manual Medium Council round in progress.** The Council vision/templates remain merged from PR #5. The first actual Medium round is underway in PR #14; it is a manual GitHub-mediated pilot, not proof of automated agent messaging or mature end-to-end operational maturity.

Read docs/founder-council-vision.md, docs/council-artifact-templates.md and docs/cline-founder-council-handoff.md.

Scope:
- Establish ChatGPT as Product and Systems Strategist.
- Establish Cline/GPT-6.2 Astra as Technical Co-Founder/CTO.
- Owner remains CEO/Product Owner and decision authority.
- Use Small/Medium/Major task tiers.
- Medium: ChatGPT product brief → Astra repository-grounded proposal in Plan Mode → ChatGPT independent challenge → Astra evidence-based response → Owner approval of material design → Astra implementation in Act Mode → Astra validation and PR handoff → ChatGPT independent PR review and release coordination.
- Major: both models prepare independent first proposals from same repository baseline before seeing the other's architecture; then cross-review and resolve material disagreements with evidence.
- Store proposals, reviews, responses and accepted decisions in separate GitHub artefacts under council/<repository-slug>/<task-id>/.
- Explicitly transfer exact branches, commit SHAs and file paths between environments.
- Exchange versioned GitHub artefacts manually; there is no automatic agent-to-agent communication or shared session.
- Preserve role-owned documents and avoid concurrent writes.

Acceptance:
1. Both roles have usable handoff prompts.
2. Medium and Major workflows are distinct and repeatable.
3. Each handoff identifies repository baseline and exact artefact commit/path.
4. Material disagreements have evidence-based responses or remain visibly unresolved.
5. Owner approval gates major architecture decisions.
6. A real Medium task completes a Council planning round without implementation beginning before approval.

### First Medium Council round — Benchmark 2 (in progress)

- Owner Memory Hub PR #14: [council: add Parmar AI photo-doubt product brief](https://github.com/ashini-x/owner-memory-hub/pull/14).
- Branch: `council/parmar-photo-caption-optional-20261202`; base `main` at `7e2031a6759a43f227cffa27cbe70c8785d64ef9`. Verify the live PR head before continuing.
- Task: optional captions for the ordinary SSC Photo Doubt flow in `ashini-x/parmar-ai`. Product brief baseline: `d69fab1028eb41519193d208824e7ce295fe46da`, still latest Parmar AI main in the December 2 commit search.
- Council artefacts: `00-product-brief.md`, `03-chatgpt-cross-review.md`, and `04-owner-scope-decision.md` under `council/parmar-ai/photo-captionless-flow-20261202/`.
- The Owner's decision in `04-owner-scope-decision.md` is binding and supersedes conflicting earlier artefact wording. CR-01 is superseded; do not reopen it.
- Next Astra gate: Plan Mode only; respond to CR-02, CR-03 and CR-04 within the ordinary SSC task, confirm the work can be isolated, update Astra's own response artefact without overwriting the ChatGPT review, then stop for ChatGPT review and Owner approval.
- No application-source Act Mode, feature branch, implementation tests, commit, push, merge, preview deployment or production deployment is authorized yet. If the ordinary SSC change cannot avoid changes to the excluded area, stop and report the exact shared-code blocker.
- `docs/benchmark-02-photo-caption-optional.md` records the task, scope, telemetry limitations and closure evidence. Initial Plan Mode session ID/counters/duration were unavailable; no token savings are claimed.

## Phase 4 — Skill compatibility review and selective adoption

**Status: Candidate register documented; no skill installed.**

Review docs/skill-adoption-register.md.

Tasks:
- Verify actual Cline 3.0.76 CLI's Agent Skills discovery/loading/trigger support.
- Review Ponytail's Cline-specific adapter, not just its marketing claims.
- Review Superpowers methods individually; do not assume current native Cline harness support.
- Review selected Founder Skill business procedures; do not treat simulated consumers as actual market validation.
- Review Cline review-team only for appropriate high-risk tasks.
- Build small custom skills only when recurring tasks justify them.
- Keep all specialist procedures on-demand; do not duplicate global rules.
- Pin upstream source/revision and record licence, provenance, modified files and rollback.

Acceptance:
- One skill adopted at a time after Owner approval.
- Security/compatibility/overlap review recorded.
- Controlled non-production task validates triggering and value.
- Existing global rules, provider, launcher and safeguards remain.
- No unbounded subagents, hooks or automatic update mechanism.

## Phase 5 — Cline implementation-to-PR handoff

**Status: Pending.**

Update existing workflow rule so Cline's normal responsibility ends after a complete PR handoff.

Cline must:
- Verify local repository identity, branch, starting SHA and worktree.
- Investigate task-relevant code and applicable project instructions.
- Implement the approved design.
- Add/update tests and run all mandatory local checks.
- Preserve exit codes, failures, stderr and warnings.
- Review the complete diff and correct defects.
- Commit on a feature branch, push and create/update the PR.
- Report repository, branch, PR URL/number, base/head SHA, changed files, exact tests/counts, CI evidence, review findings, risks, deployment notes, Cline session ID and main/aggregate usage where available.

After complete handoff, stop routine PR polling, merging and deployment coordination. Resume for focused correction requests.

Acceptance: complete validated handoff, exact SHA, no direct push to main/force-push/gate bypass, correction loop works on the same PR branch.

## Phase 6 — ChatGPT independent PR review

**Status: Pending.**

Review actual PR evidence, not Cline's summary alone:
1. Verify repository, PR state, base and latest head SHA.
2. Fetch complete changed-file list and patches.
3. Inspect relevant neighbouring code and instructions.
4. Evaluate correctness, architecture, maintainability and scope.
5. Check security, privacy, auth, data integrity, idempotency, retries and concurrency as applicable.
6. Assess tests and failure-case coverage.
7. Check CI on the exact current PR head.
8. Inspect reviews/comments/unresolved threads.

Verdicts: PASS, FIX REQUIRED or NOT VERIFIED. Re-review after every new head SHA.

Acceptance: exact-SHA review, no stale-head approval, blockers fixed and all required checks/approvals present.

## Phase 7 — ChatGPT merge and release coordination

**Status: Pending.**

- Recheck latest PR head immediately before merge.
- Confirm required checks, reviews, conversation resolution, mergeability and branch policy.
- Obtain Owner authorization during rollout.
- Use expected-head-SHA guard where available.
- Do not bypass protections or use force operations.
- Verify merge commit and existing deployment workflow.
- Verify exact deployed revision, environment, rollout/traffic evidence and health checks where accessible.
- If connector access is insufficient, request specific local evidence rather than guessing.

Acceptance: known merge SHA, intended deployed revision, required production checks passed, discrepancies explicitly reported.

## Phase 8 — Usage observability

**Status: Pending.**

Investigate whether existing ~/bin/cline-usage-report can safely expose main-session and aggregate native usage separately. Do not create another monitor or install hooks.

Keep input, cache-read, output and reasoning separate. Show unknown fields as unknown. Report team counts only where structurally evidenced. Keep CSV compatibility and classifications. Test missing aggregate fields, mismatches and incomplete sessions.

Do not claim provider-billed usage or token savings without matching provider evidence.

## Phase 9 — Real-world benchmarks

**Status: In progress — Benchmark 2 task selected and Council planning underway; implementation and results pending.**

Benchmark 1, Personalized Revision Quiz, PR #439, is complete in docs/benchmark-01-personalized-revision.md.

**Benchmark 2:** The Owner-selected task is ordinary SSC Photo Doubt optional-caption support in `ashini-x/parmar-ai`, documented in PR #14 and `docs/benchmark-02-photo-caption-optional.md`. It is a genuine backlog task selected for delivery independently of benchmarking. Do not ask the Owner to select another task or invent a replacement.

Benchmark 3: genuine Major/large engineering task using independent proposals and cross-review.

Record the following evidence for Benchmark 2; mark unavailable fields as unknown:

- **Baseline:** repository, starting SHA, exact task and complexity; Cline version, model, provider, settings and session ID.
- **Usage:** main-session input, cache-read and output separately; aggregate input, cache-read and output separately. Record reasoning usage where available. Never add cache-read to input or equate Cline-native counters with FreeModel billing.
- **Work performed:** relevant files read, repeated reads where observable, duration, changed files, and teammate count and assignments only where evidenced.
- **Quality and delivery:** mandatory tests and exact results; independent review findings and corrections; PR, CI, merge and applicable deployment evidence; Owner acceptance. Record pending outcomes as pending.

Use the same evidence categories for the later large benchmark. Do not claim token savings from unmatched comparisons.

For the initial Plan Mode session, the Cline report did not expose session ID, main or aggregate input/cache-read/output counters, reasoning or reliable duration. It reported zero teammates. Some repeated/path-correction reads were noted, but their token impact is unknown. Capture subsequent sessions using existing Cline reporting/export tools only. Do not add monitors/hooks or claim savings from missing or unmatched data.

Compare the Council against a simpler workflow where practical. Do not invent token thresholds or claim superiority from one task. Quality-adjusted delivery is the metric.

## Continuous documentation and handoff rules

After every phase:
1. Update memory/current-state.md.
2. Update this roadmap and acceptance evidence.
3. Record only Owner-approved decisions in memory/decisions.md.
4. Update relevant benchmark.
5. Refresh both ChatGPT and Cline handoff prompts.
6. Submit a documentation PR and verify manifest validation on its exact head.
7. After merge, record exact main/merge SHA and successful validation run.

The latest merged main and memory/current-state.md are authoritative.
