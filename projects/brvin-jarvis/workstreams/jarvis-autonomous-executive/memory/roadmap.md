# JARVIS Autonomous Executive — Roadmap Snapshot

Last updated: 2026-12-06 (Asia/Kolkata)

The canonical detailed plan is `docs/PROGRAMME_ROADMAP.md`. This active-memory file is a compact routing summary for new sessions.

| Milestone | Name | Status at baseline |
|---|---|---|
| M0 | Documentation and governance baseline | **Complete** — PR #27 merged; exact-head PR and post-merge `main` validation passed |
| M1 | VM, provider and Codex baseline | Partially verified; full refresh pending |
| M2 | Live model candidate benchmark | Pending |
| M3 | Adaptive three-tier routing | Earlier implementation/design recorded; final policy and live acceptance pending |
| M4 | Unified JARVIS executive intelligence | Not started |
| M5 | Autonomous managed Codex controller | CLI smoke passed; B.R.V.I.N.-managed control not started |
| M6 | VM authority/tools/execution plane | Not started |
| M7 | Persistent memory, tasks and recovery | Existing modules reported; integration acceptance pending |
| M8 | Persistent service, tmux and unattended operations | tmux bootstrap exists; JARVIS service not proven |
| M9 | Browser/mobile chat workspace | Not started |
| M10 | Research, files, voice and vision | Not started |
| M11 | Reliability, security, budgets and release acceptance | Not started |

## Model-primary decisions
- Tier 1: `gpt-6-luna`.
- Tier 2: `gpt-6.2-astra`.
- Tier 3: `gpt-6-luna`, only with exact verified vision capability.
- Secondary candidates and eligibility gates are in `docs/THREE_TIER_MODEL_ROUTING.md`.

## Current next gate

M0 is complete. Refresh exact VM/provider/Codex state for M1 and run M2 benchmarks before freezing candidate lists or activating routing.