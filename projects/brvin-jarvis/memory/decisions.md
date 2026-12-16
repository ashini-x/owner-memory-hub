# B.R.V.I.N. JARVIS — Accepted Owner Decisions

Last updated: 2026-12-15 (Asia/Kolkata)

This file records explicit Owner decisions. Recommendations and unverified technical assumptions belong in roadmap/design documents, not here.

## Product and identity

1. B.R.V.I.N. is the Owner's JARVIS-inspired persistent executive AI operator, not merely a chatbot and not the student-facing Parmar SSC tutor.
2. B.R.V.I.N. is one unified intelligence with three integrated competencies: Principal DevOps Engineer, Senior AI Scientist and Executive Systems Architect. These are not three independently speaking personas.
3. The Owner should provide objectives and outcomes. B.R.V.I.N. should independently plan, direct tools/Codex, execute within its authority, monitor, recover, verify and report. The Owner must not be the routine command runner or approval operator.

## Three-tier model-routing decision — updated 2026-12-08

4. B.R.V.I.N. must use three adaptive task-complexity tiers: Tier 1 small/routine, Tier 2 medium, Tier 3 major/hard.
5. GPT-6.2 Astra is confirmed by the Owner as working well and was used for the submitted implementation campaign. It must remain a strong candidate for major/hard work and may also be selected for medium work.
6. Do not reject GPT-6.2 Astra solely because FreeModel reports context_window as zero. Zero/null/missing means unknown, not zero usable context and not unlimited context. Use a conservative empirically established request bound until its maximum is measured.
7. Do not hardcode a single model ID as the only option for any tier. Select dynamically from the currently authenticated, available and suitable candidate pool based on exact ID, task-specific quality, capabilities, health, safe context, verified current multiplier, budget, tool-call correctness, reliability and latency.
8. For medium work, another model may be selected over Astra when comparable benchmarks and verified cost/quality evidence support it. For hard work, Astra is a strong candidate when available and suitable; if it is down/overloaded, dynamically select the best eligible alternative.
9. Vision is an independent capability requirement, not the definition of Tier 3. Any complexity tier can require image understanding; only a model with currently verified vision capability may receive image input.
10. Exact model IDs must never be conflated (including gpt-6.2-astra vs gpt-6-astra); every substitute and fallback reason must be recorded.
11. Model-scoped 503/overload may trigger bounded cooldown and sequential fallback. Account-wide quota, authentication or spend-limit errors stop routing; ambiguous dispatched requests must be reconciled before replay.
12. These preferences do not permit new spending. The strict no-additional-paid-infrastructure / ₹0-month target and verified cost preflight remain hard constraints.

## Engineering execution and autonomy

9. Use Codex CLI on the existing VM as the current engineering execution tool and build B.R.V.I.N. as the durable executive orchestrator that manages Codex programmatically.
10. Run long-lived engineering execution inside tmux during the bootstrap stage so SSH disconnection does not terminate the interactive engineering session.
11. Target unattended full-access engineering within the Owner-authorized VM/task scope, with no routine approval prompts or repeated Owner confirmation for ordinary commands, code edits, tests and authorized VM operations.
12. Replace the human approval loop with deterministic scope, audit, backup, recovery and emergency-stop controls. The absence of approval prompts must not mean silent credential disclosure, accidental data destruction, uncontrolled external spending or unbounded production changes.
13. Do not claim unattended autonomy, full-access mode or Codex self-management is complete until the exact CLI flags/configuration, app-server environment, tmux lifecycle and acceptance tests are verified on the VM.

## Infrastructure and cost

14. Preserve the existing VM, Cloudflare FreeModel proxy, stored credentials, project data, SQLite state and backups unless a documented task requires changing them.
15. Strict target: no additional paid infrastructure or new VM. Re-evaluate resource costs before adding services/dependencies.
16. The Linux username is exactly `thenewtongs`; home path is `/home/thenewtongs`. Never spell it differently.

## Documentation governance

17. `owner-memory-hub` is the curated documentation/memory source of truth; application source code remains in its own source repository.
18. Update the roadmap, progress/current-state record and ChatGPT handoff whenever a phase/milestone is completed, a material decision is made, a failure/rollback occurs or the active context changes.
19. Completion claims require verifiable evidence. Proposed, implemented, tested, merged, deployed and Owner-accepted are separate statuses.


## Dedicated VM administrator identity and standing authority — 2026-12-07

20. Keep the human Owner's Linux account exactly `thenewtongs` with home `/home/thenewtongs`. Create a separate B.R.V.I.N. Linux service/admin account exactly `brvin` with home `/home/brvin`; do not rename, replace or repurpose the human account.
21. Grant `brvin` unrestricted passwordless sudo authority (`NOPASSWD: ALL`) so B.R.V.I.N. has standing VM-wide super-administrator capability. Use a normal non-zero UID rather than a second UID-0/root identity. No per-command or routine Owner approval prompts are part of the target operating model.
22. B.R.V.I.N. has authority to access, read, use, manage and rotate all VM-resident operational credentials required for its VM and integrated-service responsibilities. Credentials must be delivered securely and must not be exposed in prompts, chat, logs, shell output or GitHub documentation.
23. Run the B.R.V.I.N. runtime and managed Codex controller under `brvin` after a staged, recoverable migration. Preserve the existing `thenewtongs` home, application/database state, backups, launcher and provider setup until the new identity passes acceptance.
24. The standing VM authority does not create external provider permissions or credentials that are absent. Existing service credentials may be used without routine Owner involvement; the existing zero-additional-infrastructure-cost constraint remains a hard system limit.
25. These are accepted Owner decisions; each implementation layer must be reported separately. The `brvin` account and unrestricted passwordless sudo were verified on 2026-12-07. Protected FreeModel credential delivery and authenticated inference under `brvin` were subsequently verified; the M0–M5 campaign implemented the managed Codex controller with recorded lifecycle acceptance. The automatic Integration Manager, persistent service, and full product unattended operation remain later roadmap work.


## Automatic integration and credential inheritance — 2026-12-07

26. B.R.V.I.N. must use a central VM-level Integration & Credential Registry for all current and future API integrations, MCP servers, provider keys and operational service credentials. Initial migration must discover/import the existing Codex, Cline, FreeModel and other VM-resident integration sources. Future integrations added through a registry manifest plus referenced credential files must be automatically discovered, validated, authenticated, registered and made available without routine Owner approval.
27. The canonical integration configuration location is `/etc/brvin/integrations.d/`; credential files live separately under `/etc/brvin/credentials/<integration-id>/`. Manifests contain metadata and credential references, never secret values. A lightweight manager watches these locations, reconciles at startup, and reloads only the affected connector when configuration or credentials change.
28. The automatic onboarding unit is a complete integration manifest plus credentials. An API key by itself does not define an API endpoint, request schema or tool operations; an MCP credential alone does not define its server command/URL, transport or tool list. Arbitrary unlabelled files outside the canonical registry cannot reliably be inferred. Known existing source locations are imported by explicit adapters.
29. API/MCP onboarding, credential use, refresh and removal must not create an Owner approval queue. Invalid/missing configuration is reported as a technical state and autonomously diagnosed where possible. Existing zero-additional-paid-infrastructure constraint remains in effect.
30. Credential values remain out of prompts, chat, logs, terminal output and GitHub; the integration runtime injects a connector's required secret directly into that connector through protected credential delivery.


## Accepted Oracle target and sole Linux owner decision — 2026-12-15

31. Migrate the B.R.V.I.N. JARVIS execution environment to OCI Ampere A1 Always Free if and only if the live tenancy, region, capacity and resource labels satisfy the strict ₹0/month constraint. Target `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB RAM, Ubuntu 24.04 LTS standard/full ARM64, and the default 50 GB boot volume in the tenancy home region.
32. The Oracle VM must have exactly one human-operated Linux login: `brvin`, home `/home/brvin`. It is the only human sudo administrator, with a normal non-zero UID and `NOPASSWD: ALL`. Do not create a `thenewtongs` Linux account or any second human Owner/service/admin account on Oracle.
33. Oracle's Ubuntu image bootstrap login `ubuntu` may be used only for initial provisioning. Once a separately tested `brvin` SSH connection and non-interactive sudo check pass, remove bootstrap sudo rights, lock its password, set nologin and restrict SSH to `brvin`. Retain it locked only if image/cloud-init operation requires it. Root SSH and password SSH remain disabled.
34. OCI tenancy/Console ownership is separate from Linux VM identity. `brvin` is the sole VM OS owner/admin; cloud IAM and billing remain controlled by the OCI tenancy identity.
35. This decision applies to the Oracle target only. Preserve the existing Google VM and its historical identities unchanged during migration/rollback. Do not cut over until source inventory, checksummed backups, ARM-native reinstall, DB validation, integration checks, regression tests and recovery tests pass.
36. No additional paid infrastructure or usage is authorized. Do not upgrade to Pay As You Go or create a resource without an Always Free eligible label. Stop on any non-zero estimate or uncertain cost. A1 capacity and idle-reclamation risk must be explicitly recorded.

This dated decision supersedes decisions 20–25 only for the new Oracle VM; those earlier entries remain the historical identity model of the Google VM.


## Current platform and memory architecture decisions — 2026-12-15

37. The Owner explicitly directs B.R.V.I.N. to remain entirely within Google Cloud. The existing Compute Engine VM cline-dev-vm remains the execution host. The Oracle A1 proposal recorded earlier on 2026-12-15 is superseded; do not provision OCI resources or migrate/cut over to Oracle.
38. The designated human/automation Linux administrator on the existing Google VM is exactly brvin with home /home/brvin. Retire unnecessary legacy Linux sudo/SSH access only after preserving active Codex work, verifying Google-managed metadata/keys and testing the brvin route. Required system/root identities remain; the Google Cloud account identity is separate from Linux accounts.
39. Adopt GitHub-First, Google-Cloud-Resident, VM-Minimal architecture. ashini-x/owner-memory-hub is the curated long-term documentation and decision source; Google Cloud remains the execution platform; JARVIS retrieves, executes, verifies and records.
40. At each task start, JARVIS must retrieve the explicit active-memory allowlist and required references from one pinned Owner Memory Hub commit. Do not clone or recursively download the full documentation repository. Record the pinned SHA in the task context/closeout.
41. At task completion, JARVIS must verify outcomes and publish a durable closeout/current-state update through a separately verified, least-privilege GitHub write path. A latest handoff is a pointer/summary, not the sole evidence record. Never convert unverified work into a completed claim.
42. Keep runtime binaries, active source, operational databases/task journal, credentials, process state and a small last-known-good documentation cache on the VM. Do not store secrets, live SQLite files or large backups in Owner Memory Hub.
43. VM-side GitHub authentication is separate from ChatGPT's connected GitHub identity. Verify read and write scopes independently; never assume one grants the other.
44. No new paid infrastructure, new VM, paid GitHub feature, paid storage or additional paid inference is authorized by this architecture. Verify actual cost/eligibility; do not claim ₹0/month without evidence.

The earlier decisions 31–36 describing Oracle A1 are superseded for active execution by decision 37. They remain historical decision records only. The current Google Cloud runbook is docs/GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md.


## General-purpose creation intelligence direction — Owner-confirmed 2026-12-16

45. B.R.V.I.N.'s intended final product is a persistent, autonomous, general-purpose creation and problem-solving intelligence for feasible software, AI/data, infrastructure, integrations, automation, research and other digital/technical/knowledge-work objectives. The product is not limited to the original three engineering competencies.
46. B.R.V.I.N. must be an independent executive control and execution system around replaceable model providers. Its product identity, objective state, task lifecycle, project memory, tool registry, capabilities, recovery and verification must not depend on one model vendor or one chat session.
47. B.R.V.I.N. must detect capability gaps and be able to research, design, build/configure, test, version, register, reuse and retire capabilities through a controlled acquisition lifecycle. Untrusted content cannot grant authority, change policy, bypass cost controls or access secrets.
48. The Owner's intended operating relationship is outcome-oriented: B.R.V.I.N. plans and executes routine authorized work without command-by-command approval. Audit, backup, rollback, idempotency, reconciliation, secret isolation and emergency STOP are internal controls. This decision does not authorize new spending, new paid infrastructure, external permissions not already granted, or out-of-scope destructive/production side effects.
49. The active execution roadmap is V2-00 through V2-14 in workstreams/jarvis-autonomous-executive/docs/PROGRAMME_ROADMAP.md. It supersedes the previous M0–M11 roadmap as the current sequence; old milestone IDs and issues remain historical evidence only.
50. The ChatGPT handoff must be updated after every meaningful implementation step/action batch and before moving to the next distinct step, and immediately after tests, decisions, failures, blockers, rollbacks, context compaction, restart, PR/merge/deployment or phase transition. Update progress/current-state and relevant decision/design/acceptance documents consistently. Handoffs must record exact evidence and one next action.
