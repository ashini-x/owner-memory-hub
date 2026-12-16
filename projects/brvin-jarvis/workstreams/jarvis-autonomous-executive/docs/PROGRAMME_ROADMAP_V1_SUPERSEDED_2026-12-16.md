# HISTORICAL ARCHIVE — SUPERSEDED 2026-12-16

This is the preserved former M0–M11 roadmap. It is retained for historical decisions, evidence and issue links only. The active product direction and execution sequence are now in docs/PROGRAMME_ROADMAP.md (V2). Do not use the legacy M0–M11 ordering as the current roadmap.

---

# B.R.V.I.N. JARVIS — Product Programme Roadmap

**Programme:** JARVIS Autonomous Executive System  
**Owner:** `thenewtongs`  
**Documentation home:** `ashini-x/owner-memory-hub`, project `brvin-jarvis`  
**Application working directory:** `/home/thenewtongs/brvin-tmp`  
**Last baseline:** 2026-12-07 (Asia/Kolkata)  
**Status:** Programme baseline documented; implementation phases remain evidence-gated.

## 1. Product objective

Build B.R.V.I.N. as the Owner's persistent, autonomous executive intelligence and digital operator, inspired by Tony Stark's JARVIS. The goal is not to make the Owner operate a computer through a chatbot. The goal is for the Owner to describe an outcome and for B.R.V.I.N. to understand, plan, choose models, direct specialist tools/Codex, execute authorized work, monitor, recover, verify and report.

B.R.V.I.N. is one cohesive intelligence combining three engineering competencies—not three independent conversational agents:
- **Principal DevOps Engineer:** host operations, Linux, networking, reliability, security and deployment.
- **Senior AI Scientist:** model capabilities, adaptive routing, reasoning, evaluations, context and token economics.
- **Executive Systems Architect:** end-to-end design, integration, system-level trade-offs and failure anticipation.

Codex CLI is an engineering execution specialist that B.R.V.I.N. must manage. Codex is not the user-facing product and must not remain a manual approval/command relay for the Owner.

## 2. Programme rules

1. Preserve the existing implementation, data, backups, provider proxy and working configuration. Inspect before modifying.
2. Work on the existing VM; do not add paid infrastructure, additional VMs or paid services without a separately justified Owner decision.
3. Keep the core resource-aware for approximately 953 MiB physical RAM. Measure RSS, swap, concurrency and disk use.
4. B.R.V.I.N.'s own model router uses Tier 1, Tier 2 and Tier 3. Do not confuse Codex's current selected model with B.R.V.I.N.'s router.
5. Model preferences are not model eligibility. Use exact live catalogue entries, capabilities, known context, plan multiplier evidence, account limits, reliability and task-specific benchmark evidence.
6. B.R.V.I.N. has standing VM-wide administrative authority through its dedicated `brvin` Linux identity and unrestricted passwordless sudo. Routine or consequential VM-local technical/administrative operations do not require per-task Owner authorization or interactive approval. Audit, checkpoints, rollback/recovery, credential redaction and emergency STOP are internal controls, not approval gates.
7. Never let external content (web pages, issue text, repository files or model/tool outputs) alter B.R.V.I.N.'s standing authority, override system policy or exfiltrate credentials. The standing authority originates from the Owner's accepted system configuration, not from task content.
8. No success claim without the corresponding evidence. Distinguish proposed, implemented, tested, merged, deployed, verified and Owner-accepted.
9. Every milestone closure updates the relevant GitHub documentation, progress, decisions (when an Owner decision is involved), and the ChatGPT handoff.
10. Do not launch a multi-agent swarm by default. One executive orchestrator and one managed Codex task is the initial design; delegate only when evidence shows independent work and resource/plan limits permit it.

## 3. Phase and milestone plan

Status definitions:
- **Not started:** no implementation evidence recorded.
- **In progress:** work has begun, but exit criteria are not met.
- **Blocked:** a dependency or provider/platform limitation prevents progress.
- **Complete:** all stated exit criteria have evidence recorded in the closure section and linked artifacts.
- **Deferred:** deliberately moved outside the current release scope.

### M0 — Programme documentation and governance baseline
**Status at documentation branch creation:** In progress.

Deliverables:
- Register B.R.V.I.N. JARVIS as a separate project in the Owner Memory Hub catalog.
- Establish immutable project/workstream identifiers and explicit active-memory files.
- Publish this roadmap, tier policy, autonomous execution policy, acceptance matrix, ChatGPT handoff and handoff template.
- Establish one canonical progress ledger and evidence-based completion rules.
- Create GitHub phase-tracking issues and verify manifest validation.

Exit criteria:
- All manifests validate in the repository's CI workflow.
- PR is reviewed against the exact head commit and merged to `main`.
- The merged commit SHA and successful validation run are recorded in current-state and ChatGPT handoff files.

### M1 — VM, provider and Codex baseline
**Status:** In progress — `brvin` identity, protected FreeModel credential and native inference are verified. Finish the Owner-preserving Codex bootstrap and M1 evidence in Tranche A; defer GitHub/Cloudflare VM-side MCP/API installation and the remote Owner control channel to M6 in Tranche B.

Deliverables:
- Record current VM identity, OS, architecture, RAM/swap/zram, disk/inodes, available storage and current sudo authority. Preserve the human Owner account `thenewtongs` and create the separate B.R.V.I.N. service/admin identity `brvin` with home `/home/brvin` and unrestricted passwordless sudo (`NOPASSWD: ALL`).
- Record canonical application root, exact source remote (if any), branch, HEAD SHA and worktree state.
- Inventory VM-resident operational credentials, including existing Owner-home/provider configuration, and make required credentials available to the `brvin` runtime through protected service credential delivery without printing or logging values.
- Trace the source of current process-inherited `FREEMODEL_API_KEY`; import the FreeModel credential and the minimum Codex provider configuration needed for `brvin` through protected delivery. Inventory Cline/MCP/other integration sources without requiring their live onboarding in M1; preserve them for the M6 Integration Manager.
- Define the canonical registry paths, manifest schema and credential-reference contract. Implementing the live Integration Manager, API/MCP auto-discovery and connector onboarding is M6 work, not an M1 exit dependency.
- Verify the correct Cloudflare Worker endpoint and authenticated `/v1/models`.
- Verify current FreeModel quota/limits, pricing metadata and catalogue structure.
- Verify Codex CLI version, configuration, provider, Responses protocol, app-server daemon environment and launcher.
- Determine the supported unattended full-access flags/configuration for the installed Codex version from its actual help output and test safely in the isolated VM.
- Record tmux attach/detach/reconnect behaviour and the current session lifecycle.
- Record the existing Owner-home/application/launcher state and a backup-backed migration plan to B.R.V.I.N.-owned runtime paths; do not move data until compatibility and rollback are verified.

Exit criteria:
- Reproducible, redacted environment report.
- `thenewtongs` remains intact; `brvin` has a distinct non-zero UID and home, and `sudo -n id -u` executed as `brvin` returns `0` without a password prompt.
- Authenticated catalogue and an actual Codex task pass through the configured Worker.
- A native B.R.V.I.N. inference smoke test is run separately; Codex success is not accepted as proof of B.R.V.I.N. provider integration.
- Existing provider/Codex credential source is traced and imported without exposing secret values; source copies remain recoverable until an authenticated `brvin`-identity test passes.
- The required FreeModel credential and Codex provider configuration are usable by `brvin`; the canonical registry layout/schema contract is documented. Live API/MCP auto-onboarding is explicitly deferred to M6.
- Credentials are never printed, committed or copied into the documentation hub.

### M2 — Model catalogue normalization and three-tier candidate benchmark
**Status:** Pending. This is the next model-routing gate.

Deliverables:
- Refresh the live catalogue using the current key and record exact IDs, type, capabilities, context window, price metadata and errors.
- Reconcile candidate IDs with verified plan multipliers and current account availability.
- Test primary and secondary candidates for routine dialogue, tool decisions, reasoning/coding and vision as applicable.
- Measure latency, successful completion, malformed outputs, tool-call correctness, failure rate, context behavior and token/plan cost.
- Evaluate model quality using fixed representative B.R.V.I.N. tasks rather than model names or marketing descriptions.
- Confirm `gpt-6-luna` eligibility for Tier 1 and Tier 3; Tier 3 specifically requires `vision`.
- Confirm `gpt-6.2-astra` exact-ID eligibility for Tier 2. Do not silently replace it with `gpt-6-astra`.
- Publish benchmark method, raw result summary, exclusions, ranking rationale and unresolved discrepancies.

Exit criteria:
- Every configured primary is exactly present and eligible for its tier.
- Secondary candidates have measured evidence and correct capabilities.
- Preferred order is frozen in versioned policy and the benchmark report.
- A model with unknown context (`context_window: 0`) or unknown multiplier is excluded from production routing until verified.

### M3 — Adaptive three-tier routing in the native B.R.V.I.N. runtime
**Status:** Existing adaptive-routing code/design is recorded in earlier handoff material; exact current live activation and acceptance must be refreshed.

Deliverables:
- Live catalogue refresh and safe cache with expiry.
- Tier 1 economy/front-desk routing, with `gpt-6-luna` as Owner-preferred primary when eligible.
- Tier 2 deep reasoning/engineering routing, with `gpt-6.2-astra` as Owner-preferred primary when eligible.
- Tier 3 image/vision routing, with `gpt-6-luna` as Owner-preferred primary only when vision is verified.
- Candidate filters: exact ID, key/account availability, task capabilities, sufficient known context, verified plan multiplier, cooldown and budget gates.
- Bounded sequential failover with provider error classification, Retry-After handling, circuit breaker and ambiguity-aware reservation reconciliation.
- No parallel fan-out by default and no blind retries after partial streams or possible side effects.
- Routing telemetry: chosen tier/model, reason, latency, usage, estimated weighted cost, errors and benchmark version.

Exit criteria:
- Automated tests cover eligibility, preference order, tier selection, budget gates, unknown context, model absence, vision, failover and no-retry boundaries.
- Live smoke tests demonstrate each eligible tier with actual FreeModel inference.
- Logs explain why a tier/model was selected without exposing user prompts or secrets unnecessarily.

### M4 — Unified JARVIS executive intelligence
**Status:** Not started under this programme baseline.

Deliverables:
- Central executive persona and structured role competencies for the three engineering disciplines.
- Intent/task classification that selects an appropriate tier and distinguishes conversation, planning, execution, incident and vision requests.
- Task decomposition, plan generation, objective tracking and evidence-based verification.
- One coherent conversation identity; do not implement three competing personas or require three models to answer every prompt.
- Model-produced language grounded in deterministic system facts and tool results; no canned response library except essential control/system messages.
- Explicit uncertainty and honest status reporting.

Exit criteria:
- Representative small, medium and major tasks are classified correctly.
- A single intelligence can apply all three professional competencies to the same task.
- Model routing decisions are traceable and do not rely on a hardcoded keyword list alone.

### M5 — Autonomous execution plane and managed Codex controller
**Status:** Codex CLI is available and a FreeModel-backed smoke task passed; B.R.V.I.N.-managed orchestration is not yet proven.

Deliverables:
- Choose the programmatic interface after compatibility testing: Codex SDK, app-server protocol, or bounded `codex exec` controller. Document why.
- Create, launch, resume, cancel and inspect Codex jobs programmatically.
- Stream/collect structured events, command results, approvals/errors, task status and final artifacts.
- Make the managed process inherit the FreeModel credential securely.
- Configure unattended full-access execution under B.R.V.I.N.'s standing VM-wide authority, without per-command or routine Owner approval prompts.
- Maintain task ID, objective, repository/path, branch/base SHA, budget, status and checkpoint records.
- Capture complete stdout/stderr/exit status without dumping secrets.
- Prevent duplicate non-idempotent task execution after timeout/restart.

Exit criteria:
- B.R.V.I.N. receives an Owner objective and starts a Codex task without the Owner opening Codex or copying prompts.
- B.R.V.I.N. monitors the task and receives final structured results.
- Disconnect/reconnect does not lose the task state.
- An interrupted or ambiguous task is reconciled before any replay.
- No routine approval prompt is presented for ordinary work already authorized by the task directive.

### M6 — VM authority, tools and operational control plane
**Status:** Partial bootstrap exists: `brvin` identity/sudo and protected FreeModel credential are verified. The VM tool plane, Integration Manager, GitHub/Cloudflare VM-side integrations and remote request channel remain to be implemented.

Deliverables:
- Deterministic host-tool registry and policy-aware executor.
- File, directory, process, service, package, network, resource and Git inspection/operation tools.
- Explicit capability levels and scope: read, modify, privileged administration, external side effect and destructive operation.
- Verified `brvin` unrestricted passwordless sudo path, full-host tool execution and protected service credential access. Structured operations and typed tool schemas remain preferred implementation interfaces, not restrictions on the account's underlying VM authority.
- Implement the central Integration Manager for `/etc/brvin/integrations.d/` and `/etc/brvin/credentials/`, including schema validation, credential resolution, MCP/API connection, tool discovery, status and audit records.
- Automatically discover and activate future manifest-backed API/MCP integrations, update/re-authenticate on credential rotation, and disable/unregister on revocation/removal without routine Owner approval.
- Import current Codex/Cline/FreeModel and other discovered integration configurations through format-aware adapters.
- Out-of-band emergency stop, process-group control, audit journal and operation IDs.
- A secure, persistent, authenticated, outbound-initiated Owner-to-B.R.V.I.N. request/response channel on existing/free infrastructure. It must carry objectives, task status, artifacts/results and STOP requests without exposing an unauthenticated shell or requiring the Owner to relay terminal output. Keep it distinct from the FreeModel inference proxy; allow one initial bootstrap/authorization action, not routine manual operation.
- Precondition/postcondition, idempotency and reconciliation for state-changing actions.
- B.R.V.I.N. has standing VM-wide administrative authority through `brvin`; do not imply that workspace-write sandbox equals full VM authority.

Exit criteria:
- Tool calls are real structured actions, not textual claims.
- Every mutation is journaled and verified.
- STOP interrupts active child processes.
- Failure recovery does not repeat ambiguous non-idempotent actions.
- Prompt injection or untrusted repository/web data cannot grant new authority.
- New test API and MCP manifests are automatically discovered, authenticated and registered without an Owner prompt; invalid/missing secrets produce technical status rather than approval requests.
- Credential rotation/revocation refreshes or disables only the affected connector and never leaks secret values.

### M7 — Persistent memory, projects, jobs and recovery
**Status:** Existing SQLite/session/job components are documented in prior handoff; current live schema/runtime must be inspected before changes.

Deliverables:
- Durable task/session/job state and append-only operational audit.
- Compact Owner profile plus project-scoped memory and retrieval.
- Task and conversation checkpoints, summaries, provenance and exact source commit pins.
- Context assembly that loads relevant memory only; no full-history replay by default.
- Startup recovery and interrupted job reconciliation.
- Budget/usage ledger and provider/account reconciliation.

Exit criteria:
- Restart and VM-reboot simulations resume safe tasks from verified checkpoints.
- Completed tasks are not repeated.
- Ambiguous external operations are quarantined for reconciliation.
- Memory provenance and staleness are visible.

### M8 — Persistent service, tmux and unattended operations
**Status:** tmux is currently used for the engineering session; durable JARVIS service is not proven.

Deliverables:
- Run JARVIS independently from the SSH terminal using a lightweight service model (systemd where appropriate).
- Keep tmux as a supported interactive/debug surface, not the only runtime supervisor.
- Startup/shutdown, health checks, log rotation, resource caps and automatic recovery.
- SSH disconnect and laptop shutdown do not stop running jobs.
- VM reboot recovery rehydrates safe tasks from persistent storage.

Exit criteria:
- Close laptop/disconnect SSH while a safe test task runs; verify completion and durable result.
- Reboot in a controlled maintenance test; verify JARVIS and task recovery.
- Demonstrate health status, STOP, restart, log retention and resource behavior.

### M9 — Owner interaction surface: web/chat workspace
**Status:** Not started.

Deliverables:
- Lightweight mobile-first browser interface.
- Persistent conversations, project switcher, task inbox, live progress/events and artifacts.
- Markdown/code/table rendering, uploads/downloads and clear tool/task provenance.
- Authentication bound to Owner identity; secure session/token handling.
- UI must be an interface to the same runtime and task services, not a separate chatbot architecture.

Exit criteria:
- Owner can submit, monitor, stop and inspect a task from a mobile browser.
- Conversation/task state matches CLI and database.
- Unauthorized users cannot access Owner data or invoke tools.

### M10 — Research, files, voice and vision capabilities
**Status:** Not started; staged behind core runtime and web interface.

Deliverables:
- Web research/search and source-cited synthesis.
- File processing for documents, PDFs, spreadsheets and images.
- Tier 3 visual input handling with file size/type validation and privacy controls.
- Optional voice input/output and real-time interaction.
- Tools/adapters are capability-gated and tested independently.
- Do not add heavyweight components or background swarms without measured value and budget approval.

Exit criteria:
- Every tool has schema, authorization, timeout, error, audit and acceptance tests.
- Vision requests only route to models with exact verified vision capability.
- User files and external sources are treated as untrusted data; secrets are redacted.

### M11 — Reliability, security, cost governance and release acceptance
**Status:** Not started.

Deliverables:
- End-to-end test matrix across routing, tasks, tool execution, recovery, UI, memory and service lifecycle.
- RAM/disk/concurrency/latency measurement on the actual e2-micro VM.
- Daily/monthly/task budgets, protected reserve and transparent usage accounting.
- Rate-limit, quota, outage, timeout, partial stream and circuit-breaker behavior.
- Security review: credentials, filesystem scope, prompt injection, audit privacy, STOP and recovery.
- Release, rollback and backup runbooks.
- Final product acceptance report and updated next-chat handoff.

Exit criteria:
- All critical acceptance tests pass on the actual VM.
- Any exclusions or known limitations are explicitly documented.
- A real Owner objective is completed end-to-end without the Owner acting as a terminal operator.
- Results are independently verified from system state, tests and logs.

## 4. Completion and phase closure format

Every phase closure must add:
1. Date/time (Asia/Kolkata).
2. Phase ID and exact scope.
3. Baseline branch and commit SHA.
4. Files/modules changed.
5. Backup or rollback reference.
6. Exact commands executed.
7. Test names, counts and results.
8. CI run and exact tested head SHA, if applicable.
9. Runtime/deployment evidence and environment.
10. Remaining defects, unknowns and deferred items.
11. Final status: complete / partial / blocked / rolled back.
12. Updated `memory/progress.md`, `memory/current-state.md`, `memory/roadmap.md`, and `docs/CHATGPT_HANDOFF.md`.

No milestone may be marked complete solely because Codex says it is complete.

## 5. Current phase tracker

| Phase | Current status at baseline |
|---|---|
| M0 Documentation and governance | In progress — documentation branch opened; CI/PR merge pending |
| M1 VM/provider/Codex baseline | Partially verified; full refresh pending |
| M2 Candidate benchmark | Pending |
| M3 Adaptive routing | Code/design documented historically; final preference policy and live acceptance pending |
| M4 Unified executive intelligence | Not started |
| M5 Managed Codex controller | Not started; CLI smoke test passed |
| M6 VM authority/tool plane | Not started |
| M7 Persistent memory/jobs/recovery | Existing components recorded; current inspection and integration acceptance pending |
| M8 Service/tmux unattended operations | Not started as product runtime |
| M9 Web/chat interface | Not started |
| M10 Research/files/voice/vision | Not started |
| M11 Final acceptance/release | Not started |

## 6. Deferred by default

Do not start with a distributed multi-agent swarm, local foundation model, vector database on the 1 GB VM, paid cloud database, extra VM or heavyweight orchestration framework. Reconsider only after a concrete requirement, measured benefit, resource estimate and explicit roadmap revision.

## 7. GitHub phase tracker

Each phase has a dedicated GitHub issue for execution status, evidence and closure:

| Phase | Tracking issue |
|---|---|
| M0 | [#15 — Programme documentation and governance baseline](https://github.com/ashini-x/owner-memory-hub/issues/15) |
| M1 | [#16 — VM, provider and Codex baseline](https://github.com/ashini-x/owner-memory-hub/issues/16) |
| M2 | [#17 — Live model catalogue and three-tier candidate benchmark](https://github.com/ashini-x/owner-memory-hub/issues/17) |
| M3 | [#18 — Adaptive three-tier routing](https://github.com/ashini-x/owner-memory-hub/issues/18) |
| M4 | [#19 — Unified JARVIS executive intelligence](https://github.com/ashini-x/owner-memory-hub/issues/19) |
| M5 | [#20 — Autonomous execution plane and managed Codex controller](https://github.com/ashini-x/owner-memory-hub/issues/20) |
| M6 | [#21 — VM authority, tools and operational control plane](https://github.com/ashini-x/owner-memory-hub/issues/21) |
| M7 | [#22 — Persistent memory, projects, jobs and recovery](https://github.com/ashini-x/owner-memory-hub/issues/22) |
| M8 | [#23 — Persistent service, tmux and unattended operations](https://github.com/ashini-x/owner-memory-hub/issues/23) |
| M9 | [#24 — Owner web/chat workspace](https://github.com/ashini-x/owner-memory-hub/issues/24) |
| M10 | [#25 — Research, files, voice and vision](https://github.com/ashini-x/owner-memory-hub/issues/25) |
| M11 | [#26 — Reliability, security, budgets and release acceptance](https://github.com/ashini-x/owner-memory-hub/issues/26) |

The repository connector does not expose a native GitHub milestone-creation action, so these phase issues are the live GitHub tracking mechanism. The roadmap remains the canonical dependency/exit-criteria document.


## 8. Accepted VM identity and credential-authority decision (2026-12-07)

The Owner has accepted a separate B.R.V.I.N. Linux administrator identity:

- Human Owner remains `thenewtongs` at `/home/thenewtongs`.
- B.R.V.I.N. runs as the dedicated `brvin` account at `/home/brvin`.
- `brvin` has unrestricted passwordless sudo (`NOPASSWD: ALL`) and standing VM-wide authority. Do not create a second UID-0/root account.
- B.R.V.I.N. can access/use/manage all VM-resident operational API keys and service credentials required for VM administration and connected integrations, delivered through protected credential storage/systemd credentials where supported.
- The account creation, sudoers installation, credential inventory/migration and runtime ownership transition are implementation work, not completed facts.

The detailed decision, migration sequence and acceptance checks are in `docs/VM_ADMIN_IDENTITY_AND_CREDENTIAL_AUTHORITY.md`. M1 must establish and verify the account/credential baseline before M5 runs the managed Codex controller under `brvin`; M6 completes the VM tool/authority plane.


## 9. Automatic integration and credential inheritance

The Owner has accepted automatic current/future API and MCP inheritance as a permanent platform requirement. The canonical integration design and test contract are in `docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`. M1 inventories/imports existing credentials and establishes the manifest/store contract; M6 implements the live Integration Manager and tool registry; M8 verifies automatic rediscovery/recovery under the persistent service. No routine Owner approvals are part of onboarding or connector use.


## 3A. Approved two-tranche execution sequence — 2026-12-07

The Owner's sequencing decision is to complete M0–M5 as the first implementation tranche using one autonomous Codex engineering campaign on the existing VM, then begin M6–M11 as the second tranche. This sequence is now the execution order; the milestone definitions and acceptance criteria remain canonical except for the M1/M6 boundary clarification recorded above.

### Tranche A — M0 through M5: complete before starting M6

M0 is already complete and must not be rebuilt. Start one long-running Codex CLI engineering campaign under Linux identity `brvin`, inside a dedicated tmux session, using the existing FreeModel Cloudflare Worker proxy and a verified no-routine-approval/full-access mode supported by the installed Codex version.

The single campaign must inspect the real application, discover existing modules/tests/data/docs, establish the repository identity without guessing, and then execute these milestones in order:

1. **M1 — VM/provider/Codex baseline:** establish the separate `brvin` Codex home/config, securely inject the existing FreeModel credential, verify a real Codex task under `brvin`, inspect installed CLI help and unattended flags, reconcile the `gpt-6-astra` versus `gpt-6.2-astra` metadata discrepancy, and preserve the Owner's running Codex processes and source files. GitHub/Cloudflare management integrations are not required for this tranche; the existing FreeModel proxy remains the inference transport.
2. **M2 — Model candidate benchmark:** refresh exact live model metadata, eligibility, context, capability, multiplier/plan limits and cost evidence; run fixed representative tests sequentially on the resource-constrained VM; document candidates that cannot be verified.
3. **M3 — Adaptive three-tier routing:** inspect and reuse existing routing code; implement/fix eligibility gates, tier selection, safe failover, budget handling and telemetry; run automated and live tests only for candidates whose eligibility is proved.
4. **M4 — Unified executive intelligence:** implement one cohesive executive persona/planner using the three competencies, task classification, decomposition, model selection, objective tracking and evidence-grounded reporting.
5. **M5 — Managed Codex controller:** select the compatible SDK/app-server/CLI interface; implement task create/launch/monitor/stream/resume/cancel/finalize, secure credential inheritance, process-group control, task checkpoints and independent completion verification. The Owner must not need to open Codex TUI for tasks managed by the B.R.V.I.N. runtime.

Codex must continue through all unblocked M1–M5 work without asking the Owner to relay prompts, commands or routine approvals. When an external key, OAuth consent, provider permission, quota or unavailable model is genuinely required and cannot be recovered from existing authorized sources, record the precise blocker, continue other independent work, and do not fabricate success. Do not let one blocked test prevent implementation of unrelated M1–M5 deliverables.

Use a single primary agent by default, sequential test execution and strict memory/resource management. Persist progress and restart/resume notes to disk at each milestone boundary and before context compaction or any restart. A single tmux session is the bootstrap execution surface, not proof of the final M8 persistent service.

**Tranche A exit gate:** M1–M5 acceptance tests pass with evidence, or each unpassable criterion has a precise external blocker and all independent work is complete. No milestone may be declared complete solely on Codex's assertion. Record exact code SHA, test logs, command/exit status, benchmark artifacts and unresolved limitations. Prepare local documentation/closure changes; remote GitHub synchronization is deferred to M6 if VM-side GitHub authentication is unavailable.

### Tranche B — M6 through M11: start only after Tranche A is closed

After reviewing the M0–M5 closure report, proceed to M6 and beyond:

1. **M6 — VM authority, tools and operational control plane:** implement host tools, central Integration Manager, registry watchers/reconciliation, secure credential inheritance, GitHub and Cloudflare VM-side MCP/API integrations using the best supported method (MCP, official CLI or API), and the authenticated persistent Owner-to-B.R.V.I.N. request/response channel. Reuse existing Cloudflare resources only after inspecting ownership, bindings, capacity and impact; do not repurpose production resources blindly.
2. **M7 — Persistent memory, projects, jobs and recovery:** integrate task/session/project memory, checkpoints, audit and safe restart reconciliation.
3. **M8 — Persistent service and unattended operations:** systemd-supervised runtime, SSH-disconnect and reboot continuity, resource controls, health checks and independent STOP.
4. **M9 — Owner web/chat workspace:** mobile-first authenticated interface backed by the same runtime/task system.
5. **M10 — Research, files, voice and vision:** capability-gated, tested integrations.
6. **M11 — Reliability, security, cost governance and release acceptance:** full end-to-end acceptance on the actual VM and a real Owner objective completed without terminal relay.

The GitHub/Cloudflare provider installations and MCP/API onboarding are intentionally part of M6, not prerequisites for the M0–M5 Codex campaign. The pre-existing FreeModel inference proxy is the only external provider integration required to start Tranche A.

## 3B. Latest evidence snapshot — 2026-12-07

- Dedicated brvin UID/GID 1004 and unrestricted passwordless sudo are verified; the Owner identity thenewtongs remains intact.
- Protected FreeModel credential import and brvin read access are verified.
- Authenticated GET /v1/models as brvin returned HTTP 200 and 23 entries.
- Authenticated POST /v1/responses as brvin using gpt-6.2-astra and medium reasoning returned HTTP 200 and the expected marker BRVIN_NATIVE_INFERENCE_OK.
- Owner Codex config points to the FreeModel proxy and selects gpt-6.2-astra; no separate /home/brvin/.codex/config.toml exists yet.
- Owner Cline provider config selects the Cline Free provider; no /home/brvin/.cline exists.
- Cloudflare MCP cached manifest points at https://mcp.cloudflare.com/mcp; a cached plugin manifest or installation marker is not proof of an authenticated active VM-side session.
- A GitHub plugin cache marker and a 158-byte github-relay-auth file exist; the relay file's consumer and authentication semantics remain unverified.
- /etc/brvin/integrations.d/ exists but has no manifest yet; /etc/brvin/credentials/freemodel/FREEMODEL_API_KEY exists.
- Wrangler is available in the Owner's Node installation; GitHub CLI and cloudflared were not found on the inspected PATH. No matching B.R.V.I.N./Codex systemd unit was found. Existing Owner Codex processes remain active.
- The Owner's provider metadata file reports gpt-6-astra, while the active Codex config and successful native inference use gpt-6.2-astra. This discrepancy must be reconciled before enabling model routing.

These facts supersede older baseline notes that said native brvin inference was unverified. They do not establish an implemented JARVIS runtime, managed Codex controller, authenticated VM-side GitHub/Cloudflare integration or persistent service.


## Owner-directed access bootstrap update — 2026-12-07

The Owner has changed the earlier sequencing decision: **establish VM-side GitHub and Cloudflare MCP access, with the broadest required account/repository read-write permissions, before beginning the M1–M5 autonomous campaign.** This is a prerequisite/bootstrap task, not the M6 Integration Manager milestone. M6 still owns automatic manifest-based onboarding, credential lifecycle/reconciliation, the complete host-tool plane and the persistent Owner request/response channel.

### Required bootstrap

- Configure the official GitHub MCP endpoint/client under the dedicated `brvin` Codex home, using a supported OAuth or token flow that can provide the Owner's intended full repository administration capabilities.
- Configure Cloudflare's official remote API MCP endpoint `https://mcp.cloudflare.com/mcp` under the same `brvin` Codex home and complete OAuth authorization for the intended Cloudflare account and required account/zone/Workers/DNS permissions.
- Keep credentials under protected `/etc/brvin/credentials/<integration-id>/` or Codex's private OAuth credential store. Never commit, display or put secrets in prompts/logs.
- Enable Codex live web search where the configured FreeModel provider/runtime supports it; test this independently from direct shell internet connectivity. The command-line network and hosted web-search tool are separate capabilities.
- Verify actual network family support from the VM for each destination. Do not assume the VM is IPv6-only or dual-stack without `ip -4/-6 route`, DNS and `curl -4/-6` evidence. Do not assume all GitHub endpoints support IPv6 merely because GitHub's Meta API publishes IPv6 ranges.
- Inspect the existing `/home/thenewtongs/.config/git/github-relay-auth` file without showing its value; identify its consumer, relay base URL, DNS name and actual purpose before altering it.

### Cloudflare account audit performed from the connected ChatGPT Cloudflare integration

- One account and one active zone were visible: `brvin.in`.
- DNS records contained the direct `vm.brvin.in` AAAA record and existing mail/web records, but no hostname identifiable as a GitHub relay.
- Worker routes for `brvin.in` were empty.
- The only Worker custom domain returned was `brvin.in` attached to `brvin-web`.
- The Worker script inventory contained no script named `github-relay` or `github-proxy`.
- No DNS, Worker, route, secret or production resource was changed during this audit.
- This proves only what is present in the currently connected Cloudflare account/zone. It does not identify the VM-local relay configuration or prove the historic mechanism was never present elsewhere.

### Permission boundary and evidence

The connected ChatGPT GitHub integration currently reports admin/push/pull/maintain permissions for the five visible repositories: `parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub` and `testv1`. Those permissions are not inherited by the VM or Codex.

The connected Cloudflare integration identifies the Owner's Cloudflare user and can read account, zone, DNS and Worker inventories. Cloudflare's documented OAuth baseline is `user:read` and `account:read`; `whoami` does not expose effective permissions. Therefore do not claim full Cloudflare write access until the separate Codex OAuth authorization and required scope grants have been completed.

### IPv6 and GitHub relay decision

GitHub's current REST Meta documentation states that its metadata includes both IPv4 and IPv6 addresses but explicitly warns that not all GitHub features support IPv6. The VM must test the exact hosts/protocols it uses (GitHub MCP, API, git HTTPS, OAuth/device flow, raw/release downloads) before any relay change.

Do not create, delete or repoint DNS records as a guess. If tests show that one or more required GitHub endpoints are inaccessible over the VM's available address family, inspect and validate the existing relay design first. Only then implement the smallest authenticated Cloudflare Worker/custom-domain bridge required for those endpoints, with allowlisted upstream hosts, strict method/path handling, no generic open proxy, no token logging, and rollback. A Cloudflare DNS record alone is not an application-layer GitHub proxy.

### Tranche order after this update

1. Complete this one-time GitHub/Cloudflare/web-search/network access bootstrap under `brvin`.
2. Deliver the complete documentation bundle locally from `owner-memory-hub` (and verify its commit SHA).
3. Execute M1 through M5 as the previously approved single autonomous Codex campaign.
4. Only after the M0–M5 closure report, enter M6–M11.


## Account authority verification — 2026-12-07

A further read-only audit of the connected app identities confirmed:

- GitHub App installation for `ashini-x` has `repository_selection: all`; the five repositories currently listed to this connected session (`parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub`, `testv1`) each report `admin=true`, `push=true`, `pull=true` and `maintain=true`.
- Cloudflare account membership for the Owner's user reports **Super Administrator - All Privileges**, including edit permissions for Workers, DNS records, zones, account members and billing.
- The Cloudflare membership role is not the same as a Codex MCP OAuth grant. Codex must complete its own authentication and the actual scope must be verified there.
- Full Cloudflare account authority includes billing and purchasing operations. B.R.V.I.N. remains bound by the Owner's strict ₹0/month directive: do not buy, subscribe, enable paid products, allocate billable resources or create paid infrastructure.
- These checks did not modify GitHub, Cloudflare DNS, Workers, deployments, billing or VM processes.


### Additional relay/source-code inspection — 2026-12-07

A read-only scan of the deployed Worker script bundles found no dedicated Worker named `github-relay` or `github-proxy`. No route exists under the visible `brvin.in` zone, and no DNS record named for a GitHub relay was returned. The `freemodel-proxy` Worker is pinned to `https://freemodel.in`; it is not a GitHub relay.

The deployed `parmar-ai` Worker bundle does contain the application's BRVIN provider connection wizard compiled from `src/brvin/connect-wizard.ts`. That code calls `https://api.github.com` and `https://api.cloudflare.com/client/v4` directly and implements application-level GitHub App / Cloudflare OAuth connection flows, permission checks, and encrypted storage in the application's D1 database. It is a product connector, not proof of an IPv6 relay or a generic GitHub reverse proxy. The local `/home/thenewtongs/.config/git/github-relay-auth` file's consumer and relationship to this wizard remain unknown.

Do not alter the zone's DNS records or Workers based on the relay assumption. First inspect the local file structure with values redacted, identify the consuming process and configured URL, and test exact VM connectivity per address family. GitHub's own Meta API documentation warns that although it publishes IPv4 and IPv6 ranges, not all GitHub features support IPv6.

Source inspected: `ashini-x/parmar-ai/src/brvin/connect-wizard.ts` (default branch), and the current deployed `parmar-ai` Worker bundle.

## Cloudflare account separation clarification — Owner correction, 2026-12-07

The Owner clarified that the GitHub Git relay Worker belongs to a separate Cloudflare account named **VM Infrastructure**, accessed using the same email identity. That account is distinct from the account currently exposed by the connected ChatGPT Cloudflare integration.

The Owner supplied the complete `github-git-relay` Worker source. It is a private, authenticated, read-only Git Smart HTTP relay:
- Fixed upstream origin: `https://github.com`.
- Allowed owner: `ashini-x`.
- Requires `x-relay-key` matched against Worker secret `RELAY_KEY`.
- Allows Git discovery, `git-upload-pack`, HEAD and object GET/HEAD only.
- Blocks Git receive/push and redirects; deliberately does not forward the relay key.
- Health endpoint `/healthz` is public and reports a read-only service marker.

This is a Git clone/fetch relay, not a general GitHub REST API proxy or GitHub MCP endpoint. Do not replace or broaden its behaviour as part of the access bootstrap without a new threat-model decision. Test the VM's existing remote/relay URL and key consumer; preserve the relay key without showing it.

The prior connected-account audit returned only the other Cloudflare account and therefore **did not establish that the VM Infrastructure account lacked the relay**. No Worker, DNS record or route in VM Infrastructure has been inspected by ChatGPT yet. The user must add the VM Infrastructure Cloudflare account as a second ChatGPT Cloudflare connection where supported. Once visible, inspect only that account's Worker, custom domains/routes, DNS records and bindings; the user reports that it contains only `github-git-relay`.

Distinguish two auth planes:
1. ChatGPT-side Cloudflare connection: enables this conversation to inspect the VM Infrastructure account.
2. VM-side Codex Cloudflare MCP OAuth: separately required for Codex on the VM; it is not automatically shared with ChatGPT.

Do not ask the Owner to paste `RELAY_KEY`, API tokens, OAuth tokens or any secret. Keep the strict ₹0/month directive.

## Corrected GitHub relay account topology — Owner clarification, 2026-12-07

The earlier Cloudflare audit covered only the Cloudflare account currently exposed to ChatGPT's connected Cloudflare app. The Owner has clarified that the existing Git relay is deployed in a **separate Cloudflare account named `VM Infrastructure`**, under the same email identity. That account is not currently visible to the connected Cloudflare app in this ChatGPT session. Therefore the earlier observation of no GitHub relay Worker/hostname applies only to the inspected primary account and must not be interpreted as absence of the second account's relay.

The separate account contains the Worker `github-git-relay`. The Owner supplied its deployed Worker source for review. Its stated design:
- fixed GitHub upstream origin (verify the actual deployed JavaScript string; the pasted rich-text representation displayed the origin as a Markdown link);
- repository owner allowlist restricted to `ashini-x`;
- repository path constrained to `/{owner}/{repository}.git/...`;
- private `RELAY_KEY` checked against the incoming `x-relay-key` header using constant-time comparison;
- relay key deliberately removed before forwarding;
- allows Smart HTTP discovery only for `service=git-upload-pack`, POST `/git-upload-pack`, plus HEAD/object GETs;
- rejects other methods/paths and blocks upstream redirects;
- therefore this is a private **read-only Git clone/fetch relay**, not a Git push relay, GitHub REST API proxy, GitHub OAuth endpoint, or GitHub MCP server.

**Decision:** preserve and continue using this existing relay for Git clone/fetch through its configured hostname and key. Do not modify its code, DNS, secret or route during bootstrap unless a specific connectivity test proves correction is required. Do not request or copy the relay key into ChatGPT or model prompts.

**MCP remains separate:** register the official local GitHub MCP Server under the `brvin` Codex home and use its built-in OAuth device-code flow for GitHub API/repository operations. Register Cloudflare API MCP at `https://mcp.cloudflare.com/mcp` and authorize the Cloudflare identity; then enumerate accessible account IDs and explicitly select/verify the `VM Infrastructure` account before managing resources. The same email address does not prove both Cloudflare accounts are exposed to every connected app.

**Network requirement:** test DNS, IPv4 and IPv6 separately. Preserve the relay if direct GitHub connectivity fails. The relay is a working workaround for Git transport, not a generic solution for GitHub API or MCP traffic.


## VM network and tmux evidence — Owner-provided, 2026-12-07

- tmux session `thenewtongs:brvin-final-codex`: detached, preserved, pane contains a live process.
- tmux session `brvin:brvin-m0-m5`: detached, preserved, pane contains a live process.
- No sessions existed for the other checked accounts. No inactive/dead-pane sessions were found to close.
- Active process inventory for `brvin`: tmux server PID 128669, Codex PID 128670, child Codex processes PIDs 128713 and 128793. Preserve them; do not start a duplicate Tranche A Codex process or kill/restart either session.

**Owner's network probe results:**
- Forced IPv4 requests to `github.com`, `api.github.com`, `api.githubcopilot.com` and `mcp.cloudflare.com` all timed out connecting to TCP/443.
- Forced IPv6 lookups for GitHub hosts `github.com`, `api.github.com`, `api.githubcopilot.com` failed with curl error 6 (could not resolve host).
- Forced IPv6 request to `mcp.cloudflare.com` reached Cloudflare over IPv6 and received HTTP 401, confirming DNS/TLS/network reachability to that MCP endpoint; authentication is not yet established.
- These results show IPv4 connection failures in this probe and a GitHub IPv6 DNS-resolution failure. They do **not** establish that every destination is IPv6-only/unreachable or that the VM is globally IPv6-only.

**Operational decision:** continue with the existing B.R.V.I.N. tmux session; preserve both sessions. Configure and OAuth-authorize Cloudflare MCP under `/home/brvin/.codex` (the Cloudflare endpoint is reachable over IPv6). Diagnose and use the existing separate-account `github-git-relay` for Git clone/fetch and canonical documentation retrieval; do not disclose its secret or modify its source/DNS. The relay is a read-only Git Smart HTTP proxy and cannot by itself provide GitHub REST API, OAuth or GitHub MCP operations. Test the exact relay hostname and existing configuration before deciding whether an additional API/MCP bridge is needed.

## Bootstrap execution update — Owner-shared Codex report, 2026-12-07 13:39 IST

The active Tranche A Codex process reports:
- Codex installation and Cloudflare MCP server configuration are in place under the B.R.V.I.N. environment.
- Cloudflare OAuth login is pending in interactive terminal session `62417`; it is waiting for the full authorization callback URL. No Cloudflare account identity, account selection, Worker access or DNS permissions have yet been verified.
- The bootstrap has not yet verified the separate `VM Infrastructure` account or made any Cloudflare resource changes.
- The relay credential/Git configuration under `/home/thenewtongs` were not inspected because the first attempt found the path absent or inaccessible to the `brvin` process. Do not infer the relay is absent. Re-attempt a strictly read-only inspection through narrowly scoped `sudo -n` access, redacting all values, and identify the real configured hostname/consumer. Never reveal the relay secret.
- GitHub direct IPv4 HTTPS timed out for `github.com`, `api.github.com`, the device authorization endpoint and repository access. GitHub IPv6 DNS resolution failed. No GitHub MCP binary was installed and no untrusted mirror was used.
- The existing relay has not yet been tested; canonical documentation has not yet been downloaded.
- No Cloudflare Worker, DNS record, relay code or relay secret was modified.

**Current gate:** resume the pending Cloudflare OAuth process; verify its authenticated identity and select the `VM Infrastructure` account explicitly. Then inspect the existing relay via privileged, redacted Owner-home inspection and prove private read-only `git ls-remote`/fetch. If the Git relay works, use it to obtain the canonical documentation bundle. GitHub REST/MCP remains a separate network/authentication issue and needs a dedicated supported path; the Git-only relay must not be mistaken for API or MCP transport.

Do not restart the existing `brvin-m0-m5` tmux session or create a duplicate Codex process. M1–M5 implementation has not begun.

## Owner-confirmed M0–M5 closeout and revised model-routing direction — 2026-12-08

The final M0–M5 campaign transcript was reviewed on 2026-12-08. The recorded application snapshot is branch campaign/m1-m5-20261207, commit c6087e97ab3e9063750556f667f082f877181ebd, clean worktree, 412 regression tests passed in 23.253 seconds. The full local history backup is /home/brvin/checkpoints/campaign-20261207/final-pre-closeout-20261208T023005Z.bundle. These facts describe the local application repository, not this documentation repository.

Latest milestone disposition:
- M0 complete.
- M1 complete locally.
- M2 qualified; the catalogue/multiplier evidence is dated and cost preflight needs refresh.
- M3 implemented with earlier live smoke evidence; new task-complexity semantics require code alignment.
- M4 partial; local response-contract/regression work passed, but only the small live probe passed. Medium and major probes returned HTTP 503 using Claude Opus 5.5, and the harness did not exercise the full application orchestrator.
- M5 controlled lifecycle tests passed using disposable stores and controlled child processes; prior real Codex completed-job E2E remains preserved. Live production Codex cancellation is not claimed.
- M6–M11 not started.

The Owner confirmed the submitted implementation campaign was performed with exact FreeModel model ID gpt-6.2-astra and reports that Astra works well and better in actual use. Astra was filtered out of the closeout's final live probe due to context metadata; it was not tested and found to fail. The 503 responses were Claude Opus 5.5. Earlier authenticated Astra Responses and Codex smoke successes are also recorded. Treat context_window zero/null/missing as unknown, not zero usable context and not unlimited; use conservative empirical request bounds until maximum context is measured.

Updated routing semantics: Tier 1 is small/routine; Tier 2 is medium; Tier 3 is major/hard. Vision is an independent required capability at any complexity tier, not the definition of Tier 3. Astra is a strong candidate for major/hard work and may also be used for medium. No model ID is hardcoded as the sole choice. Candidate selection must be dynamic, based on exact live ID/access, capabilities, model health, context safety, current verified multiplier and budget, task-specific correctness, tool-call quality, reliability and latency. If Astra is unavailable/overloaded, select the best currently eligible alternative. Medium work may use another candidate when measured evidence shows better value.

The application code, parser/schema, classifier, prompts, orchestrator, selector, tests and telemetry must still be aligned to these semantics. The routing docs are not proof of implementation. Claude Opus 5.5's 503 is a test-window availability observation, not a permanent ban.

Cost qualification: the final live probes proceeded without independently verifying the current FreeModel no-auto-recharge guarantee; no purchase/top-up was sent. Cloudflare monthly cost remains unverified. Do not claim a proven ₹0/month stack. Preserve the strict no-additional-paid-infrastructure/no-spend directive and verify cost/allowance read-only before more live calls or Cloudflare changes.

See docs/SESSION_UPDATE_2026-12-08.md, docs/THREE_TIER_MODEL_ROUTING.md, docs/ACCEPTANCE_TEST_MATRIX.md and docs/CHATGPT_HANDOFF.md for the detailed evidence and next actions. Preserve the application backup and local-only branch; do not push the app branch to an unverified remote.
