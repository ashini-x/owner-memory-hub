# B.R.V.I.N. JARVIS — ChatGPT Continuation Handoff

**Updated:** 2026-12-08 (Asia/Kolkata)  
**Owner:** thenewtongs  
**Repository:** ashini-x/owner-memory-hub  
**Project:** B.R.V.I.N. JARVIS  
**Workstream:** jarvis-autonomous-executive  
**Programme status:** M0–M5 PARTIAL — locally frozen with explicit external limitations  
**Detailed session record:** docs/SESSION_UPDATE_2026-12-08.md

Paste this document into the next ChatGPT session. The next session must pin the latest Owner Memory Hub main commit and recheck the live VM state. Do not rely on stale paths, process IDs or branch state without verification.

## 1. First actions for the next ChatGPT session

You are continuing the existing B.R.V.I.N. JARVIS programme. Do not restart the project, repeat FreeModel/Codex bootstrap, recreate the VM, or claim the whole product exists.

Read these files from one pinned main commit:
1. projects/brvin-jarvis/memory/project-memory.md
2. projects/brvin-jarvis/memory/progress.md
3. projects/brvin-jarvis/memory/decisions.md
4. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/memory/current-state.md
5. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/memory/roadmap.md
6. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/memory/decisions.md
7. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/PROGRAMME_ROADMAP.md
8. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/THREE_TIER_MODEL_ROUTING.md
9. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/ACCEPTANCE_TEST_MATRIX.md
10. projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/SESSION_UPDATE_2026-12-08.md
11. This handoff.

The Owner Memory Hub is curated documentation and project memory, not an application-source mirror. The source Git remote for the VM-hosted Python JARVIS runtime must be verified on the VM. Do not assume it is ashini-x/parmar-ai or another repository.

## 2. Product vision

B.R.V.I.N. means Building Reliable Virtual Intelligence Networks. It is the Owner's persistent JARVIS-inspired executive operator, distinct from the student-facing Parmar SSC tutor. One coherent intelligence combines Principal DevOps Engineer, Senior AI Scientist and Executive Systems Architect competencies. These are not three competing agents.

The Owner gives objectives. B.R.V.I.N. should plan, dynamically select suitable models and tools, direct Codex, execute within standing authority and safety policy, monitor, recover, independently verify and report. Codex is a managed engineering specialist, not the final product interface. The Owner should not be the routine terminal operator, prompt courier or approval relay.

## 3. Current M0–M5 disposition

Application workspace: /home/brvin/jarvis  
Application branch: campaign/m1-m5-20261207  
Final application commit: c6087e97ab3e9063750556f667f082f877181ebd  
Application worktree: clean at the recorded closeout  
Final native regression: 412 tests passed in 23.253 seconds  
M6–M11: not started  
Full local history backup: /home/brvin/checkpoints/campaign-20261207/final-pre-closeout-20261208T023005Z.bundle

| Milestone | Disposition |
|---|---|
| M0 | Complete; documentation/governance acceptance preserved |
| M1 | Complete locally; VM/provider/Codex baseline evidence preserved |
| M2 | Qualified; candidate catalogue recorded, multiplier date and spend safety qualifications remain |
| M3 | Implemented with previous live smoke evidence; new small/medium/major semantics need code alignment |
| M4 | Partial; response contract and local tests pass, medium/major live acceptance and real orchestrator path remain |
| M5 | Controlled lifecycle acceptance passed; earlier completed-job Codex E2E evidence preserved, but production Codex cancellation acceptance is not claimed |

Closeout validation: 412 tests passed; focused tests passed; Python compilation, configuration JSON validation, git diff --check and evidence JSON parsing passed. Final recorded worktree was clean at c6087e97ab3e9063750556f667f082f877181ebd. Production inference and vision remained disabled/unapproved. No production database write or migration was performed.

## 4. M4 live acceptance details

The bounded final live harness made three sequential text-only planning requests, with a 1,200-token output cap and zero retries:
- Small: deepseek-v4.1-flash-1017 — PASS.
- Medium: claude-opus-5-5 — HTTP 503 overloaded.
- Major: claude-opus-5-5 — HTTP 503 overloaded.

The medium and major responses returned no model envelope, so classifications, plans and application routes could not be inspected. The harness selected candidates using production candidate-ranking logic but did not execute the complete application orchestrator/escalation path. These model-specific 503s do not establish that GPT-6.2 Astra failed.

The final catalogue snapshot had 21 records, 14 eligible routing entries and 7 rejected entries. The selector chose DeepSeek V4.1 Flash for Tier 1 and Claude Opus 5.5 for Tier 2/3 in that snapshot. GPT-6 Luna was absent. Astra was excluded by a conservative context metadata filter; it was not probed in this batch. Snapshot multipliers were from a 2026-12-05 registry and are not current guarantees.

M5 cancellation and interruption/resume tests used controlled child processes and disposable databases. They did not demonstrate live cancellation of a production Codex job. The earlier bounded real Codex completed-job E2E is separately preserved.

## 5. Owner clarification — GPT-6.2 Astra

The Owner explicitly confirmed that the submitted implementation campaign was performed with exact FreeModel model ID gpt-6.2-astra, and that it works well and performs better in real use.

Do not reject Astra solely because FreeModel metadata reports context_window as zero. In the final M4 batch Astra was filtered out before probing; the two 503s were Claude Opus 5.5 responses, not Astra failures. Earlier setup evidence also records a successful authenticated Astra Responses request and a successful Astra Codex smoke task.

Treat zero, null, missing or unparseable context metadata as unknown — not as zero usable context and not unlimited context. Astra can be used within a conservative empirically demonstrated request envelope while its maximum context is unmeasured. Do not invent a maximum. Use a sufficiently measured-context alternative or safely split oversized work.

## 6. Updated model-routing policy

The Owner's current intended semantics are three levels of task complexity:
- Tier 1 — Small/routine.
- Tier 2 — Medium, including multi-step reasoning, normal coding/debugging and bounded engineering.
- Tier 3 — Major/hard, including difficult architecture, complex engineering incidents, critical recovery and high-complexity reasoning.

Vision is an independent capability requirement, not the definition of Tier 3. Any complexity tier may need image understanding; only a currently verified vision-capable model may receive image input.

No model ID is permanently hardcoded as the only choice for a tier. GPT-6.2 Astra is a proven Owner-confirmed candidate and should be strongly considered for hard tasks and may also handle medium tasks. For medium work, dynamically choose another model (for example GPT-5.6 Terra, DeepSeek V4.1 Flash, GLM-5.3 or another eligible candidate) when task-specific correctness, reliability, latency, tool ability and verified cost support that choice. If Astra is unavailable or overloaded for Tier 2/3, select the best currently eligible alternative. Candidate examples are not guaranteed to be live, available, priced, capable or healthy; refresh exact model IDs and metadata.

Rank only after live eligibility checks: key/account access, exact ID, capability, health, context safety, current verified plan multiplier, budget, task-specific correctness, tool-call quality, reliability and latency. Record selection and fallback rationale. A model-scoped 503 should cooldown that model and permit bounded sequential fallback. Account-wide quota, authentication and spend-limit failures stop routing. Do not parallel-fanout by default or blindly replay ambiguous dispatched requests.

This replaces the earlier design where Tier 3 meant visual input only. The new policy is documented, but the application code still needs alignment: the closeout identified a tier parser restricted to 1/2 and Tier 3 tests coupled to vision. Update parser/schema, prompts, classifier, orchestrator, selector, tests and telemetry together; documentation is not implementation proof.

## 7. Cost and billing constraints

Strict directive: no additional paid infrastructure or spend; target remains ₹0/month.

The final closeout records that the FreeModel no-auto-recharge guarantee was not independently verified before its three live requests. This is a recorded preflight deviation. No purchase, top-up or billing operation was sent. Current Cloudflare monthly cost was not verified. Do not claim a proven zero bill.

Before any more live inference, use a read-only method to verify no-auto-recharge/no-top-up and current account allowance. Before Cloudflare changes, verify the exact account, plan and billing implications. Do not create paid resources, subscriptions, additional VMs, paid Worker features or top-ups. If cost safety cannot be verified, stop before inference or billable changes.

## 8. VM, identities and credentials

- VM: cline-dev-vm; Ubuntu 24.04.5 LTS; e2-micro class; 2 shared vCPUs; approximately 953 MiB physical RAM.
- Last recorded swap: approximately 572 MiB zram plus 10 GiB swapfile.
- Last recorded root disk: approximately 29 GiB total, approximately 15 GiB available. Refresh before large operations.
- Human Owner Linux account: thenewtongs; home /home/thenewtongs. Preserve it.
- B.R.V.I.N. service/admin account: brvin; home /home/brvin; UID/GID 1004; NOPASSWD: ALL verified.
- Application workspace: /home/brvin/jarvis.
- Separate prior workspace/runtime: /home/thenewtongs/brvin-tmp. Do not alter its runtime DB casually.
- FreeModel credential file: /etc/brvin/credentials/freemodel/FREEMODEL_API_KEY.
- GitHub PAT file: /etc/brvin/credentials/github/GITHUB_PAT_TOKEN.
- FreeModel endpoint: https://freemodel-proxy.thenewtongs.workers.dev/v1.
- GitHub MCP endpoint: https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all.
- GitHub gateway health: https://github-mcp-gateway.vm-infrastructure.workers.dev/healthz.

Never display or commit credential values, authorization headers or secret-bearing environment output.

Previous VM-side GitHub MCP verification authenticated as ashini-x, discovered approximately 116 tools and successfully read bounded repository content. Earlier GitHub write attempts through the VM PAT returned HTTP 403 for push_files/issue-comment operations; reverify write scope rather than assume it is fixed. Cloudflare MCP was read-only verified for VM Infrastructure; no Cloudflare write test or billing verification passed. Preserve existing production Workers and github-git-relay.

Codex CLI was recorded as 0.174.0. Campaign launcher: /home/brvin/bin/start-m0-m5. tmux session names have changed during work; inventory current sessions/processes before attaching or starting anything. Preserve active sessions and avoid duplicate Codex campaigns.

## 9. Next execution sequence

1. Pin current Owner Memory Hub main SHA and read this handoff, SESSION_UPDATE_2026-12-08.md, project/workstream memory, roadmap, routing policy and acceptance matrix.
2. Perform read-only VM inventory: identity, resources, workspace, Git branch/HEAD/status/remotes, tmux sessions, Codex version/processes and credential presence only. Preserve sessions and backups. Confirm whether the application worktree still matches the closeout.
3. Verify FreeModel no-auto-recharge/current allowance and Cloudflare billing status read-only before new inference or infrastructure changes.
4. Update application code so Tier 1/2/3 mean small/medium/major and vision is independent. Update schema, parser, classifier, prompts, orchestration, model selector, telemetry and tests together.
5. Benchmark medium candidates on comparable tasks; consider Astra and compare Terra, DeepSeek, GLM or other currently eligible models. Keep Astra available for hard work when it is best, within measured safe bounds.
6. Add bounded Astra Tier 2/Tier 3 tests and dynamic fallback tests for model-scoped 503, account-wide quota/auth, context overflow and ambiguous timeouts.
7. Run end-to-end acceptance through the actual application orchestrator only after cost preflight passes. A direct provider test is not a substitute. Record exact model, tier, request/response IDs, timing, safe usage, correctness, command/exit status, artifact path and code SHA.
8. Reconcile M2/M3/M4 evidence and keep M0–M5 PARTIAL until remaining criteria pass or are explicitly accepted. Only then consider M6–M11.

## 10. Exact spelling and repository rules

The canonical Linux username is thenewtongs (one consecutive n after "the"), home /home/thenewtongs. The exact FreeModel Worker hostname is freemodel-proxy.thenewtongs.workers.dev. Preserve this exact spelling in every command, file path, historical reference and URL. The latest repository-wide audit and fixes are recorded in SESSION_UPDATE_2026-12-08.md.

The application branch and SHA above are local application state; the application source remote remains unverified and its historical origin pointed to a local bundle. Do not push it to a guessed remote. Do not copy application source into owner-memory-hub. Separate planned, implemented, locally tested, live-tested, deployed and accepted states. Preserve rollbacks and never invent evidence.


## New accepted Oracle A1 migration target — 2026-12-15

The Owner has accepted an Oracle Cloud Ampere A1 migration plan. For the **new Oracle VM only**, the sole human Linux login and sole human sudo administrator is `brvin` (`/home/brvin`, non-zero UID, `NOPASSWD: ALL`). Do not create `thennewtongs` or another human admin account on Oracle. The Ubuntu image's initial `ubuntu` account is a temporary bootstrap identity; disable its sudo and SSH access only after independently verifying a new `brvin` SSH session and passwordless sudo. Disable root SSH and password SSH. OCI Console tenancy identity is separate from the Linux account.

Target: `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB RAM, Ubuntu 24.04 standard/full ARM64, default 50 GB boot volume, home region, all resources visibly Always Free eligible. Strict ₹0/month gate remains. No paid upgrade, no extra paid resources. Existing Google VM is preserved unchanged as rollback.

**For the next ChatGPT session, use the dedicated new handoff as the first migration-specific guide:**
`docs/ORACLE_A1_MIGRATION_CHATGPT_HANDOFF.md`

**Detailed operational procedure:**
`docs/ORACLE_A1_MIGRATION_RUNBOOK.md`

**Decision/evidence record:**
`docs/SESSION_UPDATE_2026-12-15_ORACLE_A1_MIGRATION.md`

Migration is not started: no OCI account eligibility, A1 capacity, VCN, VM, transfer or cutover has yet been verified/performed. Start with OCI account/home-region/Always Free preflight. The 2026-12-15 sole-`brvin` decision applies to Oracle only; do not retrofit the old Google VM.
