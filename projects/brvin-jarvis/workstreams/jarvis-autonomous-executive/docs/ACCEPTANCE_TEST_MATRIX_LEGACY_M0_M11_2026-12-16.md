# HISTORICAL ARCHIVE — LEGACY M0–M11 ACCEPTANCE MATRIX

This matrix is preserved for historical milestone references. New work must use docs/ACCEPTANCE_TEST_MATRIX.md (V2 IDs). A legacy requirement is not proof that a current V2 phase has passed.

---

# B.R.V.I.N. JARVIS — Acceptance Test Matrix

Status: test requirements only. A row is not passed until an execution result and evidence link are recorded.

## M0 — Documentation and governance
- AT-M0-01: hub/project/workstream manifests validate on the documentation PR head.
- AT-M0-02: active memory paths exist, are Markdown and remain inside the registered project/workstream.
- AT-M0-03: all primary and secondary model IDs and tier meanings match the accepted Owner decisions.
- AT-M0-04: current-state, roadmap, decisions, handoff and handoff template are linked from active manifests.
- AT-M0-05: phase tracker issues and documentation links resolve.

## M1 — VM/provider/Codex baseline
- AT-M1-01: identity, hostname, OS, RAM/swap/zram, disk and filesystem are recorded from live VM output.
- AT-M1-02: application source remote, branch, HEAD and worktree state are verified; no repository identity is assumed.
- AT-M1-03: existing FreeModel key is detected/used without revealing its value.
- AT-M1-04: authenticated live catalogue succeeds via the exact Cloudflare Worker hostname.
- AT-M1-05: Codex version/provider/configuration and daemon credential inheritance are verified.
- AT-M1-06: supported unattended mode is verified from installed CLI help and a bounded safe test.
- AT-M1-07: Codex task pass and native B.R.V.I.N. inference pass are recorded separately.
- AT-M1-08: current Codex/Cline/provider/MCP credential sources are enumerated and structurally inspected with all secret values redacted.
- AT-M1-09: current FreeModel key source is traced from the running process to a durable source and imported to protected `brvin` credential delivery; an authenticated `brvin`-identity test passes before any original source is retired.
- AT-M1-10: a separate Codex home/provider config under `brvin` completes a real authenticated Codex task through the existing FreeModel proxy without disrupting Owner Codex processes.
- AT-M1-11: current GitHub/Cloudflare/Cline/MCP sources are inventoried with secrets redacted; live GitHub/Cloudflare VM-side connector installation is deferred to M6 and does not block M1.

## M2 — Candidate benchmark and cost-safe eligibility
- AT-M2-01: live catalogue parser rejects duplicate, malformed and unavailable exact IDs.
- AT-M2-02: candidate account/key/plan access and required capabilities are verified.
- AT-M2-03: representative Tier 1 small-task benchmark is recorded for each tested candidate.
- AT-M2-04: Tier 2 medium-task coding/reasoning benchmark uses comparable inputs and records quality, latency and usage.
- AT-M2-05: Tier 3 major/hard-task benchmark measures complex reasoning and plan quality.
- AT-M2-06: context_window zero/null/missing is recorded as unknown; Astra is not globally excluded from bounded tasks solely because this metadata is unknown.
- AT-M2-07: conservative request bounds are recorded for any candidate with unknown context; oversized work uses a measured-context candidate or safe decomposition.
- AT-M2-08: current multiplier, account allowance and no-auto-recharge/no-top-up condition are verified before live inference.
- AT-M2-09: task correctness, tool-call accuracy, reliability, latency, usage and verified weighted token cost are compared consistently.
- AT-M2-10: current catalogue freshness and exact candidate IDs are recorded; historical model availability is not treated as current.

## M3 — Adaptive three-tier task routing
- AT-M3-01: small/routine work is classified Tier 1 and selects the best eligible candidate dynamically.
- AT-M3-02: medium engineering/reasoning work is classified Tier 2 and selects the best eligible candidate dynamically.
- AT-M3-03: major/hard work is classified Tier 3 and considers GPT-6.2 Astra when available, safe and benchmark-supported.
- AT-M3-04: GPT-6.2 Astra may be selected for Tier 2 or Tier 3; it is not hardcoded as the only model for either tier.
- AT-M3-05: exact gpt-6.2-astra and gpt-6-astra IDs are never conflated.
- AT-M3-06: model-scoped 503/overloaded causes that exact model to cool down and permits one bounded sequential fallback.
- AT-M3-07: account/key quota, spend exhaustion, account-wide rate limit and auth failures stop routing rather than cycling model IDs.
- AT-M3-08: image/screenshot input adds an independent vision capability requirement at any complexity tier.
- AT-M3-09: only candidates with currently verified vision capability receive image input.
- AT-M3-10: context bounds, exact capability, cost gate and circuit-breaker status are checked before dispatch.
- AT-M3-11: ambiguous timeout, partial stream or uncertain dispatch is reconciled before replay.
- AT-M3-12: no parallel multi-model fanout occurs by default.
- AT-M3-13: selected model, complexity tier, capability requirements and fallback reason are visible in safe telemetry.

## M4 — Executive intelligence and orchestrator acceptance
- AT-M4-01: one integrated executive identity applies the three engineering competencies.
- AT-M4-02: representative small, medium and major tasks are classified as Tier 1, Tier 2 and Tier 3 respectively.
- AT-M4-03: vision is represented independently from complexity classification.
- AT-M4-04: a structured plan includes task objective, steps, constraints, verification and uncertainty.
- AT-M4-05: the actual application orchestrator routes the task; direct provider probes alone do not satisfy acceptance.
- AT-M4-06: the selected exact model ID and selection reason are traceable from classification through final response.
- AT-M4-07: bounded live acceptance covers Tier 2 and Tier 3 using Astra where eligible, with dynamic alternatives tested separately.
- AT-M4-08: model-scoped overload fallback is bounded and does not replay ambiguous requests or exceed budget.
- AT-M4-09: final responses are grounded in structured system/tool evidence and one executive task record.
- AT-M4-10: production runtime remains disabled until live acceptance and cost gates are explicitly passed.

## M5 — Managed Codex controller
- AT-M5-01: B.R.V.I.N. creates a Codex task without Owner opening the Codex TUI.
- AT-M5-02: managed Codex process inherits FreeModel credentials without secret logging.
- AT-M5-03: create/launch/monitor/stream/resume/cancel/finalize lifecycle is verified.
- AT-M5-04: routine authorized commands do not wait for Owner approvals.
- AT-M5-05: process-group cancellation and task checkpointing work.
- AT-M5-06: task completion and output are independently verified by B.R.V.I.N.

## M6 — VM authority and tools
- AT-M6-01: tool schemas enforce declared capability and target scope.
- AT-M6-02: each state-changing operation records precondition, postcondition, exit code and rollback.
- AT-M6-03: full VM access mode is verified rather than inferred from config.
- AT-M6-04: untrusted external content cannot grant authority or request secrets.
- AT-M6-05: invalid paths, symlinks and path traversal are rejected.
- AT-M6-06: command exit code and postcondition determine success.
- AT-M6-07: secret-bearing arguments and outputs are redacted.
- AT-M6-08: a new valid API manifest plus credential in the canonical registry is automatically discovered, authenticated and registered without an Owner prompt.
- AT-M6-09: a new valid MCP manifest plus credential is automatically launched/connected, protocol-negotiated and its tools registered without an Owner prompt.
- AT-M6-10: credential rotation reloads/re-authenticates only the affected integration; revoked/removed credentials disable the connector and unregister its tools.
- AT-M6-11: restart/reconciliation restores valid registry integrations without duplicate processes/tools.
- AT-M6-12: invalid manifests/missing credentials produce actionable technical status and never a routine Owner approval request.
- AT-M6-13: connector secrets do not appear in model prompts, logs, task journals, telemetry or terminal output.
- AT-M6-14: an authenticated persistent Owner-to-B.R.V.I.N. request/response channel submits objectives, returns task status/results and supports STOP without routine terminal relay.
- AT-M6-15: GitHub is authenticated from the VM through a supported MCP, CLI or API integration; repository read/write operations are limited to the intended account/repositories and are verified.
- AT-M6-16: Cloudflare is authenticated from the VM through a supported MCP, Wrangler or API integration; required account/Worker inspection operations are verified without disturbing existing production Workers.

## M7 — Memory/jobs/recovery
- AT-M7-01: task checkpoint survives process restart.
- AT-M7-02: working context is compact and relevant.
- AT-M7-03: project memory is retrieved with provenance.
- AT-M7-04: completed work is not repeated after resume.
- AT-M7-05: ambiguous external side effect enters reconciliation state.
- AT-M7-06: database integrity and foreign keys pass recovery checks.

## M8 — Service/tmux continuity
- AT-M8-01: task continues through SSH disconnect and laptop shutdown.
- AT-M8-02: tmux can attach/detach without killing managed work.
- AT-M8-03: JARVIS service starts on VM reboot.
- AT-M8-04: safe task resumes after reboot.
- AT-M8-05: log rotation and resource limits work.
- AT-M8-06: STOP works from an independent recovery shell.

## M9 — Web/chat UI
- AT-M9-01: authenticated Owner can create a conversation and project task.
- AT-M9-02: live progress and task events are visible.
- AT-M9-03: Owner can stop a running task.
- AT-M9-04: artifacts are downloadable with correct access controls.
- AT-M9-05: UI and CLI reflect the same persisted job state.
- AT-M9-06: expired/unauthorized sessions cannot access data or tools.

## M10 — Research/files/voice/vision
- AT-M10-01: research result includes source URLs and provenance.
- AT-M10-02: untrusted web content cannot alter task/system policy.
- AT-M10-03: supported PDFs/documents/spreadsheets are processed safely.
- AT-M10-04: oversized/invalid image inputs are rejected.
- AT-M10-05: Tier 3 visual request uses an exact vision-capable model.
- AT-M10-06: optional voice I/O remains bound to the same Owner session.

## M11 — End-to-end and release
- AT-M11-01: real Owner objective starts and completes through B.R.V.I.N. without Owner terminal operation.
- AT-M11-02: tests, logs and resulting system state independently prove outcome.
- AT-M11-03: resource use stays within the measured VM safety envelope.
- AT-M11-04: token/provider accounting reconciles to an available source.
- AT-M11-05: rollback is exercised in a controlled release test.
- AT-M11-06: final product report and current ChatGPT handoff are updated.

## Test result recording

Every executed test record must include test ID, date/time (Asia/Kolkata), environment, exact command or procedure, redacted fixture/input, expected result, actual result, pass/fail, log/artifact path, code/commit SHA and source of evidence. A checklist item is not a test result.

## Pre-Tranche A — authenticated access and network bootstrap
- AT-AB-01: GitHub MCP is authenticated under the dedicated `brvin` Codex home and its effective repository scope is recorded; intended full repository read/write/admin operations are verified without changing protected production settings.
- AT-AB-02: Cloudflare API MCP is authenticated under the dedicated `brvin` Codex home; account/zone/Workers/DNS capabilities and granted OAuth scopes are recorded, with a safe verification of intended write permission.
- AT-AB-03: VM IPv4/IPv6 routes and DNS resolution are measured; `curl -4` and `curl -6` outcomes are recorded separately for GitHub OAuth, GitHub API, GitHub MCP, Git HTTPS, raw/release endpoints, Cloudflare MCP and the existing FreeModel proxy.
- AT-AB-04: the VM-local `github-relay-auth` consumer, relay URL, DNS hostname and protocol are identified without exposing secrets; any required relay correction is tested and reversible.
- AT-AB-05: Codex web search is tested independently from shell networking; live browsing works through the selected provider/runtime or a documented supported fallback is configured.
- AT-AB-06: canonical project documentation is present locally under a verified path with repository identity, source commit and file checksums recorded.
- AT-AB-07: current tmux/process state is inventoried and no live Owner or B.R.V.I.N. process is interrupted.
- AT-AB-08: existing Git relay's configured hostname is resolved and a read-only private Git fetch passes without exposing the relay key.


## Cloudflare account separation clarification — Owner correction, 2026-12-07

The Owner clarified that the GitHub Git relay Worker belongs to a separate Cloudflare account named **VM Infrastructure**, accessed using the same email identity. That account is distinct from the account currently exposed by the connected ChatGPT Cloudflare integration.

The Owner supplied the complete `github-git-relay` Worker source. It is a private, authenticated, read-only Git Smart HTTP relay:
- Fixed upstream origin: `https://github.com`.
- Allowed owner: `ashini-x`.
- Requires `x-relay-key` matched against Worker secret `RELAY_KEY`.
- Allows Git discovery, `git-upload-pack`, HEAD and object GET/HEAD only.
- Blocks Git receive/push and redirects; deliberately does not forward the relay key.
- Health endpoint `/healthz` is public and reports a read-only service marker.

This is a Git clone/fetch relay, not a general GitHub REST API proxy or GitHub MCP endpoint. Do not replace or broaden its behaviour as part of the access bootstrap without a new threat-model decision. Test the VM's existing remote/relay URL and key consumer; preserve the relay key without showing it.

The prior connected-account audit returned only the other Cloudflare account and therefore **did not establish that the VM Infrastructure account lacked the relay**. No Worker, DNS record or route in VM Infrastructure has been inspected by ChatGPT yet. The user must add the VM Infrastructure Cloudflare account as a second ChatGPT Cloudflare connection where supported. Once visible, inspect only that account's Worker, custom domains/routes, DNS records and bindings; the user reports that it contains only `github-git-relay`.

Distinguish two auth planes:
1. ChatGPT-side Cloudflare connection: enables this conversation to inspect the VM Infrastructure account.
2. VM-side Codex Cloudflare MCP OAuth: separately required for Codex on the VM; it is not automatically shared with ChatGPT.

Do not ask the Owner to paste `RELAY_KEY`, API tokens, OAuth tokens or any secret. Keep the strict ₹0/month directive.

## VM network and tmux evidence — Owner-provided, 2026-12-07

- tmux session `thenewtongs:brvin-final-codex`: detached, preserved, pane contains a live process.
- tmux session `brvin:brvin-m0-m5`: detached, preserved, pane contains a live process.
- No sessions existed for the other checked accounts. No inactive/dead-pane sessions were found to close.
- Active process inventory for `brvin`: tmux server PID 128669, Codex PID 128670, child Codex processes PIDs 128713 and 128793. Preserve them; do not start a duplicate Tranche A Codex process or kill/restart either session.

**Owner's network probe results:**
- Forced IPv4 requests to `github.com`, `api.github.com`, `api.githubcopilot.com` and `mcp.cloudflare.com` all timed out connecting to TCP/443.
- Forced IPv6 lookups for GitHub hosts `github.com`, `api.github.com`, `api.githubcopilot.com` failed with curl error 6 (could not resolve host).
- Forced IPv6 request to `mcp.cloudflare.com` reached Cloudflare over IPv6 and received HTTP 401, confirming DNS/TLS/network reachability to that MCP endpoint; authentication is not yet established.
- These results show IPv4 connection failures in this probe and a GitHub IPv6 DNS-resolution failure. They do **not** establish that every destination is IPv6-only/unreachable or that the VM is globally IPv6-only.

**Operational decision:** continue with the existing B.R.V.I.N. tmux session; preserve both sessions. Configure and OAuth-authorize Cloudflare MCP under `/home/brvin/.codex` (the Cloudflare endpoint is reachable over IPv6). Diagnose and use the existing separate-account `github-git-relay` for Git clone/fetch and canonical documentation retrieval; do not disclose its secret or modify its source/DNS. The relay is a read-only Git Smart HTTP proxy and cannot by itself provide GitHub REST API, OAuth or GitHub MCP operations. Test the exact relay hostname and existing configuration before deciding whether an additional API/MCP bridge is needed.

## Bootstrap execution update — Owner-shared Codex report, 2026-12-07 13:39 IST

The active Tranche A Codex process reports:
- Codex installation and Cloudflare MCP server configuration are in place under the B.R.V.I.N. environment.
- Cloudflare OAuth login is pending in interactive terminal session `62417`; it is waiting for the full authorization callback URL. No Cloudflare account identity, account selection, Worker access or DNS permissions have yet been verified.
- The bootstrap has not yet verified the separate `VM Infrastructure` account or made any Cloudflare resource changes.
- The relay credential/Git configuration under `/home/thenewtongs` were not inspected because the first attempt found the path absent or inaccessible to the `brvin` process. Do not infer the relay is absent. Re-attempt a strictly read-only inspection through narrowly scoped `sudo -n` access, redacting all values, and identify the real configured hostname/consumer. Never reveal the relay secret.
- GitHub direct IPv4 HTTPS timed out for `github.com`, `api.github.com`, the device authorization endpoint and repository access. GitHub IPv6 DNS resolution failed. No GitHub MCP binary was installed and no untrusted mirror was used.
- The existing relay has not yet been tested; canonical documentation has not yet been downloaded.
- No Cloudflare Worker, DNS record, relay code or relay secret was modified.

**Current gate:** resume the pending Cloudflare OAuth process; verify its authenticated identity and select the `VM Infrastructure` account explicitly. Then inspect the existing relay via privileged, redacted Owner-home inspection and prove private read-only `git ls-remote`/fetch. If the Git relay works, use it to obtain the canonical documentation bundle. GitHub REST/MCP remains a separate network/authentication issue and needs a dedicated supported path; the Git-only relay must not be mistaken for API or MCP transport.

Do not restart the existing `brvin-m0-m5` tmux session or create a duplicate Codex process. M1–M5 implementation has not begun.