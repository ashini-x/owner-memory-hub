# Operating Model — ChatGPT and Cline

## 1. Responsibility boundaries

### Owner
- Defines the desired user/business outcome.
- Selects the target repository and authorizes implementation.
- Retains final authority over material trade-offs and release authorization during the initial rollout.
- Performs application-specific manual acceptance when necessary.

### ChatGPT
- Acts as architect, planning partner, independent PR reviewer and release coordinator.
- Uses connected GitHub/Cloudflare context where the requested operation is available and authorized.
- Verifies the repository, branch, current commit and relevant platform state before making recommendations.
- Produces a focused implementation brief for Cline.
- Reviews the complete PR independently.
- Checks exact PR-head CI evidence and review state.
- Sends specific fixes back to Cline.
- Coordinates merge only when all gates pass and Owner authorization is present.
- Verifies deployment and production evidence.
- Maintains the owner-memory-hub workstream records.

### Cline
- Operates against the selected local workspace.
- Verifies local repository identity, branch and worktree state.
- Reads required instructions and task-relevant files.
- Implements and validates the change locally.
- Performs a self-review of the complete diff.
- Commits and pushes a feature branch.
- Creates a PR and submits a complete handoff.
- Stops routine merge/deployment coordination after handoff.
- Resumes only for focused correction requests or an explicitly authorized engineering follow-up.

### GitHub and Cloudflare
- GitHub is the source of truth for commits, PRs, checks, reviews and merge state.
- Existing GitHub workflows remain authoritative for CI and deployment.
- Cloudflare is the production platform; do not replace or weaken existing deployment procedures.

## 2. Standard task flow

### A. ChatGPT prepares the task
1. Confirm the target repository and current main/default-branch SHA through GitHub.
2. Inspect only relevant README/AGENTS/project docs, files, issue/PR context and workflows.
3. Identify the affected subsystem and expected behavior.
4. Write concise, testable acceptance criteria.
5. State scope exclusions and non-negotiable safeguards.
6. Give the Owner a ready-to-paste Cline instruction.

Do not ask Cline to rediscover repository-wide architecture when ChatGPT already has useful external context. However, do not pretend connector context replaces local checkout verification.

### B. Owner opens Cline
1. Run `cproj <project-name>`.
2. Confirm cproj completes its existing safety and synchronization checks.
3. Cline should open idle after Phase 1.
4. Owner pastes the focused implementation brief.

### C. Cline implements
1. Inspect the actual local branch, worktree and repository identity.
2. Read applicable mandatory instructions.
3. Investigate the task-relevant source and dependencies.
4. Implement the smallest maintainable change.
5. Add/update tests for expected behavior, edge cases and regressions.
6. Run all mandatory validation in full.
7. Preserve real exit codes, stderr, failures and warnings.
8. Review the complete diff, including security and unintended changes.
9. Correct defects before publishing.
10. Commit on a feature branch, push and create/update the PR.
11. Produce the handoff report and stop.

### D. Cline PR handoff contract

Required report:
- Task title and outcome.
- Source repository.
- Feature branch.
- Starting base SHA.
- Exact PR head SHA.
- PR number and URL.
- Changed paths and purpose.
- Tests and commands executed, exact pass/fail/skip counts and exit codes.
- TypeScript/build/bundle results.
- CI/workflow evidence already available.
- Independent/self-review findings and corrections.
- Database, API, security, quota, provider, binding or schema changes (explicitly say none when applicable).
- Warnings, known limitations and unresolved issues.
- Deployment/rollback considerations.
- Cline session ID, model/provider and main/aggregate usage when available.

A PR without complete mandatory validation or an exact head SHA is not a complete handoff.

### E. ChatGPT independently reviews
- Start from the PR URL and verify repository, base, head and current state.
- Fetch the full changed-file list and complete patches.
- Examine relevant neighboring code and contracts.
- Check tests against changed behavior and failure cases.
- Review security, data integrity, retries, idempotency and concurrency where applicable.
- Inspect GitHub reviews, unresolved threads and required checks.
- Confirm workflow runs refer to the currently reviewed head SHA.
- Report PASS, FIX REQUIRED or NOT VERIFIED with evidence.

ChatGPT must not simply repeat Cline's summary or trust its assertions. It should independently inspect the change and evidence.

### F. Correction loop
1. ChatGPT identifies specific defects or missing evidence.
2. ChatGPT gives Cline a focused, bounded correction instruction.
3. Cline modifies the same PR branch and reruns affected mandatory checks.
4. Cline pushes and reports the new head SHA.
5. ChatGPT repeats review against the new SHA.
6. Repeat until all blocking findings are resolved.

Do not merge a stale SHA or treat an unresolved review comment as resolved without evidence.

### G. Merge and production
1. Verify the PR is open and mergeable.
2. Confirm the reviewed head SHA is still current.
3. Confirm required CI, approvals and review conversations meet repository policy.
4. Obtain Owner authorization during initial rollout.
5. Merge with an expected-head-SHA guard where available.
6. Record the resulting merge commit SHA.
7. Inspect the existing deployment workflow and confirm it deploys the intended revision.
8. Verify environment, status, rollout/traffic and health checks as exposed by the platform.
9. Report exact evidence and unresolved limitations.

Never bypass protections, force-push, push directly to main, or change production resources outside the approved release workflow.

## 3. Tool and context boundaries

- ChatGPT connectors and Cline local tools are separate. No automatic context transfer is assumed.
- ChatGPT may inspect GitHub and Cloudflare through connected actions. Use the exact available actions; do not claim support for an action that is unavailable.
- Cline must verify the live local repository and relevant environment before modifying files.
- Cline should not spend routine context polling PR checks after handoff when ChatGPT can inspect them.
- ChatGPT should not attempt to replace local build/test execution unless an equivalent trusted CI result exists for the exact reviewed SHA.
- Never paste credentials, API keys, raw secrets or unnecessarily sensitive logs into reports or continuation prompts.

## 4. Agent/team policy

Default to one main Cline agent for small and medium tasks.

Use additional agents only when:
- Work can be separated into genuinely independent bounded tasks; or
- A large task benefits from parallel implementation or a separately scoped technical investigation.

Avoid:
- Multiple agents independently discovering the same repository.
- Redundant review agents whose work duplicates ChatGPT's independent PR review.
- Unbounded subagent spawning.
- Counting team usage as main-session usage or vice versa.

Record actual agent counts and aggregate usage when structurally available.

## 5. Quality and efficiency rules

- Project selection is not a task; Cline should wait after cproj launches it.
- Task-specific context is preferred over repository-wide reading.
- Applicable security and engineering instructions remain mandatory.
- Summarize successful tool output, but do not suppress stderr, failures, warnings or exit status.
- Do not skip tests to save context.
- Do not repeat unchanged successful checks without a reason.
- Do not optimize for raw token count at the cost of maintainability or correctness.
- Do not introduce hard token or spend limits as a shortcut.
- A lower-token task that ships a defect is not more efficient.

## 6. Phase closeout and memory maintenance

At the end of each phase:
- Update the workstream's current-state memory.
- Update roadmap statuses and acceptance evidence.
- Record only Owner-approved decisions.
- Record benchmark telemetry and quality outcomes.
- Refresh the continuation prompt.
- Submit documentation changes through a branch/PR and verify manifest validation.

A new ChatGPT session must read this workstream's current-state, decisions, roadmap and continuation prompt before proposing a next action. It must not restart completed phases or ask for facts already recorded.
