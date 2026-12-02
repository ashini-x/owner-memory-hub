# Decisions — Cline Engineering Efficiency

This file records Owner-approved decisions and distinguishes them from implementation proposals. A proposal must not be described as completed work.

## Owner-approved direction

1. **Primary objective:** Build an intelligent, economical and professionally governed AI-assisted engineering workflow. Reduce unnecessary context and redundant coordination without sacrificing engineering correctness, security, verification or production reliability.
2. **Role separation:** ChatGPT is the planning/architecture, independent PR-review and release-coordination layer. Cline is the local implementation and validation engineer.
3. **Project launch behavior:** Selecting a project with cproj should open Cline ready for the Owner's instruction. Project selection alone should not trigger an autonomous engineering discovery task.
4. **Preserve the current Cline configuration:** Keep GPT-6.2 Astra, Medium reasoning, agentic compaction, the existing FreeModel API key/provider/endpoint and the current autonomous implementation capability.
5. **Preserve safeguards:** Keep cproj repository identity/origin checks, Git synchronization safeguards, dirty-work and divergence handling, storage guard, backups, required tests, independent review, GitHub CI/branch protections and existing deployment controls.
6. **Cline's PR boundary:** Cline should complete relevant investigation, implementation, full mandatory local validation, self-review, commit, push, PR creation and a structured handoff. It should not spend routine context on prolonged PR polling, merging or release coordination after handoff.
7. **ChatGPT's PR/release role:** ChatGPT should independently inspect the PR change set and exact head SHA, inspect required checks/reviews, return specific defects to Cline, and coordinate merge/deployment verification once all gates pass. Owner authorization remains required during initial rollout.
8. **No artificial caps:** Do not introduce hard token or dollar caps to solve context inefficiency.
9. **Measurement discipline:** Keep main-session, aggregate, input, cache-read, output and reasoning metrics separate. Do not claim Cline-native counters equal provider billing.
10. **Benchmark requirement:** Validate the new workflow using genuine medium and large engineering tasks. Judge tokens together with task complexity, engineering quality, review findings, test completeness, CI and deployment success.

## Proposals awaiting implementation/acceptance evidence

- Phase 1: remove the initial discovery prompt from cproj while preserving all other launcher behavior.
- Phase 2: make context loading task-aware and reduce redundant teammate spawning.
- Phase 3: formalize the Cline PR handoff contract in the existing global workflow rule.
- Phase 4: use ChatGPT as independent PR reviewer through connected GitHub capabilities.
- Phase 5: use ChatGPT for merge and release coordination, with expected-head-SHA protection and all required gates.
- Phase 6: extend the existing usage report to surface native aggregate usage separately, if the source metadata supports a safe and non-misleading implementation.
- Phase 7: complete medium and large benchmarks.
- No proposal is considered implemented until its own acceptance criteria and evidence are recorded in current-state.md.
