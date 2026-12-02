# Roadmap — Cline Engineering Efficiency

Last updated: 2026-12-02 (Asia/Kolkata)

## Outcome

Use ChatGPT and Cline as complementary agents with clear boundaries. Avoid unnecessary startup discovery, duplicate source reading, avoidable team/subagent work and repeated PR/release coordination. Preserve full engineering validation and safe production delivery.

This roadmap is sequential. A phase is not complete because a prompt was written or a code change was proposed. It is complete only after implementation, verification and recorded evidence.

## Phase 0 — Baseline and discovery

**Status: Complete.**

Established Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, existing FreeModel-compatible provider, cproj launcher and registry, global instruction inventory, local repository mapping, usage reporter and the current workflow.

Verified the automatic initial prompt in cproj. It authorizes engineering when a project is selected and directs Cline to read repository instructions and discover architecture, tests, workflows and deployment conditions before implementation.

**Exit evidence:** December 2, 2026 startup diagnostic in the originating ChatGPT conversation; summarized in ../memory/current-state.md. The diagnostic did not prove that all tracked source files are read.

## Phase 1 — Idle project launch

**Status: Pending; first implementation phase.**

### Scope
Make cproj select/synchronize the repository and open Cline without a task prompt. Remove only the auto-discovery instruction and its argument from the final Cline invocation.

Expected final invocation:

~~~bash
exec cline -i --auto-approve true --thinking medium --compaction agentic
~~~

### Preserve
- Project registry and name validation.
- Canonical GitHub identity and origin checks.
- Fetch configuration verification.
- Dirty-work preservation and divergence handling.
- Safe fast-forward behavior.
- Storage guard and workspace checks.
- NVM/Node activation, PATH and npm cache behavior.
- Interactive mode, current model/provider, Medium, agentic compaction and auto-approval behavior.

### Required work
1. Inspect the full current launcher and its safety comments.
2. Create a timestamped backup outside active Cline instruction directories.
3. Record and verify the backup hash.
4. Change only the prompt creation/launch argument.
5. Inspect the complete diff.
6. Run shell syntax validation and relevant safe launcher checks.
7. Verify executable mode, exact launch command and preserved safeguards.
8. Record rollback instructions.

### Acceptance
- cproj completes the same safety checks and sync behavior as before.
- Cline opens interactively and waits; no repository discovery starts before the Owner provides a task.
- Model, reasoning, compaction, provider and credentials remain unchanged.
- A subsequent explicit task can still run autonomously.
- No source repo or production resource is modified.

Do not proceed to Phase 2 until Phase 1 passes.

## Phase 2 — Task-aware context and delegation

**Status: Pending.**

Inspect the current global rules and actual Cline behavior before changing policy. Make the smallest edits to the relevant existing rules; do not create another rule framework.

Desired behavior:
- Always read applicable mandatory instructions.
- Identify the requested outcome, affected components and critical dependency edges.
- Read the relevant entry points, source files, schemas and tests.
- Broaden investigation based on discovered dependencies, not a blanket request to inspect the entire repo.
- Avoid duplicate reads when content/evidence has not changed.
- Keep all mandatory tests complete and preserve diagnostics.
- Use one main agent by default for small and medium work.
- Spawn additional agents only for demonstrably independent parallel tasks or a justified high-value review on large work.
- Avoid duplicate architecture discovery by multiple agents.
- Keep specialist references additive and relevant.

Acceptance:
- Rule diffs do not weaken security, testing, reporting, backup or release controls.
- A controlled genuine task shows task-scoped discovery.
- Main and aggregate usage are both recorded if available.
- No savings claim without comparable evidence.

## Phase 3 — Cline implementation-to-PR handoff

**Status: Pending.**

Update the existing autonomous workflow rule so Cline's normal engineering responsibility ends after a complete PR handoff.

Cline must:
- Investigate relevant local context.
- Implement the task.
- Add/update appropriate tests.
- Run all mandatory local validation.
- Review the complete diff and correct defects.
- Commit on a feature branch, push and create the PR.
- Provide exact repository, branch, PR URL, base/head SHA, changed-file summary, test commands/results, warnings, review notes, risks and deployment considerations.
- Identify its session ID and main/aggregate usage when available.

After a valid handoff, Cline stops routine PR polling, merging and deployment coordination. It remains available for focused corrections returned by ChatGPT.

Do not stop Cline immediately after opening an incomplete or unvalidated PR.

Acceptance:
- A real PR handoff contains all required evidence.
- All local mandatory checks were completed.
- No direct push to main, force push or release-gate bypass.
- Cline can resume and update the same PR branch for a correction.

## Phase 4 — ChatGPT independent PR review

**Status: Pending.**

Use connected GitHub capabilities when available. Review the PR independently from Cline.

Review sequence:
1. Verify repository, PR state, base branch, latest head SHA and changed-file inventory.
2. Fetch and inspect the full PR patch.
3. Inspect relevant surrounding code and mandatory project instructions.
4. Evaluate correctness, architecture, maintainability, regression risk and scope control.
5. Review security, authentication/authorization, privacy, data integrity, idempotency, retries and concurrency where applicable.
6. Inspect tests and determine whether they meaningfully exercise the changes.
7. Check required GitHub Actions and status evidence for the exact PR head.
8. Inspect reviews, comments and unresolved threads.

Review verdicts:
- PASS: no blocking issue found and evidence complete.
- FIX REQUIRED: precise defects returned to Cline; no approval/merge.
- NOT VERIFIED: required evidence unavailable or stale.

If Cline pushes a correction, restart review against the new exact head SHA.

Acceptance:
- Review report cites the exact head SHA.
- No stale-head approval.
- Blocking defects are fixed and re-reviewed.
- All required CI and approval conditions are met.

## Phase 5 — ChatGPT merge and release coordination

**Status: Pending.**

Once review passes:
- Recheck the PR's latest head SHA immediately before merge.
- Confirm required checks, required approvals, conversation resolution, mergeability and branch policy.
- During initial rollout, obtain Owner authorization before merge.
- Use the GitHub merge action with an expected-head-SHA guard when available.
- Never bypass required protections or use a force operation.
- After merge, inspect the merge commit and existing deployment workflow.
- Verify exact deployed revision, environment, rollout/traffic evidence and health checks where accessible.
- Do not manually change Cloudflare configuration or secrets merely to complete verification.
- If connector capability is insufficient, use the existing trusted deployment workflow and ask the Owner for the exact required local evidence.

Acceptance:
- Merged SHA is known.
- Deployment is tied to the intended revision.
- Required production smoke checks pass.
- Any deployment discrepancy is reported as unresolved, not assumed successful.

## Phase 6 — Usage observability

**Status: Pending.**

Investigate whether the existing `~/bin/cline-usage-report` can safely expose main-session and aggregate native usage separately. Do not create a second monitoring utility or install hooks.

Show separately when available:
- Main-session input, cache-read, output and reasoning.
- Aggregate input, cache-read, output and reasoning.
- Duration, metric-bearing messages and classification.
- Subagent/team counts only when structurally evidenced.
- Missing/unknown counters explicitly.

Preserve the existing reporter's classifications and safeguards. Keep CSV export and current commands compatible unless a separately tested change is justified.

Acceptance:
- Main and aggregate values are not confused.
- Synthetic tests cover missing aggregate fields, mismatches and incomplete sessions.
- Existing tests pass.
- No claim of provider billed usage or token savings without matching provider evidence.

## Phase 7 — Real-world benchmarks

**Status: Pending.**

Benchmark 1: personalized revision quiz, PR #439, is complete and recorded in benchmark-01-personalized-revision.md.

Benchmark 2: one genuine medium engineering task in an existing application repository.
Benchmark 3: one genuine large engineering task involving meaningful cross-component work.

For each benchmark record:
- Task statement, category, repository and starting commit.
- Exact Cline session ID and duration.
- Main and aggregate usage separately.
- Input, cache-read, output and reasoning separately.
- Team/subagent activity when available.
- Changed files and task complexity.
- Full test/TypeScript/build/CI evidence.
- Independent review findings and correction rounds.
- PR head, merge SHA, deployment evidence and manual acceptance.
- Any limitations, unknowns and failures.

Do not invent an industry-standard token threshold. Compare like task categories and evaluate quality-adjusted delivery.

## Continuous documentation rule

At the end of every phase or benchmark:
1. Update memory/current-state.md.
2. Update the relevant roadmap status and evidence.
3. Record any newly accepted Owner decision in memory/decisions.md.
4. Add or update the benchmark record.
5. Refresh the ChatGPT continuation prompt so it resumes from the latest exact checkpoint.
6. Commit the documentation update through the repository's reviewed process.
