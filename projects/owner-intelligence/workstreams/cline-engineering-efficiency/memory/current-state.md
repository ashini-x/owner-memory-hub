# Current State — AI Founder Council and Engineering Efficiency

Last updated: 2026-12-02 (Asia/Kolkata)

## Overall status

**Phase 0 is complete. Phase 1 is actively running in Cline and is not yet accepted. The Founder Council target model is documented in a proposal branch; it is not yet merged or live-piloted.**

The Owner has submitted the Phase 1 task to Cline. Do not restart, duplicate or interrupt it. The immediate next action is to receive Cline's complete report, independently review its evidence and then guide the Owner through Phase 1 acceptance.

## Latest documentation baseline

- Repository: private \`ashini-x/owner-memory-hub\`.
- Default branch: \`main\`.
- Baseline main commit before Founder Council documentation: \`b52fdcece73e567c6aff7a51461881c5e5921668\`.
- Documentation branch: \`docs/ai-founder-council-20261202\`.
- This branch contains the Founder Council vision, protocol, skill evaluation register, copy-ready prompt handoffs and updates to overview/current-state/decisions/roadmap/operating model/ChatGPT continuation prompt.
- PR number, head SHA after all files are committed, merge SHA and validation run are pending. Record only after GitHub confirms.
- Existing workstream remains registered in Owner Intelligence project manifest. New docs remain outside the active-memory allowlist; no manifest change is required for docs-only files.

## Phase status

| Phase | Description | Status |
|---|---|---|
| 0 | Baseline, environment and first benchmark | Complete |
| 1 | Make cproj open Cline idle without automatic discovery | In progress — Cline task submitted; awaiting report and acceptance |
| 2 | Founder Council protocol, shared GitHub artifacts and handoff prompts | Documented in proposal branch; pending merge and live pilot |
| 3 | Skill compatibility review and selective adoption | Research shortlist only; not installed |
| 4 | Task-aware context loading and delegation policy | Pending |
| 5 | Cline implementation-to-PR handoff | Pending |
| 6 | ChatGPT independent PR review | Pending |
| 7 | ChatGPT merge/release coordination | Pending |
| 8 | Main vs aggregate usage observability | Pending |
| 9 | Medium and large real-world benchmarks | Pending |

## Verified environment baseline — reconfirm before changing

- Cloud Shell host previously reported: \`cs-696963151611-default\`.
- Home: \`/home/thenewtongs\`.
- Node.js: \`v22.23.5\`.
- npm: \`10.9.9\`.
- Cline: \`3.0.76\`.
- Cline model configuration: \`gpt-6.2-astra\`.
- Reasoning: Medium.
- Compaction: agentic.
- Provider: existing OpenAI-compatible FreeModel configuration.
- Launcher: \`$HOME/bin/cproj\`.
- Registry: \`$HOME/.config/cproj/registry.tsv\`.
- Relevant local checkout: \`$HOME/workspace/parmar-ai\`.
- Current global rules: \`00-cloud-engineering.md\`, \`10-git-hygiene.md\`, \`20-autonomous-engineering-workflow.md\`, \`40-context-efficient-file-reading.md\`.
- Current specialist references: \`10-engineering-reporting.md\`, \`20-backblaze-engineering-backup.md\`, \`30-github-investigation.md\`.
- Preserve FreeModel key/provider/endpoint, auto-approval, NVM/Node, cproj safeguards, storage guard and npm cache.
- The ChatGPT-side model is whatever the current ChatGPT Go/Think product surface exposes. Do not write an unverified internal model nickname into records.

These are prior diagnostic values, not a guarantee of the live environment. Reconfirm before modifications.

## Phase 0 findings

cproj performs meaningful safety/synchronization work, then starts Cline with an automatic discovery prompt. Selecting a repository therefore initiates discovery before the Owner gives a real task. The diagnostic did not prove every tracked file is read.

For parmar-ai at diagnostic time: 311 tracked files, four untracked report documents, one root AGENTS.md matching examined instruction patterns. Preserve all user-created/untracked documents.

## Founder Council design now documented

- Owner = CEO/Product Owner and final authority.
- ChatGPT = Product and Systems Co-founder.
- Cline/GPT-6.2 Astra = CTO/Principal Engineering Co-founder.
- Small tasks use lightweight planning.
- Medium tasks use Astra local Plan Mode investigation followed by ChatGPT challenge and Astra response.
- Major tasks use independent proposals against the same pinned base SHA before either reads the other's.
- Evidence resolves disagreements; no model vote or model identity hierarchy.
- Major architecture/risk decisions require explicit Owner approval.
- GitHub task-specific docs are the shared durable working room. Owner explicitly triggers each read/write stage; automatic model-to-model messaging is not implemented.
- Cline implements approved work and hands off a PR; ChatGPT independently reviews the exact head and coordinates release via supported connected actions.
- Third-party skills remain candidates, not installed. See skill-adoption-and-compatibility.md.
- Copy-ready prompts are in council-prompt-handoffs.md.

## Phase 1 — pending evidence

Owner reports the Phase 1 Cline prompt has been submitted and is running. Requested scope is only \`$HOME/bin/cproj\`: remove the automatic initial discovery prompt and its final command argument; preserve every repository/safety/sync/environment safeguard, model, reasoning, compaction, provider and auto-approval.

Required evidence: timestamped backup/hash, complete diff, Bash syntax, executable permission, exact final invocation and rollback command.

Do not change global rules, install skills, start Phase 2 implementation or launch another Cline task while this runs.

### Next action

1. Ask Owner for Cline's complete final report.
2. Check backup/hash, precise diff, scope, permissions, syntax, expected invocation and preserved safeguards.
3. If acceptable, guide Owner through manual test: run \`cproj parmar-ai\`, confirm idle startup and same configuration, then provide one harmless explicit task and confirm normal task execution.
4. Only after all gates pass, update Phase 1 status and begin Phase 2 live council pilot. If evidence fails, issue a bounded correction to the existing task; do not progress.

## Benchmark 1 — Personalized Revision Quiz

Status: implemented, merged, deployed and manually accepted by Owner.

- Repository: \`ashini-x/parmar-ai\`.
- PR #439: https://github.com/ashini-x/parmar-ai/pull/439
- Starting main SHA: \`7cda86a0a8c7202f3e178d421df02e3aeb859f1b\`.
- Reviewed PR head: \`3a2dda51ce3630cbb6cf44eacc39808b3e993744\`.
- Merged/deployed SHA: \`d69fab1028eb41519193d208824e7ce295fe46da\`.
- Four required CI checks and Cloudflare build passed.
- 605/605 Worker tests, 71/71 Node tests, 21/21 release-scope tests; TypeScript and four Worker bundle dry-runs passed.
- Independent review caught/fixed retry topic loss, Fatman poll/text mismatch and wrong-bot addressed command routing.
- Production version: \`5aceb7d1-d416-4007-ba72-73b4f375ad44\`, confirmed at 100% traffic.
- Owner confirmed live Telegram acceptance.
- Formatting baseline remained red on the same 265 tracked paths as clean main; feature added no path to that list.
- No provider, quota, production binding or database schema change.

### Usage evidence and limitations

Likely session: \`1796180390834_i2nrc\`; attribution probable, not certain (Cline did not include the session ID in final report).
- Main input 6,634,821; cache-read 6,146,485; output 18,623; reasoning unavailable.
- Native aggregate input 10,030,867; cache-read 8,916,354; output 39,172.
- 66 metric-bearing messages; reporter classification VERIFIED.
- Team/spawn was enabled; report cited three teammate runs, but aggregate composition was not fully decomposed.
- No reliable before/after or provider-billed comparison. Do not claim savings.

## Non-negotiable constraints

Preserve current Cline/FreeModel configuration and existing safeguards. No hard token/dollar caps. No CI/review/deployment bypass. No force push/direct main push. Do not delete backups or local work. No unnecessary hooks, telemetry, frameworks, parallel agents or dependencies. Keep ChatGPT and Cline contexts separate. Never expose credentials in docs/prompts.

## Current continuation point

- Finish/review the already-running Phase 1 task.
- Founder Council docs are proposed in branch \`docs/ai-founder-council-20261202\`, based on main \`b52fdcece73e567c6aff7a51461881c5e5921668\`.
- Wait for actual PR/merge/manifest-validation evidence; do not claim documents are on main yet.
- Refresh ChatGPT and Cline prompt handoffs at every later phase transition.
