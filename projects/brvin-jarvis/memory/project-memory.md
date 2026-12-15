# B.R.V.I.N. JARVIS — Project Memory

Last reviewed: 2026-12-08 (Asia/Kolkata)

## Product identity

B.R.V.I.N. means **Building Reliable Virtual Intelligence Networks**. The product is the Owner's persistent executive AI operator, inspired by Tony Stark's JARVIS. It is not the student-facing Parmar SSC tutor and is not merely a chatbot or a terminal wrapper.

B.R.V.I.N. is one coherent intelligence with three integrated engineering competencies:
1. **Principal DevOps Engineer** — Linux, Ubuntu, networking, infrastructure, security, reliability, deployment and constrained-VM operations.
2. **Senior AI Scientist** — LLMs, reasoning, model capabilities, adaptive routing, evaluation, context and token economics.
3. **Executive Systems Architect** — end-to-end architecture, systems integration, strategic trade-offs, failure analysis and technical direction.

These are competencies of one executive intelligence, not three independent chatbots or agents that compete to speak. Codex is a managed engineering specialist that B.R.V.I.N. directs; Codex is not the JARVIS product itself.

## Owner and operating relationship

- Human Owner / administrator: `thenewtongs`.
- Linux home: `/home/thenewtongs`.
- VM: `cline-dev-vm`, Ubuntu 24.04.5 LTS, e2-micro class with approximately 953 MiB physical RAM, configured swap and zram.
- Current M0–M5 application working directory: `/home/brvin/jarvis`.
- Separate earlier working tree retained: `/home/thenewtongs/brvin-tmp`; do not assume it is the active campaign source.
- M0–M5 campaign launcher: `/home/brvin/bin/start-m0-m5`; Codex CLI recorded as `0.174.0`.
- tmux session names changed during bootstrap/campaign; inventory sessions and processes before attaching, starting or stopping anything.
- The Owner gives outcomes and priorities; B.R.V.I.N. must reason, plan, execute authorized work, monitor, recover, verify and report. The Owner should not be required to relay prompts, run routine commands, watch terminal output or approve every ordinary sub-step.

## Model policy

B.R.V.I.N. uses an adaptive, model-agnostic three-tier router. The tiers represent task complexity:
- Tier 1 — Small/routine work.
- Tier 2 — Medium reasoning, coding/debugging and bounded engineering.
- Tier 3 — Major/hard architecture, complex incidents, critical recovery and highest-complexity reasoning.

GPT-6.2 Astra is Owner-confirmed to work well and was used for the submitted implementation campaign. It is a strong candidate for Tier 3 and may also be selected for Tier 2. Do not reject Astra solely because FreeModel reports context_window as zero; interpret zero/missing/null as unknown, not zero capacity or unlimited capacity. Use a conservative empirically demonstrated request envelope until its actual context is measured.

No model is hardcoded as the only model for a tier. Choose dynamically from the current exact catalogue using account availability, capability, model health, context safety, current verified multiplier, budget, task-specific benchmark quality, tool-call correctness, reliability and latency. Medium tasks may use Astra or another better-tested eligible model such as Terra, DeepSeek or GLM. For hard work, consider Astra first when suitable; dynamically fall back when it is unavailable or overloaded.

Vision is an independent capability requirement, not the definition of Tier 3. Any complexity tier may require image understanding; image inputs require a currently verified vision-capable candidate. See workstreams/jarvis-autonomous-executive/docs/THREE_TIER_MODEL_ROUTING.md.

## Current architecture intent

- One executive orchestrator owns task lifecycle, decisions and reporting.
- Task classifier emits complexity tier 1/2/3 (small/medium/major) and an independent required-capabilities set.
- Vision/image input adds a vision requirement at any complexity tier; it does not automatically make the task Tier 3.
- B.R.V.I.N. calls Codex programmatically through a managed SDK/app-server/CLI control plane, selected after measured compatibility testing.
- Runtime, persistent task journal and memory must be independent of interactive SSH/TUI sessions.
- Keep the current runtime lightweight for the existing 1 GB VM. No new paid infrastructure or additional VM is assumed.

## Source-code and documentation separation

This private `owner-memory-hub` repository stores curated project memory, roadmap, decisions, handoffs and evidence summaries. It must not become a copy of application source trees.

Related GitHub repositories:
- `ashini-x/parmar-ai` — related BRɅIN Core / platform integration surface.
- `ashini-x/brvin-teachers` — teacher-facing consumer application.
- The exact Git remote/source repository for the VM-hosted Python JARVIS runtime must be re-verified from the VM before claiming that either repository contains it.

## Durable working rules

- Preserve the existing application, database, project files, backups, Cline configuration and Cloudflare FreeModel proxy unless a task specifically requires a verified change.
- Use backups, staged changes and rollback plans for infrastructure/runtime modifications.
- Record exact paths, branch, commit SHA, test command, test counts, CI run and deployment evidence for completion claims.
- Distinguish implemented, tested, merged, deployed and accepted; these are different states.
- Keep a current ChatGPT handoff in the workstream docs and refresh it at every meaningful milestone, phase completion, failure/rollback, architecture decision or context handoff.


## Dedicated B.R.V.I.N. VM administrator identity — accepted 2026-12-07

The human Owner account remains `thenewtongs` with home `/home/thenewtongs`. B.R.V.I.N. receives a separate Linux service/admin identity named exactly `brvin`, with target home `/home/brvin`. The existing Owner account, data and working setup must not be renamed, deleted or repurposed.

The `brvin` account is a normal non-zero-UID service identity with unrestricted passwordless sudo (`NOPASSWD: ALL`), providing effective VM super-administrator authority without creating a second UID-0/root account. The B.R.V.I.N. runtime and managed Codex processes should run as `brvin`, elevating privileged operations non-interactively. The Owner must not be required to approve routine VM or engineering actions.

B.R.V.I.N.'s standing VM authority includes access to all VM-resident operational credentials needed for its work, including existing provider/API, Cloudflare, GitHub/SSH and application/service credentials where present. Those secrets must be inventoried and made available to the service through protected credential delivery; values must never be printed, included in prompts, logs or this documentation repository.

**Implementation state:** `brvin` was created and verified on 2026-12-07 as UID/GID 1004 with `/home/brvin`; `/etc/sudoers.d/90-brvin-admin` grants unrestricted passwordless sudo and `sudo -n id -u` returned `0`. The Owner's `thenewtongs` account and sudo access remain intact. FreeModel credentials were imported to protected `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY` and authenticated catalogue/Responses API inference was verified as `brvin`, including exact model `gpt-6.2-astra`. The final M0–M5 campaign implemented a managed Codex controller and passed the recorded completion/lifecycle acceptance; see the 2026-12-08 closeout handoff for precise boundaries. The automatic API/MCP Integration Manager and unattended persistent JARVIS service remain later roadmap work. Current M0–M5 application workspace is `/home/brvin/jarvis`; `/home/thenewtongs/brvin-tmp` is a separate earlier workspace and must be preserved.


## Integration and credential inheritance

The target design is a central VM-level Integration & Credential Registry for current and future MCP servers, APIs, provider keys and operational service credentials. Existing sources (including Codex auth/config, Cline provider/MCP settings, FreeModel process-environment source and other VM locations) must be imported. Future integrations are added through a manifest in `/etc/brvin/integrations.d/` plus referenced secrets under `/etc/brvin/credentials/<integration-id>/`; the Integration Manager automatically validates, connects, discovers tools and reloads the affected connector without routine Owner approval. The Owner need not copy secrets into prompts or approve connector use. An unlabelled API key alone is not enough to infer endpoint, schema, protocol or operations; known legacy locations are handled by importer adapters. Canonical specification: `workstreams/jarvis-autonomous-executive/docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`. Automatic registry/manager implementation and acceptance remain in M6; do not describe the manager as already deployed.


## Oracle A1 migration target and sole Linux owner — accepted 2026-12-15

The Owner has superseded the previous two-human-account target **for the new Oracle VM only**.

- Target platform: OCI `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB RAM, Ubuntu 24.04 LTS standard/full ARM64, default 50 GB boot volume, in the tenancy home region, subject to Always Free eligibility.
- The sole human Linux login on Oracle is exactly `brvin`, home `/home/brvin`.
- `brvin` is the only human sudo administrator and receives unrestricted passwordless sudo (`NOPASSWD: ALL`) using a normal non-zero UID.
- Do not create `thennewtongs` or any second human Owner/service/admin Linux account on Oracle.
- Oracle's Ubuntu platform image initially provides a bootstrap `ubuntu` login. After a new independent `brvin` SSH login and `sudo -n id -u = 0` pass, lock/non-login that bootstrap account, remove its sudo authority and restrict SSH to `AllowUsers brvin`. Keep a locked bootstrap account only if the image/cloud-init requires it; do not leave it as a human login/admin.
- Disable root SSH and password SSH. Use a dedicated SSH key for `brvin`.
- OCI Console/tenancy ownership remains a separate cloud identity; it is not another Linux account.
- Existing Google VM remains unchanged during the migration and is the rollback. Do not rename/delete accounts or interrupt its current jobs during Oracle provisioning.
- A clean ARM64 runtime must be installed. Do not copy x86 binaries, `node_modules`, Python virtual environments or compiled native artifacts.

The accepted execution procedure and continuation prompt are:
- `workstreams/jarvis-autonomous-executive/docs/ORACLE_A1_MIGRATION_RUNBOOK.md`
- `workstreams/jarvis-autonomous-executive/docs/ORACLE_A1_MIGRATION_CHATGPT_HANDOFF.md`
- `workstreams/jarvis-autonomous-executive/docs/SESSION_UPDATE_2026-12-15_ORACLE_A1_MIGRATION.md`

**Status:** architecture and identity decision accepted; OCI account/home-region/A1 capacity unverified; no Oracle VM, VCN, file transfer or cutover has occurred. Oracle Always Free limits and cost eligibility must be checked in the live Console before any resource is created. This 2026-12-15 decision is Oracle-target-specific and supersedes the earlier dual Linux-account plan for Oracle only; historical Google identity documentation remains factual for the old VM.
