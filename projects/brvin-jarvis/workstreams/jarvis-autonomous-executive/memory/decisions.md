# JARVIS Autonomous Executive — Workstream Decisions

Last updated: 2026-12-07 (Asia/Kolkata)

This is a workstream-level index. The canonical Owner decision ledger is `projects/brvin-jarvis/memory/decisions.md`.

## Accepted model-routing direction — Owner clarification 2026-12-08

- Tier 1 means small/routine task complexity.
- Tier 2 means medium task complexity.
- Tier 3 means major/hard task complexity.
- GPT-6.2 Astra is Owner-confirmed to work well and was used for the submitted implementation campaign; it is a strong candidate for hard work and may also handle medium work within a conservative proven request bound.
- No model ID is permanently hardcoded as the only choice. Candidate selection is dynamic and based on current availability, exact ID, required capabilities, health, context safety, current verified multiplier, task-specific correctness, tool accuracy, reliability, latency and budget.
- Select another eligible model for medium when measured evidence supports better quality/cost/latency. Dynamically fall back when Astra or another candidate is unavailable or overloaded.
- A zero/null/missing context-window field means unknown; do not treat it as zero actual context or unlimited. Use conservative bounds until measured.
- Vision is independent of complexity; any tier may require it, and image input requires verified vision capability.
- See docs/THREE_TIER_MODEL_ROUTING.md and docs/SESSION_UPDATE_2026-12-08.md for current policy and evidence.

## Accepted operating direction
- One B.R.V.I.N. executive identity combines the three engineering competencies.
- B.R.V.I.N. directs Codex; Codex is a managed engineering specialist.
- Owner should not operate terminals, relay prompts or approve routine sub-steps.
- Codex execution is intended to be unattended and full-access within the Owner-authorized VM/task scope, with audit, checkpoints, rollback and emergency STOP.
- Use tmux during bootstrap; implement a persistent service/runtime so JARVIS does not depend on SSH or a TUI.

## Documentation decisions
- Owner Memory Hub stores curated documentation, decisions, memory, evidence and handoffs; it does not mirror application source.
- Update the ChatGPT handoff at every meaningful milestone or handoff.
- Implementation is not complete until evidence exists.

## Accepted VM administrator identity decision — 2026-12-07

- Keep `thenewtongs` as the separate human Owner Linux account and preserve its home/data.
- Create `brvin` as the dedicated autonomous B.R.V.I.N. Linux service/admin identity.
- Give `brvin` unrestricted passwordless sudo (`NOPASSWD: ALL`) so B.R.V.I.N. has effective VM super-administrator authority; do not create another UID-0 account.
- Give B.R.V.I.N. standing authority to access and use all VM-resident operational API keys, service tokens, SSH/deploy credentials and application secrets necessary for its responsibilities.
- Run the persistent runtime and managed Codex controller as `brvin`; migrate files and credentials only through verified, recoverable steps.
- No routine Owner approvals. Audit, redaction, checkpoints, rollback and emergency STOP are internal system controls, not approval gates.
- The `brvin` account and unrestricted passwordless sudo were implemented and Owner-verified on 2026-12-07. Protected FreeModel credential delivery and authenticated native inference under `brvin` were subsequently verified. The managed Codex campaign and controller work are recorded in the 2026-12-08 M0–M5 closeout. The broader Integration Manager and persistent service remain M6/M8 work.


## Automatic API/MCP integration registry — 2026-12-07

- One canonical VM-level integration registry is the source of truth for current and future MCP/API integrations and credentials.
- Initial import covers existing Owner-home Codex/Cline auth/provider/MCP configuration, current FreeModel credential source, and other VM-resident service credentials.
- Future manifests in `/etc/brvin/integrations.d/` plus secret files in `/etc/brvin/credentials/<integration-id>/` are automatically discovered and onboarded without routine Owner approval.
- Changes and credential rotation automatically refresh only the affected connector; removals revoke the connector and unregister its tools.
- Secret values never enter prompts, logs, chat or GitHub. API keys require connector metadata; arbitrary unlabeled token files cannot be safely guessed.
- Implementation pending. Canonical specification: `docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`.


## Accepted Oracle A1 / single-`brvin` identity decision — 2026-12-15

- Migrate the JARVIS runtime to OCI Ampere A1 Always Free, if live eligibility and cost checks pass.
- Target: `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB RAM, Ubuntu 24.04 standard/full ARM64, 50 GB default boot volume, in the tenancy home region.
- Oracle target has exactly one human Linux SSH/login identity: `brvin`, home `/home/brvin`.
- `brvin` is the only human sudo administrator, normal non-zero UID, `NOPASSWD: ALL`.
- No `thenewtongs` account and no second human Owner/service/admin account on Oracle.
- Bootstrap `ubuntu` user is temporary, loses sudo and SSH access after independent `brvin` verification. Do not leave another SSH or sudo administrator. Root SSH/password login disabled.
- OCI tenancy Owner is separate cloud identity.
- Preserve Google VM identities/processes/data unchanged until Oracle acceptance and cutover.
- Do not create paid resources, upgrade to Pay As You Go, or proceed without Always Free eligibility evidence.

See `docs/ORACLE_A1_MIGRATION_RUNBOOK.md`. This is Oracle-target-specific and supersedes the 2026-12-07 dual-account target only on the new Oracle VM.


## Accepted Google Cloud GitHub-first architecture — Owner direction 2026-12-15

- Remain entirely on Google Cloud. The existing Compute Engine VM cline-dev-vm remains the JARVIS execution host. The Oracle A1 proposal from earlier on 2026-12-15 is superseded and must not be followed.
- Designated human/automation Linux administrator: brvin, home /home/brvin. The legacy Linux users and their sudo/SSH paths are to be retired only after preserving active Codex work and resolving Google metadata-managed SSH keys/cloud-init behavior.
- GitHub ashini-x/owner-memory-hub is the canonical curated JARVIS documentation/memory repository. It is not an application-source mirror or secret store.
- JARVIS loads explicit allowlisted memory from one pinned GitHub commit at the start of each task; it does not clone or recursively download the whole repository.
- JARVIS executes on Google Cloud, retains required operational state locally, verifies outcomes and publishes durable closeouts/current-state changes through a separately verified least-privilege GitHub write path.
- Keep secrets, active source workspace, SQLite/task journal, process state, tools and a small last-known-good cache on the VM. Do not store secrets or live databases in GitHub.
- No new paid infrastructure or cloud provider migration is authorized.

Canonical design: docs/GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md  
Canonical operating runbook: docs/GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md  
Historical Oracle documents are superseded; they must not be used as active instructions.
