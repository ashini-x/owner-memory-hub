# JARVIS Autonomous Executive — Roadmap Snapshot

Last updated: 2026-12-07 (Asia/Kolkata)

The canonical detailed plan is `docs/PROGRAMME_ROADMAP.md`. This active-memory file is a compact routing summary for new sessions.

| Milestone | Name | Status at baseline |
|---|---|---|
| M0 | Documentation and governance baseline | **Complete** — PR #27 merged; exact-head PR and post-merge `main` validation passed |
| M1 | VM, provider and Codex baseline | **In progress** — brvin identity, sudo, protected FreeModel credential and native inference verified; Codex/MCP migration, registry acceptance and VM-side GitHub/Cloudflare integrations remain |
| M2 | Live model candidate benchmark | Pending |
| M3 | Adaptive three-tier routing | Earlier implementation/design recorded; final policy and live acceptance pending |
| M4 | Unified JARVIS executive intelligence | Not started |
| M5 | Autonomous managed Codex controller | CLI smoke passed; B.R.V.I.N.-managed control not started |
| M6 | VM authority/tools/execution plane | **Partial baseline** — sudo and credential directory exist; host tool plane, automatic API/MCP Integration Manager and secure remote request channel pending |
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

## New accepted infrastructure decision — 2026-12-07

- Human Owner account remains `thenewtongs`; do not rename or replace it.
- Create dedicated B.R.V.I.N. service/admin account `brvin` at `/home/brvin`.
- Grant unrestricted passwordless sudo (`NOPASSWD: ALL`); B.R.V.I.N. receives standing VM-wide administrative authority.
- Make all VM-resident operational credentials available to B.R.V.I.N. through protected service credential delivery, without printing or logging secret values.
- Account creation, credential migration and service ownership remain pending implementation.

See `docs/VM_ADMIN_IDENTITY_AND_CREDENTIAL_AUTHORITY.md`. M1 establishes the identity and credential baseline; M5 must launch managed Codex under `brvin`; M6 completes the broader VM authority/tool plane.


## Automatic integration registry

Accepted requirement: import current VM-resident API/MCP/provider configuration and credentials into the canonical registry, then auto-discover future manifest-backed API/MCP integrations without routine Owner approval. Canonical spec: `docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`. M1 source inventory/import and M6 Integration Manager implementation are pending.


## B.R.V.I.N. FreeModel inference under dedicated Linux identity — Owner-provided verification, 2026-12-07

The Owner ran a bounded authenticated Responses API request from `cline-dev-vm` as Linux user `brvin`, reading only the protected credential at `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`. No credential value was displayed.

Verified output:
- Authenticated `GET /v1/models` as `brvin`: HTTP 200, valid JSON, 23 models returned, including `gpt-6.2-astra`, `gpt-6-luna`, and `gpt-6-astra`.
- Authenticated `POST /v1/responses` as `brvin`: HTTP 200, valid JSON.
- Exact requested model: `gpt-6.2-astra`; requested reasoning effort: `medium`.
- Response ID: `resp_64a272ab3ee9d6f3dda36bac`.
- Model returned the expected marker `BRVIN_NATIVE_INFERENCE_OK`; acceptance check passed.
- The initial Python `urllib` request without a descriptive User-Agent received Cloudflare Error 1010; repeating with `User-Agent: brvin-jarvis/0.1` succeeded. This is a client-signature/browser-integrity issue, not evidence of a missing GitHub or Cloudflare VM connection.

**What this proves:** DNS and outbound HTTPS from the VM, Cloudflare Worker proxy access, protected credential readability by `brvin`, FreeModel authentication, model catalogue retrieval, and a real Responses API inference request under the dedicated `brvin` identity.

**What it does not yet prove:** integration into the B.R.V.I.N. application/runtime, Codex provider migration or managed Codex execution under `brvin`, unattended orchestration, a persistent service, or GitHub/Cloudflare app access from the VM.

**Connector boundary:** GitHub (authenticated login `ashini-x`) and Cloudflare are available as ChatGPT-side connected apps in this session. Those connections do not automatically install credentials, CLIs, MCP servers, or permissions on `cline-dev-vm`. VM-side GitHub and Cloudflare integration remains to be inventoried and implemented separately.

**Next M1 gate:** perform a read-only, value-redacted inventory of Owner and `brvin` Codex/Cline/provider/MCP configuration, executable availability, credential/config filenames and service units. Preserve the live Owner Codex processes and all existing source files. Then design and test the VM-side GitHub/Cloudflare integration path and registry manifests before enabling services or migrating ownership.


## Current status refresh — 2026-12-07

| Milestone | Updated status |
|---|---|
| M0 | **Complete** — documentation/governance baseline merged and validated |
| M1 | **In progress** — brvin identity, sudo, protected FreeModel credential and native inference verified; Codex/MCP migration, integration registry manifest/test, GitHub/Cloudflare VM auth and remote control path remain |
| M2 | Pending — fixed-task candidate benchmark and eligibility evidence |
| M3 | Pending acceptance — verify existing routing code, complete policy gates and live tier tests |
| M4 | Not started — unified executive planner/persona and objective lifecycle |
| M5 | In progress only at bootstrap level — Codex CLI smoke exists; managed create/monitor/cancel/resume controller absent |
| M6 | Partial baseline — sudo authority and credential directory exist; host tool plane, Integration Manager and remote request channel absent |
| M7 | Existing components reported in prior handoff; live schema/recovery acceptance pending |
| M8 | No persistent JARVIS service verified; current Owner Codex processes remain interactive/bootstrap tooling |
| M9 | Not started |
| M10 | Not started |
| M11 | Not started |

**Immediate critical path:** finish the M1 configuration/auth inventory; design and implement a secure persistent remote Owner-to-B.R.V.I.N. request/response channel on existing/free infrastructure; then build M5/M6 so B.R.V.I.N. can manage Codex, VM tools and GitHub/Cloudflare integrations without routine manual terminal relay.


## Approved two-tranche execution decision — 2026-12-07

Owner-selected sequence: first complete the M0–M5 tranche with one Codex CLI engineering campaign running as `brvin` inside tmux, using the existing FreeModel proxy. M0 is already complete; the campaign must finish M1, M2, M3, M4 and M5 in order, continuing independent work when an external criterion is blocked. GitHub/Cloudflare VM-side MCP/API installations, the Integration Manager and the persistent Owner remote-control channel are deferred to M6. M6–M11 begin only after the M0–M5 closure report is reviewed.

M1/M6 acceptance boundary is clarified: M1 inventories GitHub/Cloudflare/Cline/MCP material and establishes the FreeModel/Codex baseline; it does not require live GitHub/Cloudflare MCP/API onboarding or an automatic API/MCP registry watcher. Those are tested in M6 (AT-M6-08 through AT-M6-16).

Codex must use the installed 0.174.0 version's verified full-access/no-approval option after inspecting exact local help, run as `brvin`, avoid disturbing Owner processes, persist checkpoints, operate sequentially on the 1-GB VM, and never expose secrets. Genuine external credentials/OAuth/permissions/quota/model eligibility cannot be fabricated. Prepare local evidence and documentation updates during Tranche A; synchronize via GitHub once the VM-side GitHub integration is established in M6.


## Owner-directed access bootstrap update — 2026-12-07

The Owner has changed the earlier sequencing decision: **establish VM-side GitHub and Cloudflare MCP access, with the broadest required account/repository read-write permissions, before beginning the M1–M5 autonomous campaign.** This is a prerequisite/bootstrap task, not the M6 Integration Manager milestone. M6 still owns automatic manifest-based onboarding, credential lifecycle/reconciliation, the complete host-tool plane and the persistent Owner request/response channel.

### Required bootstrap

- Configure the official GitHub MCP endpoint/client under the dedicated `brvin` Codex home, using a supported OAuth or token flow that can provide the Owner's intended full repository administration capabilities.
- Configure Cloudflare's official remote API MCP endpoint `https://mcp.cloudflare.com/mcp` under the same `brvin` Codex home and complete OAuth authorization for the intended Cloudflare account and required account/zone/Workers/DNS permissions.
- Keep credentials under protected `/etc/brvin/credentials/<integration-id>/` or Codex's private OAuth credential store. Never commit, display or put secrets in prompts/logs.
- Enable Codex live web search where the configured FreeModel provider/runtime supports it; test this independently from direct shell internet connectivity. The command-line network and hosted web-search tool are separate capabilities.
- Verify actual network family support from the VM for each destination. Do not assume the VM is IPv6-only or dual-stack without `ip -4/-6 route`, DNS and `curl -4/-6` evidence. Do not assume all GitHub endpoints support IPv6 merely because GitHub's Meta API publishes IPv6 ranges.
- Inspect the existing `/home/thenewtongs/.config/git/github-relay-auth` file without showing its value; identify its consumer, relay base URL, DNS name and actual purpose before altering it.

### Cloudflare account audit performed from the connected ChatGPT Cloudflare integration

- One account and one active zone were visible: `brvin.in`.
- DNS records contained the direct `vm.brvin.in` AAAA record and existing mail/web records, but no hostname identifiable as a GitHub relay.
- Worker routes for `brvin.in` were empty.
- The only Worker custom domain returned was `brvin.in` attached to `brvin-web`.
- The Worker script inventory contained no script named `github-relay` or `github-proxy`.
- No DNS, Worker, route, secret or production resource was changed during this audit.
- This proves only what is present in the currently connected Cloudflare account/zone. It does not identify the VM-local relay configuration or prove the historic mechanism was never present elsewhere.

### Permission boundary and evidence

The connected ChatGPT GitHub integration currently reports admin/push/pull/maintain permissions for the five visible repositories: `parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub` and `testv1`. Those permissions are not inherited by the VM or Codex.

The connected Cloudflare integration identifies the Owner's Cloudflare user and can read account, zone, DNS and Worker inventories. Cloudflare's documented OAuth baseline is `user:read` and `account:read`; `whoami` does not expose effective permissions. Therefore do not claim full Cloudflare write access until the separate Codex OAuth authorization and required scope grants have been completed.

### IPv6 and GitHub relay decision

GitHub's current REST Meta documentation states that its metadata includes both IPv4 and IPv6 addresses but explicitly warns that not all GitHub features support IPv6. The VM must test the exact hosts/protocols it uses (GitHub MCP, API, git HTTPS, OAuth/device flow, raw/release downloads) before any relay change.

Do not create, delete or repoint DNS records as a guess. If tests show that one or more required GitHub endpoints are inaccessible over the VM's available address family, inspect and validate the existing relay design first. Only then implement the smallest authenticated Cloudflare Worker/custom-domain bridge required for those endpoints, with allowlisted upstream hosts, strict method/path handling, no generic open proxy, no token logging, and rollback. A Cloudflare DNS record alone is not an application-layer GitHub proxy.

### Tranche order after this update

1. Complete this one-time GitHub/Cloudflare/web-search/network access bootstrap under `brvin`.
2. Deliver the complete documentation bundle locally from `owner-memory-hub` (and verify its commit SHA).
3. Execute M1 through M5 as the previously approved single autonomous Codex campaign.
4. Only after the M0–M5 closure report, enter M6–M11.


## Account authority verification — 2026-12-07

A further read-only audit of the connected app identities confirmed:

- GitHub App installation for `ashini-x` has `repository_selection: all`; the five repositories currently listed to this connected session (`parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub`, `testv1`) each report `admin=true`, `push=true`, `pull=true` and `maintain=true`.
- Cloudflare account membership for the Owner's user reports **Super Administrator - All Privileges**, including edit permissions for Workers, DNS records, zones, account members and billing.
- The Cloudflare membership role is not the same as a Codex MCP OAuth grant. Codex must complete its own authentication and the actual scope must be verified there.
- Full Cloudflare account authority includes billing and purchasing operations. B.R.V.I.N. remains bound by the Owner's strict ₹0/month directive: do not buy, subscribe, enable paid products, allocate billable resources or create paid infrastructure.
- These checks did not modify GitHub, Cloudflare DNS, Workers, deployments, billing or VM processes.


### Additional relay/source-code inspection — 2026-12-07

A read-only scan of the deployed Worker script bundles found no dedicated Worker named `github-relay` or `github-proxy`. No route exists under the visible `brvin.in` zone, and no DNS record named for a GitHub relay was returned. The `freemodel-proxy` Worker is pinned to `https://freemodel.in`; it is not a GitHub relay.

The deployed `parmar-ai` Worker bundle does contain the application's BRVIN provider connection wizard compiled from `src/brvin/connect-wizard.ts`. That code calls `https://api.github.com` and `https://api.cloudflare.com/client/v4` directly and implements application-level GitHub App / Cloudflare OAuth connection flows, permission checks, and encrypted storage in the application's D1 database. It is a product connector, not proof of an IPv6 relay or a generic GitHub reverse proxy. The local `/home/thenewtongs/.config/git/github-relay-auth` file's consumer and relationship to this wizard remain unknown.

Do not alter the zone's DNS records or Workers based on the relay assumption. First inspect the local file structure with values redacted, identify the consuming process and configured URL, and test exact VM connectivity per address family. GitHub's own Meta API documentation warns that although it publishes IPv4 and IPv6 ranges, not all GitHub features support IPv6.

Source inspected: `ashini-x/parmar-ai/src/brvin/connect-wizard.ts` (default branch), and the current deployed `parmar-ai` Worker bundle.

## Corrected GitHub relay account topology — Owner clarification, 2026-12-07

The earlier Cloudflare audit covered only the Cloudflare account currently exposed to ChatGPT's connected Cloudflare app. The Owner has clarified that the existing Git relay is deployed in a **separate Cloudflare account named `VM Infrastructure`**, under the same email identity. That account is not currently visible to the connected Cloudflare app in this ChatGPT session. Therefore the earlier observation of no GitHub relay Worker/hostname applies only to the inspected primary account and must not be interpreted as absence of the second account's relay.

The separate account contains the Worker `github-git-relay`. The Owner supplied its deployed Worker source for review. Its stated design:
- fixed GitHub upstream origin (verify the actual deployed JavaScript string; the pasted rich-text representation displayed the origin as a Markdown link);
- repository owner allowlist restricted to `ashini-x`;
- repository path constrained to `/{owner}/{repository}.git/...`;
- private `RELAY_KEY` checked against the incoming `x-relay-key` header using constant-time comparison;
- relay key deliberately removed before forwarding;
- allows Smart HTTP discovery only for `service=git-upload-pack`, POST `/git-upload-pack`, plus HEAD/object GETs;
- rejects other methods/paths and blocks upstream redirects;
- therefore this is a private **read-only Git clone/fetch relay**, not a Git push relay, GitHub REST API proxy, GitHub OAuth endpoint, or GitHub MCP server.

**Decision:** preserve and continue using this existing relay for Git clone/fetch through its configured hostname and key. Do not modify its code, DNS, secret or route during bootstrap unless a specific connectivity test proves correction is required. Do not request or copy the relay key into ChatGPT or model prompts.

**MCP remains separate:** register the official local GitHub MCP Server under the `brvin` Codex home and use its built-in OAuth device-code flow for GitHub API/repository operations. Register Cloudflare API MCP at `https://mcp.cloudflare.com/mcp` and authorize the Cloudflare identity; then enumerate accessible account IDs and explicitly select/verify the `VM Infrastructure` account before managing resources. The same email address does not prove both Cloudflare accounts are exposed to every connected app.

**Network requirement:** test DNS, IPv4 and IPv6 separately. Preserve the relay if direct GitHub connectivity fails. The relay is a working workaround for Git transport, not a generic solution for GitHub API or MCP traffic.


Roadmap status override — final M0–M5 closeout (2026-12-08)

## Latest roadmap status — Owner-confirmed closeout (2026-12-08)

This section supersedes earlier baseline/progress tables in this file where milestone status differs.

| Milestone | Latest status |
|---|---|
| M0 | Complete |
| M1 | Complete locally |
| M2 | Qualified; dated candidate snapshot exists, current cost and multiplier verification remains |
| M3 | Implemented; prior live smoke exists; updated complexity-tier semantics require code alignment |
| M4 | Partial; live medium/major probes returned 503 using Claude Opus 5.5; actual application-orchestrator acceptance remains |
| M5 | Controlled lifecycle acceptance passed; completed-job E2E exists; live production Codex cancellation not claimed |
| M6–M11 | Not started |

Final application snapshot: /home/brvin/jarvis, branch campaign/m1-m5-20261207, commit c6087e97ab3e9063750556f667f082f877181ebd, clean worktree, 412 tests passed in 23.253 seconds. Reverify before changing code.

Owner clarification: the submitted work was performed with exact model gpt-6.2-astra and Astra is confirmed operational and high quality in Owner's actual usage. The closeout's M4 medium/major 503s were Claude Opus 5.5; Astra was filtered out before that probe batch and was not shown to fail. Context_window zero is unknown, not zero capacity or unlimited; use conservative empirical request bounds.

New routing semantics: Tier 1 = small/routine; Tier 2 = medium; Tier 3 = major/hard. Vision is an independent capability requirement at any tier. No model ID is hardcoded as the only model. Use current catalogue/account availability, verified capability, health, safe context, current multiplier, budget, task-specific quality, tool correctness, reliability and latency to choose dynamically. Astra is a strong Tier 3 candidate and may be selected for Tier 2. Select another model when medium benchmarks show it is better; dynamically fallback when Astra is unavailable/overloaded.

Next gate: verify FreeModel no-auto-recharge and current allowance, and Cloudflare billing/plan state, read-only before any new live request or billable configuration change. Then update application schema/parser/classifier/orchestrator/model selector/tests/telemetry to implement the revised three complexity tiers and independent vision capability; run bounded actual-orchestrator acceptance. Keep M0–M5 PARTIAL until criteria are met or explicitly accepted. See docs/SESSION_UPDATE_2026-12-08.md and docs/CHATGPT_HANDOFF.md.
