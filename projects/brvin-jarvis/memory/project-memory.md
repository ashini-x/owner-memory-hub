# B.R.V.I.N. JARVIS — Project Memory

Last reviewed: 2026-12-07 (Asia/Kolkata)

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
- Current application working directory: `/home/thenewtongs/brvin-tmp`.
- Current Codex launcher: `/home/thenewtongs/bin/brvin-codex`.
- Current long-lived engineering tmux session: `brvin-final-codex`.
- The Owner gives outcomes and priorities; B.R.V.I.N. must reason, plan, execute authorized work, monitor, recover, verify and report. The Owner should not be required to relay prompts, run routine commands, watch terminal output or approve every ordinary sub-step.

## Model policy

B.R.V.I.N. must use its three-tier adaptive model router rather than using GPT-6.2 Astra for every interaction.

- Tier 1 — Front Desk: preferred primary `gpt-6-luna`, followed by the approved candidate order in `docs/THREE_TIER_MODEL_ROUTING.md`.
- Tier 2 — Deep Reasoning / Advanced Engineering: preferred primary `gpt-6.2-astra`, followed by the approved candidate order in `docs/THREE_TIER_MODEL_ROUTING.md`.
- Tier 3 — Visual Intelligence: preferred primary `gpt-6-luna`, followed by vision-capable alternatives in `docs/THREE_TIER_MODEL_ROUTING.md`.

Every preference is conditional on exact live catalogue ID, account/key availability, required capability, sufficient known context, verified multiplier/plan eligibility, circuit-breaker state and quality evidence. Do not silently substitute a similarly named model. `context_window: 0` means unknown/unusable for conservative eligibility; it does not mean unlimited context.

## Current architecture intent

- One executive orchestrator owns task lifecycle, decisions and reporting.
- Tier 1 handles routine conversations and initial task classification.
- Tier 2 is invoked for complex reasoning, coding, architecture and difficult diagnosis.
- Tier 3 is selected when image/screenshot input requires verified vision capability; it is a capability path, not simply a more expensive linear escalation tier.
- B.R.V.I.N. calls Codex programmatically through a managed SDK/app-server/CLI control plane, with the exact mechanism selected after a measured compatibility test.
- The runtime, persistent task journal and memory must be independent of an interactive SSH/TUI session.
- tmux is the current continuity mechanism for unattended engineering sessions; systemd-managed service supervision is a later product milestone.
- Runtime and memory should remain lightweight for the existing 1 GB VM. No new paid infrastructure or additional VM is assumed.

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

**Implementation state:** `brvin` was created and verified on 2026-12-07 as UID/GID 1004 with `/home/brvin`; `/etc/sudoers.d/90-brvin-admin` grants unrestricted passwordless sudo and `sudo -n id -u` returned `0`. The Owner's `thennewtongs` account and sudo access remain intact. Credential inventory/import, automatic integration registry, runtime ownership migration and managed Codex execution remain pending. Existing bootstrap application and Codex paths under `/home/thenewtongs` remain unchanged.


## Integration and credential inheritance

B.R.V.I.N. uses a central VM-level Integration & Credential Registry for current and future MCP servers, APIs, provider keys and operational service credentials. Existing sources (including Codex auth/config, Cline provider/MCP settings, FreeModel process-environment source and other VM locations) must be imported. Future integrations are added through a manifest in `/etc/brvin/integrations.d/` plus referenced secrets under `/etc/brvin/credentials/<integration-id>/`; the Integration Manager automatically validates, connects, discovers tools and reloads the affected connector without routine Owner approval. The Owner need not copy secrets into prompts or approve connector use. An unlabelled API key alone is not enough to infer endpoint, schema, protocol or operations; known legacy locations are handled by importer adapters. Canonical specification: `workstreams/jarvis-autonomous-executive/docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`.
