# JARVIS Autonomous Executive — Workstream Decisions

Last updated: 2026-12-06 (Asia/Kolkata)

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