# Roadmap — AI Founder Council and Engineering Efficiency

Last updated: 2026-12-02 (Asia/Kolkata)

## Outcome

Build a disciplined AI engineering organisation around the Owner, ChatGPT and Cline/GPT-6.2 Astra. Two distinct AI environments independently reason on important decisions, challenge assumptions with evidence, preserve decisions in GitHub and deliver approved changes through existing GitHub Actions and Cloudflare.

A phase is complete only after implementation, verification and recorded evidence. A prompt/document does not make a workflow operational.

## Phase 0 — Baseline and discovery

**Status: Complete.**

Recorded Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, existing FreeModel configuration, cproj launcher/registry, current rules/references, project mapping and usage reporter. Identified cproj's automatic initial discovery prompt. Benchmark 1 is complete. See current-state.md and benchmark-01-personalized-revision.md.

## Phase 1 — Idle project launch

**Status: In progress — Owner reports the prompt has been submitted and Cline is running; report/verification not yet received.**

Change only cproj final launch behavior so selecting a project opens Cline idle and waits for the Owner's task.

Expected command:

```bash
exec cline -i --auto-approve true --thinking medium --compaction agentic
```

Preserve registry/identity/origin checks, fetch config, dirty-work/divergence handling, safe fast-forward, storage guard, NVM/Node/PATH/npm cache, current model/provider/reasoning/compaction and auto-approval. Require timestamped backup, SHA verification, complete diff, Bash syntax, executable permissions and rollback.

Acceptance:
- Existing cproj safety and sync still work.
- Cline opens interactively without automatic discovery.
- Same model/provider/Medium/agentic compaction and auto-approval remain.
- Explicit subsequent tasks still work normally.
- No application source or production resource changes.

Do not start another launcher task or change global rules/skills while this task runs. Cline's report alone is insufficient; review evidence and perform manual acceptance.

## Phase 2 — Founder Council protocol and shared handoffs

**Status: Documented in this proposal; not yet merged or live-piloted.**

Establish:
- Owner as CEO/Product Owner and final authority.
- ChatGPT as Product and Systems Co-founder.
- Cline/GPT-6.2 Astra as CTO/Principal Engineering Co-founder.
- Small/medium/major task tiers.
- Independent proposals for major changes; Astra-first local proposal plus ChatGPT challenge for medium work.
- Evidence-based challenges/response; no model voting or model-identity hierarchy.
- Shared GitHub task folders, author-owned artifacts and explicit Owner approvals.
- Product brief, proposals, challenge, response, ADR, approval, implementation handoff, PR review and closure templates.
- Updated ChatGPT continuation prompt and Cline prompt handoffs.

Acceptance:
- Documentation PR merged and manifest validation succeeds.
- A genuine medium-task pilot completes brief → Astra Plan → ChatGPT challenge → Astra response → Owner decision without code changes before approval.
- Agents do not overwrite one another's documents or assume automatic messaging.
- Owner can resume in a new ChatGPT/Cline session using the handoff prompts.

## Phase 3 — Skill compatibility and selective adoption

**Status: Research shortlist only; installation not authorised.**

Evaluate Ponytail, selected Superpowers practices, Founder Skill and Cline's optional review-team skill.

Acceptance:
- Inspect upstream source, exact version/commit, licence, scripts, network/env access and telemetry.
- Verify exact compatibility with pinned Cline 3.0.76.
- Compare with four existing global Cline rules and three specialist references.
- Decide whether to adopt principles by selective edits, project-local rules or native on-demand skills.
- Create backup/rollback and bounded activation test.
- Measure context overhead and quality; no unverified savings claims.
- Owner approves each installation/change.

Do not install or modify skills during Phase 1.

## Phase 4 — Task-aware context and delegation

**Status: Pending.**

Make minimal edits to existing global rules after inspecting their live versions and Phase 1 result:
- Always read applicable mandatory instructions.
- Identify outcome, affected components and critical dependency edges.
- Read relevant entry points, source, schemas, tests and workflows.
- Broaden investigation when evidence requires it, not whole-repo scans by default.
- Avoid duplicate reads when evidence has not changed.
- Preserve mandatory tests and diagnostic output.
- One main agent by default for small/medium tasks.
- Spawn extra agents only for genuinely independent work or a justified high-value specialist review for major tasks.
- Keep specialist references selective and additive.

Acceptance: rules remain secure/non-contradictory; controlled task shows task-scoped discovery; main/aggregate usage recorded separately where available; no unsupported savings claim.

## Phase 5 — Cline implementation-to-PR handoff

**Status: Pending.**

Update existing autonomous workflow rule so Cline investigates the approved task, implements, adds tests, runs mandatory checks with failures preserved, reviews the full diff, creates a feature branch/commit/PR and reports exact repo/branch/base/head SHA, changed paths, test/build/CI evidence, risks, warnings, deployment considerations, session ID and usage when available.

After valid handoff, Cline stops routine PR polling/merge/deployment. It resumes for focused corrections.

Acceptance: complete exact-SHA PR handoff; no direct main/force push/release bypass; correction updates same PR and is revalidated.

## Phase 6 — ChatGPT independent PR review

**Status: Pending.**

Using available GitHub capabilities:
1. Verify repo, PR state, base and latest head SHA.
2. Fetch full changed paths and patches.
3. Inspect adjacent source/contracts and approved ADR.
4. Review correctness, scope, maintainability and regression risks.
5. Review security/privacy/authz, data integrity, retries, idempotency, concurrency and quota.
6. Verify tests and exact-head CI.
7. Inspect reviews, comments and unresolved threads.
8. Return PASS, FIX REQUIRED or NOT VERIFIED with evidence.

Acceptance: real PR reviewed independently; corrections re-reviewed against new SHA; no stale-head approval.

## Phase 7 — ChatGPT merge and release coordination

**Status: Pending.**

Recheck the exact reviewed head; confirm required CI, approvals, resolved comments, mergeability and repository policy; obtain Owner authorization during rollout; use expected-head-SHA guard where available; record merge SHA; verify existing workflow targets intended revision; verify environment, traffic/rollout and application health where available. Never bypass protections or change Cloudflare configuration/secrets to simulate success.

## Phase 8 — Usage observability

**Status: Pending.**

Evaluate whether existing `~/bin/cline-usage-report` can safely display main-session and aggregate Cline-native counters separately. Preserve commands/classifications; add no hooks or second monitoring service. Keep input/cache-read/output/reasoning distinct; unknown is not zero; team counts only when evidenced; Cline-native usage is not FreeModel billed usage.

Acceptance: synthetic tests for missing/mismatched/incomplete sessions; existing tests pass; no misleading totals/billing claims.

## Phase 9 — Real-world benchmarks

**Status: Pending.**

Benchmark 1: Personalized Revision Quiz `/revise` in parmar-ai, PR #439, complete and manually accepted.

Benchmark 2: genuine medium engineering task using Founder Council process.
Benchmark 3: genuine major cross-component task using independent proposals and ADR.

Record task tier, prompt, repo/base SHA, brief/proposals/challenge/response, useful disagreements, Owner decisions, Cline session/model/provider and duration, main/aggregate usage separately, provider billing only if verified, changed files, tests/exit codes, CI, PR head, review findings, merge/deploy and manual acceptance, human interventions and quality outcome.

Compare like task types. No invented industry threshold; lower token count alone does not mean better performance.

## Continuous documentation rule

At every phase/benchmark closeout:
1. Update memory/current-state.md.
2. Update this roadmap status/evidence.
3. Record only Owner-approved decisions in memory/decisions.md.
4. Update benchmark records.
5. Refresh ChatGPT and Cline prompt handoffs.
6. Submit changes through a reviewed branch/PR and verify manifest validation.

Never mark a phase complete before evidence is recorded.
