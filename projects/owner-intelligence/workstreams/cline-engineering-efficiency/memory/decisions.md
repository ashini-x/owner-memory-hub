# Decisions — AI Founder Council and Engineering Efficiency

This file records Owner-approved decisions and distinguishes them from pending proposals. A proposed skill, automation or workflow is not operational until acceptance evidence exists.

## Owner-approved direction

1. **Primary objective:** Build an intelligent, economical and professionally governed AI-assisted engineering operation. Reduce unnecessary context and duplicate coordination without sacrificing correctness, security, verification, maintainability or production reliability.
2. **Founder Council vision:** Treat ChatGPT and Cline/GPT-6.2 Astra as two complementary AI co-founders with distinct environments and responsibilities. The Owner remains CEO/Product Owner and final decision-maker.
3. **ChatGPT role:** Product and Systems Co-founder—product brief, product-context continuity, connected remote investigation where tools permit, independent proposal for major work, challenge of Astra's plan, independent PR review, CI/release coordination and documentation handoffs.
4. **Cline/Astra role:** CTO and Principal Engineering Co-founder—local repository verification, task-scoped codebase investigation, technical proposal, evidence-based response to challenges, approved implementation, tests, self-review and complete PR handoff.
5. **Independent planning:** For major changes, ChatGPT and Astra prepare initial proposals independently against the same pinned repository/base SHA before reading each other's proposals. For medium changes, Astra normally investigates/plans first and ChatGPT challenges. Small changes use a lightweight process.
6. **Evidence-based disagreement:** Neither model wins because of model identity, vendor or claimed intelligence ranking. Proposals distinguish verified facts, inferences and unknowns. Material unresolved issues go to the Owner.
7. **Shared GitHub discussion:** Use explicit task-specific documents in owner-memory-hub as the durable communication record. Each artifact has an owner; neither agent silently overwrites the other's file. The Owner explicitly triggers each handoff. GitHub documents do not automatically create model-to-model communication.
8. **Owner gates:** Owner approval is required for material architecture/scope/risk decisions and production release during initial rollout.
9. **One accountable implementer:** Cline/Astra is the default local code implementer for substantive source changes; ChatGPT provides independent product/system review. Do not make both agents edit the same application files. Use the tool best suited for small exceptions without forcing duplicate work.
10. **Skill adoption discipline:** Ponytail, selected Superpowers practices, Founder Skill and Cline review-team are candidates for evaluation, not installed/approved dependencies. Inspect compatibility with pinned Cline 3.0.76, source, licence, scripts, context overhead and overlap before adoption.
11. **Preserve Cline baseline:** Keep Cline 3.0.76, GPT-6.2 Astra, Medium reasoning, agentic compaction, existing FreeModel key/provider/endpoint, auto-approval and current autonomous engineering capability unless Owner explicitly approves a separate change.
12. **Preserve safeguards:** Keep cproj repository/identity/origin checks, Git synchronization safety, dirty-work/divergence handling, storage guard, backups, required tests, review, CI and existing deployment controls.
13. **No artificial caps:** Do not introduce hard token or dollar caps as a context-efficiency solution.
14. **Measurement discipline:** Keep main-session and aggregate usage separate; input, cache-read, output and reasoning separate; unknown remains unknown. Cline-native counters are not confirmed FreeModel billing.
15. **Benchmark requirement:** Validate the council with genuine medium and large tasks. Judge quality-adjusted outcomes, not raw token count.

## Pending implementation and acceptance

- **Phase 1:** remove only the automatic discovery prompt from cproj. Owner reports prompt submitted and running in Cline; code result and acceptance pending.
- **Phase 2:** Founder Council task protocol, shared GitHub artifacts and prompt handoffs are documented in the current proposal branch; merge/manifest validation and a live pilot remain pending.
- **Phase 3:** inspect and selectively adopt skill practices only after exact Cline 3.0.76 compatibility/security/overlap tests. No third-party skills installed.
- **Phase 4:** task-aware context loading and evidence-based delegation rules.
- **Phase 5:** Cline implementation-to-PR handoff contract.
- **Phase 6:** ChatGPT independent PR review.
- **Phase 7:** ChatGPT merge/release coordination.
- **Phase 8:** usage observability for main versus aggregate counters where safe.
- **Phase 9:** medium and large end-to-end benchmarks.

A proposal is not complete merely because it is documented or a prompt has been submitted. Update this file only as Owner-approved decisions and verified evidence change.
