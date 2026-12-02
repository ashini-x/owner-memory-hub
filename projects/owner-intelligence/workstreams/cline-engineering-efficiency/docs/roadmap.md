# Roadmap — Cline Engineering Efficiency and AI Founder Council

Last updated: 2026-12-02 (Asia/Kolkata)

## Outcome

Build a two-model AI Founder Council with clear role boundaries, independent technical planning, evidence-based challenge/resolution, shared GitHub records and a safe implementation-to-release process. Reduce avoidable startup discovery, repeated context, duplicate agent work and PR/release polling without sacrificing quality.

A phase is complete only after implementation, verification and recorded evidence. A document or prompt alone does not make a runtime workflow operational.

## Phase 0 — Baseline and discovery

**Status: Complete.**

Established Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, existing FreeModel-compatible provider, cproj launcher/registry, global instructions, local repository mapping and usage reporter.

Verified the initial cproj prompt starts a discovery task as soon as a project is selected. The diagnostic did not prove that all tracked source files are read.

Exit evidence: December 2, 2026 startup diagnostic recorded in memory/current-state.md.

## Phase 1 — Idle project launch

**Status: Launcher edit and static verification reported complete; end-to-end idle-start acceptance pending.**

The Owner supplied Cline's final report on 2026-12-02. Cline reports the one-hunk removal, backup/hash verification, unchanged permissions, successful bash -n, exact prompt-free final invocation and preservation of all preceding cproj logic. The task is no longer reported as running. ChatGPT has not independently rerun the Cloud Shell checks.

Scope: edit only $HOME/bin/cproj; remove only the automatically generated discovery prompt and its "$prompt" argument from the final Cline invocation. Expected launch:

~~~bash
exec cline -i --auto-approve true --thinking medium --compaction agentic
~~~

Preserve all cproj safety/sync/environment logic: registry, identity/origin and fetch checks, dirty-work protection, divergence handling, safe fetch/fast-forward, storage guard, NVM/Node, PATH, npm cache and error handling.

Reported static acceptance evidence (Cline final report; not independently rerun by ChatGPT):
1. Backup: /home/thenewtongs/cproj-backup-20261202T054244Z-ujZO7U.
2. Original/backup SHA-256: 5624fc11bacfdaa7e6686b009728d882ff771339c245e0e301ec0742f876fccd.
3. Modified launcher SHA-256: fdd18296e038999b70addacc9bf32a310412f412dd0dd9163814d8c3ebcda75e.
4. Mode/owner: 0700, thenewtongs:thenewtongs; backup also 0700.
5. One-hunk diff removed only the prompt assignment and prompt argument; preceding bytes reported unchanged.
6. bash -n, checksum/byte comparisons, path/no-symlink, executable and exact-command checks reported passing.
7. Exact invocation: exec cline -i --auto-approve true --thinking medium --compaction agentic.
8. Rollback: cp --preserve=mode,timestamps -- /home/thenewtongs/cproj-backup-20261202T054244Z-ujZO7U /home/thenewtongs/bin/cproj.
9. Cline reports cproj registry, Git, worktree, storage, environment and error-handling logic unchanged.

Remaining runtime acceptance:
- Run cproj parmar-ai once in Cloud Shell and observe normal checks/synchronization.
- Confirm Cline opens idle with existing model/configuration and waits for the Owner's instruction.
- Give a harmless explicit read-only task and confirm it executes normally.

Do not begin Phase 2 until this runtime acceptance passes.

## Phase 2 — Task-aware context and evidence-based delegation

**Status: Pending.**

Inspect existing global rules and observed Cline behavior. Make the smallest edits to existing instructions; do not create a second always-on framework.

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

**Status: Vision and artefact templates merged to main in PR #5 (merge SHA `b972811ce823c67222201b06e49c961ae392377b`); operational implementation pending.**

Read docs/founder-council-vision.md, docs/council-artifact-templates.md and docs/cline-founder-council-handoff.md.

Scope:
- Establish ChatGPT as Product and Systems Strategist.
- Establish Cline/GPT-6.2 Astra as Technical Co-Founder/CTO.
- Owner remains CEO/Product Owner and decision authority.
- Use Small/Medium/Major task tiers.
- Medium: ChatGPT product brief -> Astra local investigation/proposal -> ChatGPT challenge -> Astra evidence-based response -> Owner acceptance of material design.
- Major: both models prepare independent first proposals from same repository baseline before seeing the other's architecture; then cross-review and resolve material disagreements with evidence.
- Store proposals, reviews, responses and accepted decisions in separate GitHub artefacts under council/<repository-slug>/<task-id>/.
- Explicitly transfer exact branches, commit SHAs and file paths between environments.
- Keep first release semi-manual; no claim of automatic agent-to-agent communication.
- Preserve role-owned documents and avoid concurrent writes.

Acceptance:
1. Both roles have usable handoff prompts.
2. Medium and Major workflows are distinct and repeatable.
3. Each handoff identifies repository baseline and exact artefact commit/path.
4. Material disagreements have evidence-based responses or remain visibly unresolved.
5. Owner approval gates major architecture decisions.
6. A real Medium task completes a Council planning round without implementation beginning before approval.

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

**Status: Pending.**

Benchmark 1, Personalized Revision Quiz, PR #439, is complete in docs/benchmark-01-personalized-revision.md.

Benchmark 2: genuine Medium feature using the Council.
Benchmark 3: genuine Major/large engineering task using independent proposals and cross-review.

Record task complexity, baseline SHA, model/provider/config, session IDs, duration, main and aggregate telemetry separately, agent activity, changed files, tests, CI, review findings, corrections, PR/merge/deploy evidence and Owner acceptance.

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
