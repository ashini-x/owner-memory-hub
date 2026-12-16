# B.R.V.I.N. — V2 Acceptance Test Matrix

**Version:** 2.0  
**Date:** 2026-12-16 (Asia/Kolkata)  
**Status:** Requirements only. A test is not passed until its exact execution result, environment, commit and evidence are recorded.

The prior M0–M11 matrix is preserved in docs/ACCEPTANCE_TEST_MATRIX_LEGACY_M0_M11_2026-12-16.md. Use V2 IDs for new product work.

## V2-00 — Programme and documentation
- AT-V2-00-01: new canonical roadmap is present at docs/PROGRAMME_ROADMAP.md and explicitly supersedes the previous roadmap.
- AT-V2-00-02: prior roadmap and acceptance matrix are preserved as historical archives.
- AT-V2-00-03: product vision, capability acquisition design, current-state, progress, decisions and handoff agree.
- AT-V2-00-04: GitHub manifest validation passes on the exact PR head.
- AT-V2-00-05: ChatGPT handoff names the exact next task and requires per-step updates.

## V2-01 — Reality revalidation
- AT-V2-01-01: current VM identity, OS, resources, storage and service/process inventory are captured from live output.
- AT-V2-01-02: actual application source repository, remote, branch, HEAD and working-tree state are verified.
- AT-V2-01-03: old/new workspaces, active Codex processes and tmux sessions are preserved and reconciled.
- AT-V2-01-04: database and SQLite WAL/SHM integrity are checked with supported safe methods.
- AT-V2-01-05: current test baseline passes and is tied to exact code SHA.
- AT-V2-01-06: current user/sudo/SSH access and migration state are verified; no legacy access is removed without a tested replacement and rollback.
- AT-V2-01-07: current model catalogue, account allowance, multipliers and billing/cost gate are checked without unsafe live spend.
- AT-V2-01-08: all unresolved discrepancies and unknowns are recorded; no historical statement is represented as a live fact.

## V2-02 — Executive orchestration
- AT-V2-02-01: one objective contract captures outcome, constraints, budget, project and acceptance criteria.
- AT-V2-02-02: plan decomposes into a dependency-aware task graph with measurable postconditions.
- AT-V2-02-03: task-state transitions are explicit, persisted and auditable.
- AT-V2-02-04: ambiguous intent is handled without inventing assumptions that materially change outcome.
- AT-V2-02-05: cancellation and STOP propagate to child work and prevent new dispatch.
- AT-V2-02-06: completed tasks are not duplicated after restart or retry.

## V2-03 — Intelligence and provider independence
- AT-V2-03-01: complexity tiers 1/2/3 are independent of capability requirements.
- AT-V2-03-02: exact model ID, current access, health, capability, context and cost eligibility are checked before dispatch.
- AT-V2-03-03: candidate selection is benchmark-driven and records its rationale.
- AT-V2-03-04: model-specific overload uses bounded sequential failover; account-wide quota/auth/spend failures stop dispatch.
- AT-V2-03-05: partial/ambiguous requests are reconciled before replay.
- AT-V2-03-06: provider change does not lose task, project or conversation state.
- AT-V2-03-07: telemetry records tier, capability requirements, chosen model, fallback, latency and cost estimate without leaking secrets.

## V2-04 — Execution and integration plane
- AT-V2-04-01: typed file/process/service/network/Git tools execute real operations and verify postconditions.
- AT-V2-04-02: valid API and MCP manifests are discovered, schema-validated and registered.
- AT-V2-04-03: credential rotation reloads only the affected integration; revocation disables it.
- AT-V2-04-04: invalid manifests and missing credentials produce technical state, not fabricated success.
- AT-V2-04-05: every mutation has precondition, postcondition, operation ID and rollback/reconciliation behavior.
- AT-V2-04-06: untrusted tool output cannot grant permissions or request secret disclosure.
- AT-V2-04-07: GitHub and Cloudflare reuse their verified existing VM-side integration paths.

## V2-05 — Memory and continuity
- AT-V2-05-01: tasks and conversations survive process restart.
- AT-V2-05-02: project memory loads from one pinned commit and explicit allowlist.
- AT-V2-05-03: checkpoints preserve source revision, artifacts and next action.
- AT-V2-05-04: completed work is not replayed; uncertain side effects are quarantined.
- AT-V2-05-05: memory provenance, freshness and access boundary are visible.
- AT-V2-05-06: database integrity, backup and restore acceptance pass.

## V2-06 — Persistent service and Owner channel
- AT-V2-06-01: safe task continues through SSH disconnect and laptop shutdown.
- AT-V2-06-02: JARVIS service returns after controlled VM reboot.
- AT-V2-06-03: authenticated Owner request/status/artifact channel works without terminal relay.
- AT-V2-06-04: independent STOP works when the main task/model/UI is unresponsive.
- AT-V2-06-05: resource caps, health checks and log rotation work.

## V2-07 — Capability acquisition
- AT-V2-07-01: a plan identifies an unfamiliar missing capability.
- AT-V2-07-02: official sources and capability version are recorded.
- AT-V2-07-03: typed manifest includes scope, schema, credential references, timeout, retry and idempotency.
- AT-V2-07-04: static, dependency, schema, offline, error-path and isolation tests pass.
- AT-V2-07-05: a bounded live canary passes without unauthorized cost or mutation.
- AT-V2-07-06: capability is versioned, registered and has rollback.
- AT-V2-07-07: acquired capability is reused in an independent project.
- AT-V2-07-08: malformed, malicious or over-privileged candidates are rejected.

## V2-08 — Specialist orchestration
- AT-V2-08-01: specialist work has typed handoff contracts and artifact provenance.
- AT-V2-08-02: delegation respects dependency graph and measured concurrency limits.
- AT-V2-08-03: a specialist failure does not corrupt the parent task.
- AT-V2-08-04: independent QA checks builder output.
- AT-V2-08-05: orchestrator selects single-agent execution when parallelism is not beneficial.

## V2-09 — Project Factory
- AT-V2-09-01: an unseen project brief is decomposed into specs, architecture, tasks and tests.
- AT-V2-09-02: repository and workspace state are inspected before mutation.
- AT-V2-09-03: complete application/system build is reproducible from recorded source revision.
- AT-V2-09-04: integration, unit, security and acceptance tests support the delivery claim.
- AT-V2-09-05: artifact bundle includes source revision, runbook, limitations and verification evidence.

## V2-10 — Owner workspace
- AT-V2-10-01: Owner can submit and inspect work from authenticated mobile and desktop sessions.
- AT-V2-10-02: UI is backed by the same task state as the runtime/CLI.
- AT-V2-10-03: live progress, budget, blockers, artifacts and provenance are visible.
- AT-V2-10-04: Owner can pause/stop; UI outage does not kill persistent work.
- AT-V2-10-05: unauthorized sessions cannot access projects or invoke tools.

## V2-11 — Research and multimodal
- AT-V2-11-01: research outputs cite retrievable source URLs and timestamps.
- AT-V2-11-02: file ingestion validates type, size, content and provenance.
- AT-V2-11-03: only exact verified vision-capable models receive image input.
- AT-V2-11-04: external documents and web content cannot override policy.
- AT-V2-11-05: optional voice is attached to authenticated Owner task/session state.

## V2-12 — Compounding knowledge and evaluation
- AT-V2-12-01: later project reuses previously verified capabilities with provenance.
- AT-V2-12-02: retrieval detects stale/superseded knowledge.
- AT-V2-12-03: benchmark suite runs before model/tool/skill promotion.
- AT-V2-12-04: improvement claims are based on comparable measured results.
- AT-V2-12-05: unverified model output is not promoted as reusable fact.

## V2-13 — Security, resilience, cost and observability
- AT-V2-13-01: prompt-injection, malicious package and tool-scope tests pass.
- AT-V2-13-02: secret scanners and redaction tests pass on prompts, logs and artifacts.
- AT-V2-13-03: STOP, rollback, restart, backup and restore are exercised.
- AT-V2-13-04: measured resource use stays within the actual VM safety envelope.
- AT-V2-13-05: spend and usage reconcile to current authoritative sources.
- AT-V2-13-06: no unauthorized paid resource, top-up, subscription or external side effect occurs.

## V2-14 — General-purpose release acceptance
- AT-V2-14-01: five unseen Owner briefs are attempted across at least three distinct domains.
- AT-V2-14-02: at least four briefs meet their stated acceptance criteria for release-candidate acceptance.
- AT-V2-14-03: one brief requires acquisition and reuse of a previously missing capability.
- AT-V2-14-04: one multi-stage technical system is built, tested and reproducibly delivered.
- AT-V2-14-05: one controlled interruption/restart is recovered without lost state or duplicate side effect.
- AT-V2-14-06: request, progress, STOP, delivery and artifact retrieval work without Owner terminal operation.
- AT-V2-14-07: every success has independent evidence and truthful limitations.
- AT-V2-14-08: resource/cost/security gates pass and Owner accepts the release.

## Result recording contract

Every executed test record includes ID, date/time (Asia/Kolkata), environment, exact command/procedure, source revision, redacted fixture, expected result, actual result, pass/fail, log/artifact path, rollback outcome and source of evidence. Requirements are not results.


## V2-00 execution record — 2026-12-16

**Status: PASS — documentation/governance phase only.**

- PR #39: https://github.com/ashini-x/owner-memory-hub/pull/39
- Exact PR head: \`1a8095786e70c8aa3f30b0490bee4bc2ceac8aca\`
- Exact-head workflow run 49797142684: Validate owner-memory manifests — success.
- Merge commit: \`c32109611093b93bd5d4ec65e4b9064798c88408\`.
- Post-merge workflow run 49797234104: Validate owner-memory manifests — success.
- Post-merge reads confirmed the V2 roadmap, product vision, capability acquisition design, V2 acceptance matrix, handoff, current-state and progress are present on main.
- No application source, VM, database, production service, billing setting or model inference was changed.
- Next: V2-01, tracked by issue #40. This is a separate implementation revalidation phase, not a claim that the product is implemented.


## V2-01 execution record — read-only audit batch 1 (2026-12-16)

Source: Owner-supplied report \`/var/tmp/brvin-v2-01-readonly-20261216T124014Z.txt\`; redacted summary in docs/V2_01_READONLY_AUDIT_BATCH_1_2026-12-16.md.

- AT-V2-01-01: **PARTIAL** — live Ubuntu/Google VM, CPU/RAM/swap/disk, user, process, tmux and running-service metadata captured.
- AT-V2-01-02: **PARTIAL** — \`/home/brvin/jarvis\` branch/HEAD/dirty state captured; its only origin is a local bundle path, not a verified app GitHub remote. Access to the legacy workspace is unresolved.
- AT-V2-01-03: **PARTIAL** — active Codex processes exist under both brvin and thenewtongs; one brvin tmux session is present. Preserve all until task/checkpoint purposes are reconciled.
- AT-V2-01-04: **NOT RUN** — only SQLite/WAL/SHM and archive metadata inventoried; no integrity test or backup reconciliation.
- AT-V2-01-05: **NOT RUN** — no application tests executed.
- AT-V2-01-06: **PARTIAL** — brvin NOPASSWD sudo verified; legacy sudo groups and SSH AllowUsers remain.
- AT-V2-01-07: **NOT RUN** — no provider catalogue, account quota, multiplier, billing or no-auto-recharge check.
- AT-V2-01-08: **PARTIAL** — major discrepancies and next inspections documented.

This batch made no source, account, service, process, database, credential or backup changes. V2-01 remains in progress.
