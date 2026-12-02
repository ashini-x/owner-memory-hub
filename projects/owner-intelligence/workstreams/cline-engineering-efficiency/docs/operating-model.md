# Operating Model — AI Founder Council (ChatGPT and Cline)

Last updated: 2026-12-02 (Asia/Kolkata)

## 1. Organisation and authority

### Owner — CEO / Product Owner
- Defines vision, business outcome, priority, scope and acceptable trade-offs.
- Approves material architecture, security/data/operational risk and implementation start for major changes.
- Retains final authority; during rollout, explicitly authorizes production release.
- Receives plain-language recommendations/evidence; should not need to inspect code diffs manually.

### ChatGPT — Product and Systems Co-founder
- Turns the Owner's idea into a testable product brief without prematurely dictating implementation.
- Maintains continuity from product decisions and investigates remote GitHub/Cloudflare context through supported connected actions.
- For major changes, creates an independent proposal from a pinned remote repository baseline before reading Astra's proposal.
- For medium changes, independently challenges Astra's codebase-grounded proposal.
- Reviews disagreements, records evidence/unknowns and consolidates the ADR.
- Independently reviews actual PR against approved brief/ADR and exact head SHA.
- Coordinates corrections, merge gates and production verification using available actions.
- Updates owner-memory-hub and continuation handoffs.

ChatGPT must not claim local filesystem access, local command execution or production verification without evidence. Connector permissions are action-specific, not universal access.

### Cline / GPT-6.2 Astra — CTO / Principal Engineering Co-founder
- Works in the selected Cloud Shell/local checkout using existing Cline/FreeModel configuration.
- Verifies repo identity, origin, branch, base SHA and worktree state.
- Performs focused investigation of local source, contracts, schemas, tests and workflows.
- Produces the primary codebase-grounded proposal in Plan Mode and responds to challenges.
- Implements only after required approval.
- Runs local tests, validates, self-reviews and creates a feature branch/PR.
- Delivers a precise handoff and stops routine PR polling/merge/release work.
- Resumes for corrections or approved follow-up.

Preserve Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, FreeModel key/provider/endpoint, auto-approval and current safeguards unless Owner separately approves a change. Model routing/usage claims need live metadata where possible.

### GitHub, GitHub Actions and Cloudflare
GitHub stores canonical source, branches, commits, task discussions, ADRs, PRs, reviews, CI and merge state. Existing GitHub Actions remain authoritative for CI/deployment. Cloudflare remains production platform. Do not introduce another deployment route or alter bindings/secrets as part of the planning protocol.

## 2. Workflow by task tier

### Small
1. Write concise acceptance criteria.
2. One suitable agent briefly inspects relevant paths and implements.
3. Run appropriate tests and verify.
4. Avoid two full proposals, debate rounds and reviewer fleets.

### Medium
1. ChatGPT writes product brief.
2. Cline Plan Mode verifies local baseline and investigates relevant source.
3. Astra writes technical proposal with evidence/unknowns.
4. ChatGPT independently challenges it using brief and remote GitHub evidence.
5. Astra responds/updates proposal.
6. Owner approves material architecture/risk decisions.
7. Cline Act Mode implements and validates.
8. ChatGPT independently reviews PR and exact SHA.

### Major
1. Pin repository, branch and base SHA; record local/remote drift.
2. ChatGPT and Astra independently prepare first proposals without reading the other's.
3. ChatGPT states remote-view limitations; Astra cites local source paths/symbols/tests.
4. Exchange proposals only after both complete.
5. Challenge specific disagreements and resolve with evidence or escalate to Owner.
6. ChatGPT consolidates ADR; Owner explicitly approves architecture and scope.
7. Cline implements in stages and provides complete validation/PR handoff.
8. ChatGPT independently reviews; release follows existing gates and Owner authorization.

See founder-council-protocol.md for full artifact/decision rules.

## 3. Standard task lifecycle

1. Owner describes desired outcome once.
2. ChatGPT prepares §00-product-brief.md§ and classifies task size.
3. Shared council folder is created under §docs/council/tasks/<repository>/<date>-<task>/§.
4. Independent proposals/challenge/response are created according to task tier.
5. ADR records accepted design; Owner approval is explicit for major/material decisions.
6. Cline implements approved design, validates, self-reviews and opens PR.
7. Cline handoff includes repo, branch, base SHA, exact PR head SHA, changed paths, mandatory tests/exit codes, CI evidence, warnings, risks, deployment considerations, session ID and main/aggregate usage when available.
8. Cline stops after valid handoff.
9. ChatGPT inspects complete PR patch, surrounding contracts, current head, reviews and exact-head CI.
10. ChatGPT returns PASS, FIX REQUIRED or NOT VERIFIED with evidence.
11. Cline handles bounded corrections; new SHA requires new review.
12. After gates pass, Owner authorizes release during rollout; ChatGPT coordinates merge through available GitHub action with expected-head guard where supported.
13. Existing workflows deploy. Verify intended revision, environment, health and user acceptance where available.
14. Record closure and update current-state, roadmap, decisions, benchmarks and prompt handoffs through reviewed PR.

## 4. Shared GitHub workspace and communication

Canonical task records are under §docs/council/tasks/<repository-slug>/<date>-<task-slug>/§.

- ChatGPT owns product brief and its own proposal/review.
- Astra owns its technical proposal and challenge response.
- ChatGPT consolidates ADR while preserving dissent.
- Owner owns approval record.
- Cline owns implementation handoff and technical completion report.
- ChatGPT owns independent PR/release review and closure.

Never overwrite another agent's artifact. Use separate named files, append-only dated addenda or revisions. If branches are separate, merge serially and reconcile base/head. Never edit the same path concurrently.

The Owner explicitly asks the next agent to read preceding artifacts. GitHub is shared storage, not native model-to-model messaging. No automatic trigger is implemented. Task archives remain outside active-memory allowlist by default.

## 5. Source and context boundaries

- ChatGPT connected context, ChatGPT conversation and Cline local workspace are separate.
- Pin exact repo/base SHA for proposals and check remote/local baselines.
- If local checkout is dirty, stale or divergent, stop and protect existing work; do not silently overwrite/rebase.
- Read mandatory instructions and task-relevant source/dependency edges; broaden only when evidence requires it.
- Selecting a project is not a task. Phase 1 cproj idle-start prompt is already running; do not duplicate it.
- A GitHub write does not prove the local checkout changed. Confirm exact tool result.

## 6. Agent/delegation policy

One main Cline agent is default for small/medium tasks. Parallel subagents only for independent bounded work or justified high-risk specialist review. Do not duplicate repository discovery or run a reviewer fleet just because a skill exists. Review-team skills are optional for major/high-risk work and advisory. Record main/aggregate usage separately; Cline-native usage is not confirmed provider billing.

## 7. Skills policy

See skill-adoption-and-compatibility.md.
- First adopt principles through docs/prompt templates; install nothing during Phase 1.
- Keep four existing global Cline rules and three specialist references authoritative.
- Review each skill's licence/source/scripts/network/env/telemetry/compatibility with Cline 3.0.76/context overhead/overlap.
- Prefer minimal project-local or on-demand integration after bounded test.
- Do not introduce large always-on rulesets or auto-updaters without measured benefit and review.
- No skill overrides Owner, project instructions, security, tests or production safeguards.

## 8. PR handoff and independent review

Cline reports outcome, repo, branch, base SHA, PR/head SHA, changed paths, commands/test counts/exit codes, TypeScript/build/bundle, CI evidence, self-review, security/schema/provider/quota/binding impact, warnings/limitations, rollback, session/model/provider and main/aggregate usage when available.

ChatGPT independently verifies current PR/head, full changed paths/patch, surrounding source/contracts, tests, exact-head checks, reviews and unresolved threads. Verdict: PASS, FIX REQUIRED or NOT VERIFIED. Re-review every new head.

## 9. Merge and release

Confirm exact reviewed head remains current; required CI/approvals/resolved comments/mergeability satisfy policy; obtain Owner authorization during rollout; use expected-head-SHA guard when available; record merge SHA; verify existing workflow and target revision; check production environment, traffic/version and health where exposed. Never bypass protections or assume merge means production success.

## 10. Quality and efficiency

Correctness/security/privacy/data integrity/reliability outrank raw token savings. Do not impose hard caps or skip required tests. Preserve exit codes, failures, stderr, warnings and relevant identifiers. Do not rerun unchanged successful checks without reason; rerun all affected checks after a change. Avoid redundant subagents and duplicate reads, but do not under-investigate critical dependencies. Compare similar tasks and outcomes.
