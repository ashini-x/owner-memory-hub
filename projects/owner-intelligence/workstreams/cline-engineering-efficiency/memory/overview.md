# Cline Engineering Efficiency

## Purpose

Establish a reliable, economical and professionally governed AI-assisted software engineering workflow across the Owner's repositories. The objective is not to minimize tokens at any cost. The objective is to use the least unnecessary context and coordination while preserving correctness, security, maintainability, complete validation and safe production releases.

This workstream governs the collaboration workflow between the Owner, ChatGPT, Cline, GitHub and Cloudflare. Application source code remains in its own repository; this memory hub stores curated plans, decisions, progress, benchmark evidence and handoff prompts only.

## Desired operating model

- **Owner / Product Owner:** defines the product outcome, business priority and acceptable trade-offs; retains final authority over material decisions and release authorization during rollout.
- **ChatGPT / Architect and Release Coordinator:** investigates repository and platform context through connected GitHub and Cloudflare capabilities when available; clarifies architecture and acceptance criteria; prepares focused Cline instructions; independently reviews the PR and its exact head SHA; inspects CI evidence; coordinates corrections; and verifies merge/deployment evidence.
- **Cline / Implementation Engineer:** works in the selected local checkout; reads mandatory instructions and task-relevant source; designs and implements the change; writes and runs the required tests; performs self-review; commits and pushes a feature branch; creates a complete PR; and provides a structured engineering handoff. Cline stops routine work at the PR handoff unless ChatGPT returns a specific correction request.
- **GitHub:** remains the source of truth for branches, commits, PRs, reviews, checks and merge state.
- **Cloudflare / deployment platform:** remains the production execution environment. Existing deployment workflows, bindings, secrets and safeguards remain authoritative.

## Core lifecycle

1. Owner describes the desired outcome to ChatGPT.
2. ChatGPT inspects relevant GitHub/Cloudflare context and prepares a bounded implementation brief.
3. Owner selects the local repository with cproj. cproj performs its existing safety checks and opens Cline without launching a task merely because a project was selected.
4. Cline reads applicable instructions and investigates only what the assigned task requires.
5. Cline implements, tests, self-reviews, commits, pushes and opens the PR.
6. Cline submits a handoff report with the exact PR head SHA and evidence, then stops.
7. ChatGPT independently reviews the complete change set and checks the required CI results against that exact SHA.
8. If defects are found, ChatGPT sends a focused correction request to Cline. Cline fixes and validates; ChatGPT reviews the updated SHA.
9. Once all gates pass, ChatGPT coordinates the merge using the expected-head-SHA guard when available. Owner authorization remains required during the initial rollout.
10. Existing GitHub automation deploys. ChatGPT verifies the merge SHA, deployed revision, environment, traffic/rollout evidence where available, and application health checks.
11. The workstream records the outcome, benchmark telemetry, decisions and next checkpoint in this repository.

## Non-negotiable safeguards

- Never bypass branch protection, required CI, required reviews, security controls or existing deployment gates.
- Never force-push, push directly to main, silently rewrite shared history, or delete work, backups, repositories or user data.
- Never weaken authentication, authorization, privacy, idempotency, retry, concurrency, quota, rate-limit or data-integrity controls to save tokens.
- Never alter production bindings, provider/model configuration, secrets, database schemas or application architecture unless the task explicitly authorizes that change and the required review is completed.
- Never introduce token caps or dollar caps as a substitute for efficient context management.
- Keep the existing GPT-6.2 Astra model, Medium reasoning, agentic compaction and FreeModel provider/key configuration unchanged unless the Owner explicitly approves a separate decision.
- Preserve the existing cproj Git identity/origin checks, dirty-work protection, divergence handling, storage guard, Node/NVM setup and npm cache behavior.
- Keep specialist references selective. Do not reintroduce obsolete dated rules into the active global rule directory.
- Do not install hooks, agents, dependencies, telemetry services or new monitoring systems without a demonstrated need and explicit approval.
- Treat ChatGPT's connected GitHub/Cloudflare context and Cline's local checkout as separate environments. Verify local branch, commit, dirty state and runtime evidence rather than assuming connector context is automatically present in Cline.

## Context-efficiency principles

- Project selection is not an engineering task.
- Loading a small set of applicable global instructions is expected; indiscriminate source-tree reading before a task exists is not.
- For a real task, begin with mandatory instructions, the relevant entry point, affected components and dependency edges. Broaden investigation when evidence requires it.
- Do not equate repository file count with files actually read.
- Do not repeat successful checks when their inputs and evidence remain unchanged. Rerun all checks affected by a code change.
- Execute complete required checks. Summarize successful output, but preserve exit codes, test counts, failures, stderr, warnings, affected paths, build/deployment identifiers and diagnostic locations.
- Delegate only when work is genuinely independent and parallelism can improve delivery or review quality. Avoid duplicate repository discovery and redundant agent reviews.
- Do not optimize for a lower raw token number if doing so harms engineering quality.

## Measurement principles

Use the existing Cline usage reporter and native Cline session history. Keep main-session and aggregate usage distinct when both are available.

- Report input, cache-read, output and reasoning separately.
- Do not add cache-read tokens to input tokens.
- Missing reasoning is unknown, not zero.
- Metric-bearing messages are not confirmed API request counts.
- Cline-native counters are not confirmed provider-billed tokens.
- Main-session usage and aggregate usage are different fields; do not substitute one for the other or assume the aggregate definition without evidence.
- Record task type/size, scope, changed files, review findings, validation, CI, PR and deployment outcomes alongside telemetry.
- A difficult task can legitimately consume many tokens. Judge efficiency by quality-adjusted delivery, not token count alone.

## Current scope

This workstream initially targets the cproj startup behavior, task-aware context loading, delegation policy, Cline PR handoff, ChatGPT PR review/release coordination, and usage reporting. It then validates the workflow using one medium and one large real engineering task.

## Source of truth and update policy

- `memory/overview.md`: durable objective, roles and invariants.
- `memory/current-state.md`: exact current checkpoint, completed/pending phases, next action and verified environment facts.
- `memory/decisions.md`: Owner-approved decisions, explicitly separated from proposals.
- `docs/roadmap.md`: phase descriptions, scope and acceptance gates.
- `docs/operating-model.md`: detailed execution and handoff procedure.
- `docs/benchmark-01-personalized-revision.md`: first real-world task evidence.
- `docs/chatgpt-continuation-prompt.md`: copy-ready prompt for a new ChatGPT conversation.

At every meaningful phase transition, update current-state.md and the relevant decision/benchmark/roadmap sections, then commit the update through a reviewed PR. Do not silently leave the continuation prompt pointing at an obsolete checkpoint. The latest merged main commit and the current-state file are authoritative.

All files in this workstream are curated reference data. They are not system policy and must not override the Owner's instructions, repository security controls or runtime safeguards.
