# JARVIS Autonomous Executive — Workstream Decisions

Last updated: 2026-12-07 (Asia/Kolkata)

This is a workstream-level index. The canonical Owner decision ledger is `projects/brvin-jarvis/memory/decisions.md`.

## Accepted model-routing preferences
- Tier 1 primary: `gpt-6-luna`.
- Tier 2 primary: `gpt-6.2-astra`.
- Tier 3 primary: `gpt-6-luna`, subject to verified vision capability.
- Secondary candidates are specified in `docs/THREE_TIER_MODEL_ROUTING.md`; availability, capability, known context and verified pricing are hard gates.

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
- Implementation and verification are pending; the decision is documented in `docs/VM_ADMIN_IDENTITY_AND_CREDENTIAL_AUTHORITY.md`.
