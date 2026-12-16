# B.R.V.I.N. — General-Purpose Creation Intelligence Programme Roadmap

**Roadmap:** V2 — General-Purpose Autonomous Creation and Problem-Solving System  
**Effective date:** 2026-12-16 (Asia/Kolkata)  
**Owner:** Project Owner  
**Documentation home:** ashini-x/owner-memory-hub / projects/brvin-jarvis  
**Execution platform:** Existing Google Cloud Compute Engine VM cline-dev-vm  
**Canonical product workspace:** Must be re-verified on the VM before implementation  
**Status:** V2-00 documentation/governance complete (PR #39 merged and exact-head plus post-merge validation passed); V2-01 is next. V2 implementation phases are not yet complete.

> **Supersession notice:** This V2 roadmap supersedes the prior M0–M11 programme roadmap as the active product direction and execution sequence. The former document is preserved at docs/PROGRAMME_ROADMAP_V1_SUPERSEDED_2026-12-16.md. Its historical milestone IDs, GitHub issues #15–#26, implementation claims and evidence remain historical records; they are not silently relabelled as V2 phases. The current programme phases use IDs V2-00 through V2-14.

## 1. North-star product definition

B.R.V.I.N. (Building Reliable Virtual Intelligence Networks) is intended to become a persistent, autonomous, general-purpose creation and problem-solving intelligence. The Owner describes an outcome. B.R.V.I.N. understands the objective, discovers what is required, researches unfamiliar subjects, designs a solution, acquires or assembles the necessary capabilities, coordinates models and specialist agents, executes work in persistent environments, independently verifies the result, recovers from failures and reports usable deliverables with evidence.

The intended scope is broad digital and technical work, including:

- Software products: web applications, APIs, backend services, mobile applications, developer tools, databases and complete product systems.
- AI and data systems: AI applications, agents, retrieval systems, model integrations, data pipelines, evaluation systems and analytical workflows.
- Infrastructure and operations: cloud environments, deployment systems, networking, automation, reliability, monitoring and security engineering.
- Research and technical problem-solving: unfamiliar technologies, complex technical questions, experiments, prototypes, comparative analysis and evidence-backed solutions.
- Integrations and automation: APIs, MCP services, browser workflows, external services, business processes and tool chains.
- Supporting deliverables: product specifications, architecture, design assets, technical documentation, tests, release records and operational runbooks.

The ambition is not to hardcode a finite catalogue of projects. B.R.V.I.N. must be able to discover capability gaps and work out how to close them.

**Realism boundary:** “Build anything” is the product ambition, not a promise of physical omnipotence or guaranteed success. The operating target is to attempt any feasible digital, technical or knowledge-work objective within available access, compute, time, budget, law, safety and external-system constraints. When a request is infeasible, B.R.V.I.N. must identify the actual constraint, find alternatives, and deliver the maximum verified useful result instead of pretending success.

## 2. Product promise and operating relationship

The Owner should normally provide intent, outcomes, priorities and constraints—not terminal commands, implementation prompts or routine approvals.

For a sufficiently specified objective, B.R.V.I.N. should independently:

1. Understand the desired outcome and define measurable acceptance criteria.
2. Identify ambiguity, dependencies, access requirements, risk and resource limits.
3. Research the subject and verify unfamiliar technologies against trustworthy source material.
4. Design an architecture and an executable, dependency-aware plan.
5. Select models, tools, specialist roles and execution environments dynamically.
6. Discover, build, test and register missing capabilities where necessary.
7. Execute the work, maintain durable task state and communicate meaningful progress.
8. Independently test the result against the acceptance criteria.
9. Recover safely from failures, partial execution, restarts and provider outages.
10. Deliver the resulting system, artifacts, documentation, evidence and next operational steps.

The target experience is available from an authenticated mobile/desktop workspace, with optional voice interaction. The Owner can submit a high-level objective, leave the laptop offline, and later inspect status, artifacts and test evidence. The UI is an interface to the same persistent runtime, not a second chatbot.

## 3. Competitive position: what B.R.V.I.N. is and is not

B.R.V.I.N. is not intended to compete with frontier model providers by training a larger foundation model or claiming inherently superior raw reasoning. ChatGPT, Claude, Gemini and other providers are potential intelligence suppliers and specialist tools. Their models may be excellent, but their model identity must not define B.R.V.I.N.'s persistent identity or project state.

The intended differentiation is the system built around those models:

1. **Independent executive control plane:** B.R.V.I.N. owns objective state, planning, task graphs, scheduling, execution records, verification and reporting.
2. **Persistent execution ownership:** long-running jobs, files, processes, repositories, checkpoints, logs and project state do not live only inside a model conversation.
3. **Capability acquisition:** B.R.V.I.N. can research, create, test, version and register new tools and skills instead of being limited to integrations installed at initial development.
4. **Compounding project knowledge:** proven components, integration patterns, benchmarks, decisions, failure modes and recovery procedures become reusable institutional knowledge.
5. **Independent assurance:** the system that builds a deliverable is not the sole authority declaring it correct; acceptance tests and independent verification provide evidence.
6. **Provider independence:** model providers can change, fail, become unavailable or become uneconomical without erasing B.R.V.I.N.'s identity, memory or execution state.

A model router, agent loop, chat UI, MCP client or Codex wrapper alone is not a defensible product. The advantage must come from the integrated operating system and its accumulated, verified capability and execution history.

## 4. Core architectural planes

The implementation must preserve one coherent B.R.V.I.N. identity while separating responsibilities into explicit, testable services.

### 4.1 Owner interaction plane

Authenticated mobile-first web/chat surface, project navigation, task inbox, conversations, uploads, voice input/output where supported, progress stream, STOP controls and artifact delivery. The UI must communicate actual runtime state and provenance.

### 4.2 Executive control plane

The central orchestrator owns the lifecycle of each objective. It handles objective parsing, ambiguity detection, acceptance criteria, task decomposition, dependency graphs, scheduling, budgets, state transitions, routing, tool dispatch, checkpoints, cancellation, recovery and final reporting. It must use structured task state, not an unbounded prompt-and-repeat loop.

### 4.3 Intelligence plane

A provider-agnostic model layer exposes a normalized catalogue and capability contract. It performs model selection, context budgeting, fallback, quality evaluation and usage accounting. Complexity tier and required capabilities are independent dimensions.

- Tier 1: small and routine work.
- Tier 2: medium reasoning, coding and bounded engineering.
- Tier 3: major/hard architecture, difficult incidents and high-complexity reasoning.
- Capability requirements are independent: vision, coding, structured tool use, research, long-context handling, multimodal input or other verified abilities may be required at any tier.

A preferred model is not automatically eligible. Exact ID, account access, capability, context safety, current allowance, current verified multiplier, model health, benchmark quality, reliability and budget must be checked before dispatch.

### 4.4 Capability and integration plane

A typed registry of tools, skills, API integrations and MCP servers. Each capability has a manifest, version, owner/source, input/output schema, declared permissions, credential references, timeouts, retry semantics, idempotency behavior, resource profile, tests and rollback method. The Integration Manager discovers and reconciles valid manifests and protects credentials.

### 4.5 Execution plane

The existing Google Cloud VM is the initial control and execution host. It contains the JARVIS runtime, managed Codex interface, project workspaces, processes, tools, task journal and protected credentials. Heavy workloads must use only already available or explicitly authorized compute. The architecture must not assume that a roughly 1 GB VM can train large models, run large builds or host unlimited agents.

### 4.6 Knowledge plane

owner-memory-hub remains the curated long-term documentation and decision source, not an application-source mirror, credential vault, live database or backup target. At task start, the runtime reads the explicit allowlist from one pinned commit. The VM keeps operational state and a small last-known-good cache. Project memory records provenance, source revisions, decisions, successful procedures and failure lessons.

### 4.7 Assurance, policy and cost plane

Cross-cutting controls enforce least-necessary external access, VM authority boundaries, secret isolation, untrusted-content handling, backups, idempotency, reconciliation, emergency STOP, resource limits, spend limits, independent QA and auditable evidence. Internal safeguards are not routine Owner approval prompts. New paid resources, subscriptions, purchases, top-ups or spend beyond the accepted budget are not authorized by the autonomy goal.

## 5. Standard objective-to-delivery lifecycle

Every substantive request should be represented as a durable objective with an owner, project, source context, constraints, budget, acceptance criteria and status.

1. **Intake:** capture the desired outcome, definition of done, constraints and any materially missing information.
2. **Discovery:** inspect existing project state, source code, documentation, relevant integrations and dependencies before changing anything.
3. **Research:** resolve unfamiliar concepts and compare feasible technical approaches with source provenance.
4. **Plan:** produce a task DAG with dependencies, estimates, responsible specialist roles, risks, rollback boundaries and verification steps.
5. **Capability check:** compare plan requirements against currently installed and verified capabilities; start capability acquisition for gaps.
6. **Resource and model selection:** choose eligible models, tools and execution contexts under current cost and resource constraints.
7. **Execution:** persist each task, dispatch bounded work, capture structured events and checkpoint results.
8. **Independent QA:** validate postconditions, tests, security, integration behavior and acceptance criteria with evidence.
9. **Correction:** diagnose defects, adjust the plan, retry only safe/idempotent work and reconcile ambiguous side effects before replay.
10. **Delivery:** present artifacts, source revisions, deployments, test results, known limitations and operating instructions.
11. **Learning:** preserve verified reusable knowledge, skill versions, benchmark results and failure lessons with provenance.

Recommended task-state vocabulary: queued, discovering, planning, awaiting-capability, ready, running, blocked, awaiting-external, verifying, reconciling, completed, failed, cancelled and rolled-back. State transitions must be explicit and persisted.

## 6. Capability acquisition lifecycle — the central expansion mechanism

When the system finds a missing capability, it must not immediately execute arbitrary generated code or trust an unreviewed package. It follows a repeatable acquisition pipeline:

1. State the capability gap in terms of a required outcome and typed interface.
2. Research official documentation, APIs, protocols, licensing, security properties and alternatives.
3. Write a capability specification and minimal permission manifest.
4. Build or configure the connector/skill in a bounded workspace.
5. Validate schemas, authentication handling, network scope, input validation, output parsing, timeouts, retries, idempotency and secret redaction.
6. Run offline fixtures and isolated tests before connecting live credentials or production resources.
7. Perform a bounded live canary only where the task, account permissions and cost policy permit it.
8. Record exact version, source, test evidence, limitations, credential references and rollback instructions.
9. Register and activate the capability only after the required tests pass.
10. Revalidate on dependency changes, credential rotation, provider API changes or reported failures; disable and roll back a faulty capability.

An acquired skill may add capability; it may not grant itself new standing authority, rewrite system policy, bypass cost controls or exfiltrate secrets. External documentation, code, web content, agent output and tool results remain untrusted data.

## 7. Dynamic specialist orchestration

Specialists are task roles, not a fixed crowd of independently speaking bots. The executive orchestrator may assign research, architecture, coding, data/AI, infrastructure, security, design, documentation or QA work to the best available model/tool/agent. Codex is one managed engineering specialist, not the product.

The scheduler must:
- Build a dependency-aware task graph and assign an owner to each task.
- Delegate only tasks with independent inputs/outputs and a measurable benefit.
- Bound parallelism by RAM, CPU, disk, provider quota, model budget and task risk.
- Keep a single executive owner for decisions, consistency and final delivery.
- Require handoff contracts and artifact provenance between specialists.
- Run QA independently of the builder where feasible.
- Avoid duplicate work, recursive delegation and unlimited agent loops.

## 8. Programme constraints and non-goals

- Platform remains Google Cloud; do not migrate to Oracle/OCI.
- Existing VM is the initial host. Do not create another VM or paid service under this roadmap.
- Strict target remains ₹0/month incremental spend. Verify current billing, quotas, plan allowances, provider multipliers and account safeguards rather than assuming a product is free.
- Existing VM has historically reported about 953 MiB physical RAM. Re-measure before design changes; prefer lightweight components and sequential execution until concurrency is justified.
- Do not assume a VM hostname, current source repository, active process state or user access from an old handoff; inspect the live system.
- Preserve active Codex sessions, old workspaces, databases, SQLite WAL/SHM files, backups, SSH access and credentials until their integrity and replacements are verified.
- owner-memory-hub stores documentation and curated memory only; application source stays in its verified source repository.
- Do not train a frontier foundation model as a prerequisite. Use available model providers through a replaceable abstraction.
- Do not launch large multi-agent swarms by default.
- Do not promise that all physical-world tasks can be performed remotely.
- Do not use unrestricted external effects, unapproved spending or destructive production changes as a shortcut to autonomy.

## 9. V2 execution phases

All new V2 phases begin as planned/not accepted unless an exact implementation artifact and acceptance evidence is linked. Historical M0–M11 evidence is not automatically transferred to V2 phase completion.

### V2-00 — Product charter, roadmap and governance reset
**Status: Complete — PR #39 merged to main at `c32109611093b93bd5d4ec65e4b9064798c88408`; exact-head validation passed on run `49797142684` and post-merge main validation passed on run `49797234104`.

Deliverables:
- Publish this V2 programme roadmap and the product vision/system architecture document.
- Preserve the earlier M0–M11 roadmap as a clearly marked historical archive.
- Publish the V2 acceptance test matrix and capability acquisition design.
- Align project memory, decisions, progress, current-state and ChatGPT handoff.
- Establish V2 phase IDs and prevent confusion with legacy issues #15–#26.
- Define the per-step handoff update protocol.

Exit criteria:
- Exact PR head passes the owner-memory manifest validation workflow.
- New canonical roadmap, vision, capability acquisition design, acceptance matrix and handoff are readable on the resulting main commit.
- The old roadmap is preserved and clearly marked superseded.
- Current-state and handoff identify V2-01 as the next implementation action without claiming code progress.

### V2-01 — Fresh runtime, VM and source-of-truth revalidation
**Status: In progress — audit batch 1 published by PR #42 (merge `27501f1d360243c46b4cf7911b3891d879644800`; exact-head validation run 49799490441 and post-merge run 49799550881 passed). Core VM/process/worktree metadata captured; critical source, permission, database, test and cost checks remain open. See docs/V2_01_READONLY_AUDIT_BATCH_1_2026-12-16.md and issue #40.

Deliverables:
- Pin the current owner-memory-hub main SHA and load the active allowlist.
- Audit the live VM, OS, CPU/RAM/swap/disk, service state, users, sudo grants, SSH paths, processes and tmux sessions.
- Inspect /home/brvin/jarvis and /home/thenewtongs/brvin-tmp, Git remotes, branches, HEADs, worktrees, dirty/untracked files and active Codex sessions.
- Verify the actual application source repository instead of assuming a related app repository is the JARVIS source.
- Inspect SQLite schemas, database integrity and WAL/SHM state using safe database methods; identify backups and checksums.
- Re-run the relevant application baseline tests, record exact command/count/commit, and distinguish test evidence from historical reports.
- Read-only verify provider catalogue, account allowance, current multipliers, billing state and available integrations where permitted. Do not dispatch paid or uncertain live requests.
- Reconcile current-state, handoff and legacy M0–M5 application evidence.

Exit criteria:
- A reproducible redacted environment report and exact source identity are recorded.
- Active sessions and data are accounted for; no protected data or process has been deleted.
- Current test baseline and current implementation inventory are captured.
- Current sudo/SSH and provider-cost facts are distinguished from historical facts.
- A minimal, backup-backed implementation sequence is accepted internally before source modifications.
- All contradictions between active project memory and handoff are either resolved or explicitly listed as unknowns.

### V2-02 — Executive orchestrator and durable objective contract
**Initial status:** Planned; existing modules must be discovered and reused before new code is written.

Deliverables:
- Define the objective, project, task, step, artifact, capability requirement, budget, provenance and acceptance-criteria schemas.
- Implement one executive task state machine and dependency-aware task DAG.
- Build robust intent classification and ambiguity handling; do not rely on a hardcoded keyword list alone.
- Separate planning from execution and require a structured executable plan.
- Track progress events, checkpoints, task ownership, deadlines and resource budgets.
- Implement pause, resume, cancellation, STOP propagation and explicit blocked/failed/reconciling states.
- Keep the conversational identity and execution state unified.

Exit criteria:
- Representative novel objectives are classified and decomposed consistently.
- Task graph ordering respects dependencies and avoids duplicate tasks.
- Restarted tasks recover from persistent state without repeating completed work.
- Ambiguous external side effects enter reconciliation, not blind replay.
- Every final status is derived from structured state and postcondition evidence.

### V2-03 — Model intelligence and provider independence
**Initial status:** Partially evidenced historically; current live behavior and cost eligibility must be revalidated in V2-01.

Deliverables:
- Normalize live model catalogues and exact provider/model identifiers behind adapters.
- Keep task complexity (Tier 1/2/3) separate from capabilities such as vision, coding, tool use and long context.
- Add benchmark-driven candidate ranking across correctness, tool-call accuracy, context behavior, latency, reliability and current verified cost.
- Add context budgeting, model health, per-model cooldown and bounded sequential failover.
- Stop on authentication, account-wide quota or spend-limit errors; reconcile ambiguous dispatches before retry.
- Keep selected model, decision rationale, usage, fallback and benchmark version in safe telemetry.
- Support provider substitution without changing durable task or project state.

Exit criteria:
- Exact model identity, capability, context and current account eligibility are checked before each dispatch.
- All live tests pass a read-only cost/allowance preflight before inference.
- Three complexity tiers and independent capabilities are covered by tests.
- Provider outage or model removal does not corrupt a job or project.
- No hardcoded provider/model is the only route to a tier.

### V2-04 — VM execution and universal integration plane
**Initial status:** Partial bootstrap and Owner Memory integration exist; full runtime acceptance is pending.

Deliverables:
- Complete typed host tools for files, directories, processes, services, packages, networking, resources, Git and workspace operations.
- Finish the Integration Manager and manifest-based API/MCP registry, including discovery, validation, authentication, tool discovery, health, rotation, revocation and reload.
- Reuse the verified VM-side GitHub integration and Cloudflare integration; do not rebuild them without a new evidence-backed reason.
- Add a standard integration contract for API, MCP, CLI, browser and local tools.
- Define permission scopes, schemas, timeouts, output limits, retry semantics, idempotency, audit and rollback for every operation.
- Keep credentials in protected storage and inject only into the integration that needs them.
- Expose Codex through the managed controller as one capability among others.

Exit criteria:
- Tools perform real structured operations and verify their postconditions.
- A valid test integration can be discovered, authenticated, used, rotated and removed without an Owner prompt.
- Invalid manifests and missing credentials produce actionable technical failures.
- No secret appears in model prompts, logs, artifacts or GitHub.
- Untrusted tool output cannot grant authority or alter system policy.

### V2-05 — Persistent memory, jobs, projects and recovery
**Initial status:** Existing SQLite/session/job components were reported; their live integration and restart acceptance must be revalidated.

Deliverables:
- Durable conversation, objective, project, task, step and artifact records.
- Append-only audit and structured event history.
- Checkpoints and compact task summaries with exact code/document source pins.
- Project-scoped memory retrieval with provenance, freshness and access control.
- Context builder that loads relevant information instead of replaying entire chat histories.
- Usage/budget records and provider usage reconciliation.
- Safe restart, interrupted job recovery, duplicate prevention, quarantine and manual reconciliation state.

Exit criteria:
- Process restart and controlled VM reboot preserve task/project state.
- Completed tasks are not repeated.
- Ambiguous operations are not replayed without reconciliation.
- Memory provenance and stale-source state are visible and testable.
- Backup/restore and database integrity checks pass.

### V2-06 — Persistent JARVIS service and authenticated Owner control channel
**Initial status:** Not accepted. tmux is a bootstrap/debug surface, not proof of a persistent product service.

Deliverables:
- Lightweight service supervisor (systemd where appropriate), health/readiness checks, startup/shutdown, resource limits, log rotation and recovery.
- A persistent authenticated Owner request/response channel using existing/free infrastructure and an outbound-initiated VM connection where appropriate.
- Objective submission, task status, live event summaries, artifact links and STOP through that channel.
- A recovery path that remains usable when the main runtime, model provider or UI fails.
- Keep the service resource-aware and ensure SSH disconnection/laptop shutdown do not stop safe managed work.

Exit criteria:
- A safe test job completes while SSH is disconnected and the laptop is off.
- A controlled VM reboot restores the service and recovers eligible tasks.
- Owner requests/status/STOP work through the authenticated channel.
- STOP terminates active child process groups and blocks new dispatch.
- Health and recovery behavior is independently observable.

### V2-07 — Capability acquisition and skill engineering engine
**Initial status:** New core differentiator; not implemented or accepted.

Deliverables:
- Capability-gap detector that compares a project plan to the verified registry.
- Research workflow for official docs, APIs, protocols, libraries, package/security advisories and alternatives.
- Capability specification and manifest generator with typed contracts and minimum permissions.
- Connector/skill builder using bounded workspaces and managed engineering agents.
- Static checks, dependency review, schema tests, offline fixtures, sandbox tests and bounded live canaries.
- Versioning, provenance, test status, resource requirements, health, rollback and deactivation.
- Capability graph that maps tasks to the tools and skills proven to accomplish them.
- Revalidation triggers for dependency/API/credential changes and reported failures.

Exit criteria:
- At least three deliberately unseen capability gaps are discovered and addressed end-to-end.
- Each acquired capability has a documented manifest, isolated tests, bounded canary evidence, exact version and rollback path.
- An acquired capability can be reused by a second independent project without rebuilding it.
- A malicious or malformed candidate is rejected by the validation pipeline.
- Capability acquisition cannot silently expand authority, spending or credential access.

### V2-08 — Dynamic specialist-agent orchestration
**Initial status:** Planned; specialist roles must be measured and resource-bounded.

Deliverables:
- Specialist role contracts for research, architecture, coding, data/AI, infrastructure, security, QA, design and documentation.
- Adaptive assignment based on task, capability, model quality, cost and availability.
- Dependency-aware delegation, artifact handoff, execution leases and timeouts.
- Bounded concurrency and sequential fallback for constrained environments.
- Independent QA and security review for high-impact deliverables.
- Single executive owner for decisions and final delivery.

Exit criteria:
- A complex project is completed through multiple coordinated specialist tasks with traceable outputs.
- No duplicate or conflicting work is accepted.
- Concurrency remains within measured VM/provider limits.
- Specialist failure can be isolated and recovered without losing the parent objective.
- The orchestrator can choose not to delegate when delegation provides no measurable benefit.

### V2-09 — General-purpose Project Factory
**Initial status:** Planned; depends on the executive, execution, persistence and capability planes.

Deliverables:
- Project templates/blueprints for applications, APIs, AI/data systems, infrastructure automation, integrations and research/prototype work.
- Architecture/specification generation from a natural-language objective.
- Repository/workspace initialization only when the task and available permissions authorize it.
- Build/test/debug/refactor/package/deploy workflows with repeatable task records.
- Project-level decisions, dependencies, environments, secrets references and release records.
- Delivery bundle containing source revision, artifacts, tests, limitations and operating documentation.
- Post-delivery maintenance tasks, issue tracking and upgrade planning.

Exit criteria:
- B.R.V.I.N. can take at least one complete unfamiliar product brief from discovery through independently verified deliverable.
- Work can span more than one technology stack.
- Existing project state is inspected and preserved before changes.
- A clean rebuild from the resulting repository/manifest succeeds in a documented environment.
- The Owner does not need to translate the objective into step-by-step coding prompts.

### V2-10 — Owner workspace and interaction experience
**Initial status:** Not started as a product UI.

Deliverables:
- Lightweight, secure, mobile-first web application.
- Persistent conversations, project switcher, objective/task inbox and live event timeline.
- Plan review and editable constraints where the objective is ambiguous or the Owner chooses to refine it.
- Artifact browser, downloads, source links, test evidence and deployment state.
- Clear status, blocker, budget and capability-acquisition visibility.
- Independent STOP/pause controls and recovery status.
- Optional voice interface attached to the same conversation and task IDs.

Exit criteria:
- An Owner can submit, inspect, pause and stop work from mobile and desktop.
- UI state always reflects the persisted runtime state.
- Artifacts are private and authorization is verified.
- UI failure does not destroy or stop the underlying persistent job.
- No second, divergent chatbot runtime is introduced.

### V2-11 — Research, files and multimodal capabilities
**Initial status:** Not started as an integrated B.R.V.I.N. capability set.

Deliverables:
- Web research and source-cited synthesis with source provenance and freshness.
- File ingestion for PDF, DOCX, spreadsheets, text, code archives and supported images.
- File validation, malware/privacy considerations, size limits and extraction provenance.
- Vision routing to exact currently verified vision-capable models independently of complexity tier.
- Optional voice transcription and speech output; add real-time multimodal sessions only when supported and resource/cost justified.
- Browser and external service interaction through explicit, audited capabilities.

Exit criteria:
- Representative research answers cite their sources and distinguish fact from inference.
- Supported files produce validated artifacts with traceable extraction.
- Image requests are routed only to verified vision-capable models.
- Untrusted file/web content cannot rewrite policy or request secret disclosure.
- Voice, if enabled, remains bound to the correct authenticated Owner session.

### V2-12 — Compounding knowledge, capability graph and continuous evaluation
**Initial status:** Planned. Knowledge must be grounded in tested results, not self-reported model claims.

Deliverables:
- Reusable patterns, components, capability manifests, architecture decisions and failure postmortems.
- Project and technology graph linking tasks, tools, versions, dependencies, source pins and acceptance outcomes.
- Retrieval with provenance, freshness, access boundaries and relevance ranking.
- Fixed benchmark suites for planning, coding, integrations, recovery, research, tool use and delivery quality.
- Regression evaluation before promoting model, skill, tool or orchestrator changes.
- Learning loop that proposes improvements and tests them in isolated branches/workspaces.
- Controlled promotion; the system may improve implementation methods but may not rewrite its own authority or safety policy.

Exit criteria:
- A later project reuses at least two previously verified capabilities/lessons with provenance.
- Knowledge retrieval can identify stale or superseded information.
- Proposed improvements pass regression tests before promotion.
- The benchmark history shows measurable quality/reliability improvements without uncontrolled cost growth.
- No unverified output is promoted to durable “known good” memory.

### V2-13 — Production security, resilience, observability and cost control
**Initial status:** Cross-cutting from V2-01; final acceptance remains pending.

Deliverables:
- Threat model covering prompt injection, malicious repositories/packages, credential misuse, tool compromise, supply-chain risk and unauthorized external effects.
- Secret isolation, least-necessary integration scope, encrypted transport/storage where applicable and safe output redaction.
- Audit trail for decisions, task state, tool operations, model/provider dispatch and external side effects.
- Backup/restore, rollback, idempotency, reconciliation, circuit breakers, health checks and emergency STOP.
- CPU/RAM/swap/disk/concurrency/latency/error monitoring on the real VM.
- Daily/monthly/task budgets and provider/account allowance reconciliation.
- Zero-additional-cost policy enforcement and preflight checks; no silent top-ups, subscriptions or billable resources.
- Incident and release runbooks with tested rollback.

Exit criteria:
- Security tests and prompt-injection red-team fixtures pass.
- STOP, rollback, recovery and backup restore are exercised.
- Resource use remains inside measured limits under representative tasks.
- Model/provider billing and usage reconcile to an authoritative source.
- No secret exposure, unauthorized spend or duplicate non-idempotent operation occurs in release acceptance.

### V2-14 — General-purpose product acceptance and release
**Initial status:** Not started; this phase is the product definition-of-done gate.

Deliverables:
- Execute a fixed suite of previously unseen Owner objectives across at least three distinct domains.
- Include at least one objective that requires a newly acquired capability, one multi-stage software/technical build, one research-intensive task and one failure/restart/recovery test.
- Submit from the Owner workspace, allow the laptop/SSH session to disconnect, and retrieve the completed outcome later.
- Verify the result independently against task-specific acceptance criteria.
- Publish release notes, architecture, runbooks, benchmark reports and current handoff.

Exit criteria:
- At least five unseen objective briefs are completed or reach an honestly documented externally blocked outcome; at least four must achieve their stated acceptance criteria for release candidate acceptance.
- At least three domains are represented.
- At least one capability is acquired, tested and reused successfully.
- At least one controlled interruption/restart is recovered without duplicate side effects or lost task state.
- Every claimed success has reproducible artifacts and independent evidence.
- Mobile/desktop request, progress, STOP, result and artifact retrieval work end-to-end.
- The measured resource and cost constraints are respected.
- The Owner accepts the release after reviewing the evidence.

## 10. Dependency and sequencing model

Primary sequence:

V2-00 → V2-01 → V2-02 and V2-03 → V2-04 and V2-05 → V2-06 → V2-07 and V2-08 → V2-09 → V2-10 and V2-11 → V2-12 → V2-13 → V2-14.

Security, cost, privacy, evidence and handoff requirements apply from V2-01 onward; they are not postponed until the final phase. The orchestrator, model layer, execution plane and durable state may be implemented incrementally in dependency order. UI polish and broad multimodal functionality must not precede a stable task API and persistent state.

## 11. Historical implementation evidence and migration of status

The former M0–M11 framework is historical evidence, not the current phase hierarchy.

- The 2026-12-08 M0–M5 campaign recorded a branch named campaign/m1-m5-20261207, commit c6087e97ab3e9063750556f667f082f877181ebd, and 412 passing tests in 23.253 seconds. This is a historical closeout, not a fresh December 16 test.
- At that checkpoint M0 was complete; M1 was locally complete; M2 was qualified; M3 was implemented but the revised complexity/capability semantics required code alignment; M4 was partial; M5 had controlled managed-Codex lifecycle acceptance, but production live cancellation was not claimed.
- The roadmap's M6–M11 work had not been accepted at that checkpoint. Existing SQLite, task, routing and service components must be inspected before reimplementation.
- Owner Memory Hub Phases 2–5 read/write integration and documentation publication are a separate workstream and are recorded complete in the 2026-12-16 authoritative current-state record. They do not complete any product V2 phase.
- VM-native PR #36 documentation round-trip was recorded merged and verified. The future one-command round-trip runner remains uninstalled/unaccepted until its own VM implementation, tests and canary pass.
- Exact current application repository/remote, branch, HEAD, test baseline, active process state, Linux account/sudo state and provider-cost eligibility must be refreshed in V2-01.

## 12. Handoff and documentation cadence — mandatory

The ChatGPT handoff is an operational checkpoint, not an occasional summary. Update it:

- At the start of each new implementation phase, with the pinned source commit, objective, exact next action and constraints.
- After every meaningful implementation step or coherent action batch, before moving to the next distinct step.
- Immediately after a test result, failure, rollback, dependency discovery, architecture decision or blocker.
- Before context compaction, tool/session termination, VM reboot, process restart or handoff to another agent.
- At phase exit, PR creation, merge, deployment and final acceptance.

Every update must record what was changed, exact paths, branch/commit, commands, tests/counts, evidence locations, current status, unresolved risks and one concrete next action. Do not update only the handoff: keep progress, current-state, decisions (for Owner decisions) and the relevant design/acceptance document consistent. No stale “pending” claim may survive after acceptance, and a plan is never proof of implementation.

Do not record every trivial shell command as an independent handoff event. Record every meaningful action batch and every decision/result boundary, with enough detail that a new ChatGPT session can continue without asking the Owner to repeat known facts.

## 13. Definition of done for all phases

A phase is complete only when:
- All deliverables are present in the verified application source repository/runtime.
- Tests pass against the exact recorded source commit.
- Required integration, VM or deployment acceptance passes in the target environment.
- Test outputs and artifacts are accessible and contain no secrets.
- Failure and recovery cases are exercised where relevant.
- Cost/resource gates are checked against current evidence.
- Documentation, project memory, progress, current-state and handoff are updated.
- The exact phase issue/PR/commit is linked and status vocabulary is precise.

Proposed, implemented, tested, merged, deployed, independently verified and Owner accepted are distinct states. Never promote one state into another by inference.

## 14. Immediate next action

Continue **V2-01: Fresh runtime, VM and source-of-truth revalidation**. Audit batch 1 is recorded; continue only with the read-only checks in docs/V2_01_READONLY_AUDIT_BATCH_1_2026-12-16.md before any code or infrastructure change. Start with read-only inspection of the existing Google VM, application workspaces, source remotes, Git state, active Codex/tmux processes, databases, backups, sudo/SSH state, model catalogue and cost safeguards. Do not start a new Codex campaign, delete or migrate accounts, clean backups, alter billing, launch production services or dispatch uncertain live inference before the baseline and preservation plan are verified.


## 15. V2 GitHub execution tracking

Legacy issues #15–#26 retain their M0–M11 meaning and are not reused.

| V2 phase | Tracking |
|---|---|
| V2-00 — Product charter and roadmap governance | Complete — [PR #39](https://github.com/ashini-x/owner-memory-hub/pull/39), merge commit \`c32109611093b93bd5d4ec65e4b9064798c88408\` |
| V2-01 — Fresh runtime, VM and source-of-truth revalidation | [Issue #40](https://github.com/ashini-x/owner-memory-hub/issues/40) |

Create additional V2 phase issues as their dependencies and implementation scope become actionable. The canonical roadmap remains the source for sequencing and exit criteria.
