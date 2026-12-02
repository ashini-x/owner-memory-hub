# Decisions — Cline Engineering Efficiency and AI Founder Council

This file records Owner-approved directions and distinguishes them from proposals. A proposal must not be described as implemented or accepted without evidence.

## Owner-approved direction

1. **Primary objective:** Build an intelligent, economical and professionally governed AI-assisted engineering workflow. Reduce unnecessary context and coordination without sacrificing correctness, security, verification, maintainability or production reliability.
2. **Two-model Founder Council:** ChatGPT and Cline should operate as complementary, independent AI co-founders. They must be able to propose, challenge and correct each other's reasoning rather than treating one model's architecture as automatically authoritative.
3. **ChatGPT role:** Product and Systems Strategist; translates the Owner's vision into product requirements and acceptance criteria; uses available connected GitHub/Cloudflare actions; provides independent technical/system challenge; reviews actual PRs and release evidence; maintains durable memory.
4. **Cline role:** Technical Co-Founder/CTO using GPT-6.2 Astra; investigates the selected local codebase; proposes codebase-grounded technical architecture in Plan Mode; answers challenges with evidence; implements approved plans in Act Mode; validates, self-reviews and creates PR handoffs.
5. **Owner authority:** Owner remains the CEO/Product Owner and final authority for material product/architecture decisions, scope changes and production release during rollout.
6. **Tiered planning:** Small changes use a lightweight plan. Medium features use Astra-first repository-grounded planning followed by ChatGPT challenge. Major architecture/security/data/provider changes use independent first proposals from both models, cross-review, evidence-based resolution and Owner approval before implementation.
7. **Shared GitHub communication:** GitHub/Owner Memory Hub is the initial shared record for product briefs, independent proposals, challenges, responses, accepted architecture, handoffs and closure. Every handoff names exact file paths, branch and commit SHA. This does not imply shared live sessions, credentials or tools.
8. **Separate document ownership:** Each model writes to its own proposal/review/response artefact. No concurrent overwrite of the same file. Do not manufacture consensus; use source code, tests, bounded experiments and Owner decisions.
9. **Manual-first automation:** Start with a controlled semi-manual GitHub-mediated process. Automate safe transitions only after repeated rounds show value; do not introduce an orchestration service or unbounded agent swarm prematurely.
10. **Curated skills:** Skills should be on-demand specialist procedures. Review upstream code, licence, compatibility, scripts/hooks and overlap before adoption. No external skill bundle is implicitly approved or installed.
11. **Preserve the current Cline configuration:** Keep Cline 3.0.76, GPT-6.2 Astra, Medium reasoning, agentic compaction and the existing FreeModel API key/provider/endpoint unless the Owner explicitly approves a separate change.
12. **Preserve safeguards:** Keep cproj repository identity/origin checks, Git synchronization safeguards, dirty-work/divergence handling, storage guard, backups, required tests, independent review, GitHub CI and existing deployment controls.
13. **Cline's PR boundary:** Cline completes relevant investigation, implementation, full mandatory local validation, self-review, commit, push, PR creation and structured handoff. Routine PR polling, merge and release coordination end at handoff unless a focused correction or explicit task is returned.
14. **ChatGPT's PR/release role:** ChatGPT independently inspects the PR change set and exact head SHA, required checks/reviews, returns specific defects to Cline and coordinates merge/deployment verification when all gates pass. Owner authorization remains required during rollout.
15. **No artificial caps:** Do not introduce hard token or dollar caps to solve context inefficiency.
16. **Measurement discipline:** Keep main-session, aggregate, input, cache-read, output and reasoning metrics separate. Do not claim Cline-native counters equal provider billing.
17. **Benchmark requirement:** Validate the new workflow with genuine medium and large engineering tasks. Judge usage alongside task complexity, engineering quality, review findings, test completeness, CI, deployment and user acceptance.
18. **Permanent Cline response export:** Maintain a global `save-cline-response` command under `$HOME/bin`, saving the latest uniquely selected root interactive Cline response as UTF-8 Markdown under `$HOME/cline-responses/`, using `Asia/Kolkata` filename timestamps, restrictive permissions, no-overwrite behavior and Owner confirmation for detached idle Hub sessions. Export only supported final user-visible assistant text, never hidden reasoning, progress or tool output. A downloaded file must be verified before claiming success; retain server-side copies when browser download fails.
19. **Runner priority:** Isolated runner investigation and build are **PARKED**. Reconsider only for a concrete engineering need and with separate Owner authorization. It is not a prerequisite for Council planning or benchmarking.
20. **Next priority:** The Owner selects a genuine Medium product-backlog task worth delivering without a benchmark. Use it for the first operational Medium Council round and Benchmark 2; do not manufacture a feature.

## Implementation and acceptance status

- Phase 1: **Complete**. Cline reported the one-hunk launcher edit and static checks; the Owner then observed `cproj parmar-ai` open Cline idle, with no pre-instruction task. Cline performed only the explicitly requested read-only repository/branch/HEAD/status check and reported no source reads or modifications, commits or pushes. Five untracked reports were present and must be preserved. Detailed static evidence and the limitation about the unshared cproj pre-launch log are recorded in memory/current-state.md.
- Phase 2: **In progress.** Phase 2A policy implementation audit: PASS on the supplied audit evidence. Runtime behavioral acceptance: NOT VERIFIED (deferred); the current Cloud Shell/Cline launch is unsuitable and no synthetic acceptance cases ran. Phase 2B: `save-cline-response` remains installed; 29 synthetic tests were reported passing and the Owner received one real multi-section Markdown download. Exact byte-for-byte comparison with the original Cline message artifact was not independently performed.
- Phase 3: implement the documented Founder Council workflow, shared task artefacts, independent proposals/challenges and Owner approval gates.
- Phase 4: verify Cline 3.0.76 skill discovery; review and selectively adapt appropriate skills.
- Phase 5: formalize Cline's PR handoff contract in existing workflow rules.
- Phase 6: use ChatGPT as independent PR reviewer through connected GitHub capabilities.
- Phase 7: use ChatGPT for merge/release coordination with exact-head-SHA guards and all required gates.
- Phase 8: extend the existing usage report to surface native aggregate usage separately, if source metadata supports a safe implementation.
- Phase 9: complete medium and large benchmarks.

A proposal is not implemented until its acceptance criteria and evidence are recorded in memory/current-state.md.
