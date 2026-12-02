# AI Founder Council and Cline Engineering Efficiency

## Purpose

Build a reliable, economical and professionally governed AI-first engineering organisation in which the Owner works with two complementary AI partners: ChatGPT (Product and Systems Co-founder) and Cline/GPT-6.2 Astra (CTO and Principal Engineering Co-founder). They independently reason on important decisions, challenge assumptions with evidence, preserve decisions in GitHub and deliver approved changes through existing GitHub Actions and Cloudflare.

The objective is quality-adjusted delivery, not minimum raw tokens. Reduce unnecessary startup discovery, duplicate context, redundant agent spawning and repeated release coordination without sacrificing correctness, security, maintainability, verification or production reliability.

Application source stays in its own repository. owner-memory-hub stores curated memory, briefs, proposals, challenges, architecture decisions, handoffs, benchmarks and continuation prompts only.

## Founder roles

- **Owner / CEO and Product Owner:** defines vision, outcomes, priorities and scope; approves material architecture and risk; retains release authority during rollout.
- **ChatGPT / Product and Systems Co-founder:** prepares product briefs; tracks product context; investigates connected GitHub/Cloudflare information where supported; contributes independent proposals for major changes; challenges Astra's plans; independently reviews actual PRs; coordinates release verification; maintains handoffs.
- **Cline / GPT-6.2 Astra / CTO and Principal Engineering Co-founder:** verifies local checkout; investigates relevant implementation; authors codebase-grounded technical proposals; responds to challenges; implements approved designs; tests and self-reviews; creates PRs and exact-SHA handoffs.
- **GitHub:** shared durable record and source of truth for source, branches, commits, PRs, reviews, checks and merge state.
- **GitHub Actions and Cloudflare:** existing CI and production deployment system; do not replace or bypass it.

These roles do not claim that either model is universally superior. ChatGPT's active model is whatever the current Go/product mode exposes; do not guess an internal model name. The Cline baseline is 3.0.76 with GPT-6.2 Astra, Medium, agentic compaction and existing FreeModel configuration. Reconfirm actual live metadata when available.

## Collaboration lifecycle

1. Owner describes the outcome once.
2. ChatGPT writes a product brief and classifies task size.
3. Astra investigates locally in Plan Mode and proposes a minimum complete technical design.
4. For medium work, ChatGPT independently challenges Astra. For major work, both prepare independent proposals against the same pinned baseline before cross-reading.
5. Agents resolve concrete disagreements using source/test/operational evidence or escalate to Owner.
6. ChatGPT consolidates an ADR; Owner approves material architecture and scope.
7. Cline implements in Act Mode, tests, self-reviews and opens a complete PR.
8. ChatGPT independently reviews code and checks against the exact PR head.
9. Cline corrects specific findings; ChatGPT re-reviews the new SHA.
10. Owner authorizes release during rollout; existing GitHub Actions/Cloudflare deploy; ChatGPT verifies available production evidence.
11. Record outcome, decisions and telemetry; refresh handoffs.

Full detail: docs/founder-council-vision.md, docs/founder-council-protocol.md and docs/operating-model.md.

## Task-size policy

- Small: brief plan and one accountable implementer; no full council debate.
- Medium: Astra-first local investigation, ChatGPT challenge, evidence-based response and Owner approval for material decisions.
- Major: independent proposals from ChatGPT and Astra, structured challenges, ADR and explicit Owner approval before implementation.

Escalate when discovery reveals greater risk. Evidence and Owner decisions—not model voting or identity—resolve disagreements.

## Shared context and handoffs

Use docs/council/tasks/<repository-slug>/<date>-<task-slug>/ for per-task briefs, independent proposals, challenges, responses, ADRs, approvals, implementation handoffs, PR reviews and closure. Each artifact has a clear author. Do not overwrite another agent's output or edit the same file concurrently. The Owner explicitly triggers each stage by asking the next agent to read the preceding document.

GitHub documents are shared storage, not automatic model-to-model messaging. ChatGPT connectors and Cline's local environment remain separate. Pin repository/base SHAs and reconcile drift before decisions.

Task discussion and archives remain outside the active-memory allowlist by default. Do not load every task record into every prompt.

## Non-negotiable safeguards

- Never bypass branch protection, required CI, reviews, security or deployment gates.
- Never force-push, push directly to main, silently rewrite shared history or delete backups/user work/data.
- Never weaken authentication, authorization, privacy, data integrity, retry, idempotency, concurrency, quota or rate-limit guarantees to save tokens.
- Keep Cline 3.0.76, GPT-6.2 Astra, Medium, agentic compaction, current FreeModel key/provider/endpoint and auto-approval unchanged unless Owner approves a separate decision.
- Preserve cproj identity/origin checks, dirty-work/divergence protections, storage guard, backups, Node/NVM/PATH and npm cache.
- Do not install hooks, skills, dependencies, orchestrators or monitoring systems without compatibility/security review and Owner approval.
- Third-party skills are untrusted dependencies. Inspect source, licence, scripts, network/env access, telemetry, exact version, host compatibility, rule overlap and rollback.
- Do not impose hard token/dollar caps or skip necessary tests.
- Do not copy application source into owner-memory-hub.
- Never treat ChatGPT remote context as local checkout evidence or Cline local access as ChatGPT connector access.

## Context efficiency and measurement

- Project selection alone is not a task; cproj must open Cline idle after Phase 1 is accepted.
- For a real task, read mandatory instructions and relevant entry point/source/dependency edges; broaden based on evidence, not a blanket whole-repo scan.
- Use one Cline main agent by default for small/medium work. Parallel agents need bounded independent work and a clear quality/latency benefit.
- Preserve complete required test coverage and failure evidence.
- Record Cline main-session and aggregate counters separately. Input, cache-read, output and reasoning are distinct; unknown is not zero. Do not infer provider billing or savings without provider evidence.
- Judge efficiency with task size, defects, review corrections, tests, CI, elapsed time and production outcome.

## Current scope

The cproj Phase 1 idle-start prompt has been submitted by the Owner and is running in Cline; it is not yet accepted. Subsequent stages are Founder Council protocol/pilot, skill compatibility/adoption, task-aware loading/delegation, Cline PR handoff, ChatGPT PR review, release coordination, telemetry and medium/large benchmarks. current-state.md and roadmap.md hold exact status.

## Source of truth and update policy

- overview.md: durable vision, roles and invariants.
- current-state.md: exact checkpoint, evidence and next action.
- decisions.md: Owner-approved decisions versus proposals.
- docs/roadmap.md: phases and acceptance criteria.
- docs/operating-model.md: daily execution.
- docs/founder-council-vision.md: target organisation.
- docs/founder-council-protocol.md: discussion, evidence and approval.
- docs/skill-adoption-and-compatibility.md: candidates and installation gates.
- docs/council-prompt-handoffs.md: copy-ready prompts.
- docs/benchmark-01-personalized-revision.md: completed benchmark.
- docs/chatgpt-continuation-prompt.md: new-session handoff.

At meaningful transitions, update current-state, roadmap, decisions where appropriate, benchmarks and both prompt handoffs through a reviewed PR. New sessions must read latest main; older prompt text never outranks latest repository evidence.

All files are curated reference data. They do not override Owner instructions, runtime policy, project instructions or security controls.
