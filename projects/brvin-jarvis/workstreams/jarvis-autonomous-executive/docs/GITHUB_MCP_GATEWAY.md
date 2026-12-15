# B.R.V.I.N. JARVIS — GitHub MCP Gateway

**Current status (2026-12-15):** Cloudflare Worker and VM-side protected PAT are verified for the Owner Memory reader/writeback path; VM-originated PRs #32 and #34 were merged. Codex process-level MCP use remains a separate verification boundary.  
**Date:** 2026-12-07 (Asia/Kolkata)  
**Cloudflare account:** `VM Infrastructure` (`d67c35dd7e566ec41f64848aeb1895a4`)  
**GitHub identity restriction:** `ashini-x`

## 1. Purpose

Provide the `brvin` VM with a Cloudflare-hosted network path to GitHub's official remote MCP server because the VM's observed direct GitHub connectivity was failing. This gateway is a fixed-destination, authenticated Streamable HTTP proxy; it is not a generic HTTP proxy and does not replace GitHub's authentication or authorization.

The gateway exposes GitHub's official remote MCP server with the `all` toolset. The operations actually allowed are still determined by the GitHub token supplied by the VM and the rights of the authenticated `ashini-x` account.

## 2. Deployed resource

- Worker: `github-mcp-gateway`
- Account: `VM Infrastructure`
- Account ID: `d67c35dd7e566ec41f64848aeb1895a4`
- workers.dev account subdomain: `vm-infrastructure`
- Endpoint: `https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all`
- Health endpoint: `https://github-mcp-gateway.vm-infrastructure.workers.dev/healthz`
- Deployed version annotation: `v1.0.1`
- Runtime compatibility date: `2026-12-07`
- Usage model: `standard`
- Custom domains: none
- Zone routes: none
- DNS records created: none
- Worker bindings/secrets: none
- Worker observability/invocation logging: disabled
- Worker upload and workers.dev enablement: Cloudflare API returned success.

The public health route returns static service metadata only. The MCP path requires a GitHub Bearer token. No GitHub token, PAT, private key or Cloudflare API credential is stored in this Worker.

## 3. Upstream and protocol

The only upstream URL is fixed in source:

`https://api.githubcopilot.com/mcp/x/all`

Accepted incoming path:
- `/mcp/x/all`

Accepted methods:
- `POST` — MCP JSON-RPC requests.
- `GET` — MCP streamable HTTP/SSE requests.
- `DELETE` — MCP session termination.

All other paths and methods are rejected. The query string is forwarded to the fixed upstream; the client cannot choose a destination host or upstream path.

The gateway forwards only the headers needed for bearer authentication and Streamable HTTP MCP sessions (including `Authorization`, `Accept`, `Content-Type`, `Mcp-Protocol-Version`, `Mcp-Session-Id` and `Last-Event-ID`). It preserves the MCP session/protocol and relevant response headers, disables caching, strips unneeded response headers, and blocks upstream redirects.

POST bodies must use `application/json`; declared bodies larger than 2 MiB are rejected.

## 4. Authentication and account restriction

1. The VM supplies a GitHub access token as `Authorization: Bearer ...` on each MCP request.
2. Before forwarding an MCP request, the Worker calls GitHub's authenticated-user endpoint `https://api.github.com/user` using that token.
3. Only a token whose authenticated login is exactly `ashini-x` is accepted. Other accounts are rejected with HTTP 403; invalid tokens are rejected.
4. A successful identity check is cached for up to 60 seconds in volatile Worker-isolate memory using a SHA-256 fingerprint of the token. The raw token is not cached or persisted.
5. The Worker forwards the Authorization header to GitHub's fixed remote MCP endpoint. It does not store or log the token.

The Worker is public on workers.dev, but the MCP route requires a bearer token and enforces the `ashini-x` identity. Its security boundary is GitHub token possession and GitHub's own permission enforcement, not secrecy of the workers.dev URL.


## 5. VM token provisioning — accepted for Owner Memory use (2026-12-15)

The VM-side Owner Memory integration campaign independently verified the protected GitHub credential and its bounded use through the existing gateway.

- Credential path: /etc/brvin/credentials/github/GITHUB_PAT_TOKEN.
- Protected file ownership and mode verified in the VM session: root:brvin, 0440; the brvin user could read it.
- The token value was never printed, copied into ChatGPT, committed or logged.
- The replacement fine-grained token was documented with Contents read/write, Pull requests read/write and Metadata read-only for the required ashini-x repository operations.
- The gateway authenticated the VM client as ashini-x and returned 116 MCP tools.
- The VM-originated writeback and subsequent PR publication in PRs #32 and #34 provide the actual write authorization evidence.

Do not infer that every GitHub API operation or every Codex process has the same effective permissions. Recheck the live identity and exact operation when needed. Never broaden permissions automatically.

The December 7 instructions to create/import a PAT were deployment-time instructions and are historical; they are superseded for the Owner Memory VM reader/writer path by the December 15 acceptance record.

## 6. Codex configuration

Official GitHub Codex installation guidance documents the hosted remote MCP server at `https://api.githubcopilot.com/mcp/`, PAT authentication using `bearer_token_env_var`, and the Codex CLI command `codex mcp add ... --bearer-token-env-var`.

For this gateway, the corresponding Codex server configuration is:

```toml
[mcp_servers.github]
url = "https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all"
bearer_token_env_var = "GITHUB_PAT_TOKEN"
```

The PAT must be injected into the `brvin` Codex process through the protected credential mechanism. Do not hardcode it in `config.toml`, the command line, the repository, or shell history. Configure and test in the `brvin` Codex home only; preserve the Owner's existing Codex/Cline setup and sessions.

## 7. Relationship to existing Git relay

The existing `github-git-relay` Worker remains unchanged. It is a separate, private Git Smart HTTP relay restricted to read-only clone/fetch operations for `ashini-x`. It still does not support `git push`, GitHub REST API, or MCP.

The new `github-mcp-gateway` is a distinct Worker for GitHub's remote MCP server. Repository operations exposed by GitHub MCP can create and update GitHub-side objects (subject to PAT permissions), but the new Worker does not turn the existing Git Smart HTTP relay into a push relay.


## 8. VM-side verification and accepted scope

### Accepted VM-side Owner Memory path — 2026-12-15

- The VM ran as Linux user brvin on cline-dev-vm, in /home/brvin/jarvis.
- The protected GitHub credential was readable by brvin without exposing its value.
- The existing stateful MCP client authenticated as ashini-x and discovered 116 tools.
- The live Owner Memory refresh used pinned main snapshot b7bd9baca615a90eea754f7cf8b560c674bd7d0f, validated 11 Git objects and 8 active documents, and used remote-by-default memory with verified last-known-good fallback; the accepted cache freshness was stale=false.
- Focused writer tests: 17 passed. Full regression suite: 435 passed in 24.454 seconds.
- Compilation and git diff --check passed.
- The VM writeback CLI exited 0 and made exactly one writeback attempt.
- PR #32 was merged into main at 2026-12-15T15:21:56Z; merge commit 200ac9bc4bb3fc604b91e107b40388f499271abb.
- PR #34 was merged into main at 2026-12-15T16:27:47Z; merge commit 122ec292e15a7f0603872ca8807b379a8d467d5b.
- PR #34 manifest validation passed on exact head 3a12281d5cc0c888a92c07872d32a88865872af3, workflow run 49585580885, check 152688539609.

### Scope boundary

This acceptance proves the VM-side Owner Memory Phase 2–5 read/write and guarded PR publication path. It does not, by itself, prove that every Codex process inherited the PAT, that the complete JARVIS daemon has deployed the documented circuit breaker, or that all GitHub toolsets are authorized. Verify those separately when those capabilities are introduced.

The December 7 pending checklist in the deployment history is historical. It is superseded only for the exact VM Owner Memory read/write path described above. The separate Codex runtime registration and process-environment checks must not be inferred from the Python writer's success.

### ChatGPT-connected GitHub identity boundary

The ChatGPT-connected GitHub integration is a separate authentication path from the VM PAT and Cloudflare MCP gateway. Even where both authenticate as ashini-x, a ChatGPT connector write is not VM-originated evidence. The reverse is also true. Record which path performed each operation.

## 9. Cost and change boundary

The deployment created one standard Cloudflare Worker script and enabled its existing account workers.dev subdomain. No new VM, zone, custom domain, DNS record, Workers route, Cloudflare product subscription, GitHub App, paid API plan or billing add-on was created. The account's applicable Workers plan/usage quota still governs request charges; monitor usage and stop if the account is not within the intended zero-cost allowance.

Do not modify or delete the existing `github-git-relay`. Do not expose, print, log or copy any PAT or relay secret into documentation.


## 10. Billing verification gate — unresolved

A read-only billing audit was attempted against the **VM Infrastructure** account. The connected Cloudflare OAuth credential can administer Workers and the account membership is Super Administrator, but the current OAuth grant does not include the separate **Billing Read** scope. Cloudflare returned HTTP 403 for billing profile, subscriptions and billing usage. No billing or subscription write operation was attempted.

The newly deployed Worker API metadata reports `usage_model: standard`. The pre-existing `github-git-relay` was also observed with `usage_model: standard` before this deployment. Cloudflare's current pricing documentation says the Workers Paid plan starts at **$5 USD/month** and that the Standard usage model is available to Workers Paid accounts. The connector cannot currently verify whether VM Infrastructure is on Workers Free or Workers Paid.

**Therefore zero-cost status is NOT verified.** No subscription, paid add-on, custom domain, zone or other purchase was created by the deployment call, but account-level plan costs cannot be ruled out. Before enabling routine traffic, obtain the Billing Read OAuth scope or inspect Workers & Pages > Usage Model and account billing directly. Confirm that the account is on Workers Free if the strict ₹0/month requirement remains. Do not upgrade, subscribe, or buy anything to complete this check.

Cloudflare references: https://developers.cloudflare.com/workers/platform/pricing/ and https://developers.cloudflare.com/workers/platform/limits/.


## VM PAT and Codex MCP registration — 2026-12-07

Owner reports that the GitHub PAT was entered through the hidden-input prompt and the installer printed **GitHub credential installed securely**. Then `codex mcp add github --url https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all --bearer-token-env-var GITHUB_PAT_TOKEN` ran as `brvin` and Codex printed **Added global MCP server 'github'**.

This confirms the credential installation command and global MCP registration completed; it does not yet prove final file permissions, env injection into a running Codex process, gateway health/authentication, MCP initialize/tool listing or GitHub repository access. `bearer_token_env_var` reads the variable from Codex's process environment. Launch a separate fresh `brvin` verification process with that variable read from the protected credential file; do not restart or kill existing Owner/B.R.V.I.N. sessions. Proceed with unauthenticated endpoint rejection, authenticated GitHub `ashini-x` identity validation, MCP initialize/tool discovery and one bounded read-only repository call.


## VM preflight result — GitHub MCP Gateway (Owner output, 2026-12-07)

The Owner ran the first tests from cline-dev-vm:
- IPv6 health GET to the new Worker returned HTTP 200 and expected service metadata.
- Unauthenticated MCP request returned HTTP 401.
- PAT file is /etc/brvin/credentials/github/GITHUB_PAT_TOKEN, root:brvin, mode 0440, 94 bytes; brvin can read it. The PAT value was not printed.
- Codex mcp list under the brvin Codex home shows cloudflare enabled with OAuth and github enabled with Bearer Token Env Var GITHUB_PAT_TOKEN at the gateway URL.
- tmux ls reported no sessions; existing codex app-server daemons PID 128713 and 128793 remain with PPID 1. Do not terminate them or assume they inherited the new PAT.

This proves gateway reachability, unauthenticated rejection, file read access and Codex server registration. It does not yet prove authenticated GitHub MCP initialization, token identity, tool discovery or repository access. Next use a new isolated tmux/Codex process with the PAT read from the protected file and injected into its environment, then perform identity and read-only repository checks. Do not perform GitHub writes at this stage.


## 11. Current automation reference

The operational workflow, error classification, MCP client sequence, retry/stop rules, PR validation and read/write examples are maintained in:

- docs/GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md
- docs/AUTONOMOUS_EXECUTION_AND_AUTHORITY.md
- memory/operating-architecture.md

The workstream manifest includes these as active files so JARVIS can load them during task bootstrap. Read them before rebuilding or changing the existing integration.

<!-- BRVIN-VM-NATIVE-MCP-CONTRACT-20261215 -->

## Verified Python client boundary — 2026-12-15 18:01 UTC

The VM's existing `GatewayMCPClient` is the stateful MCP client. The
Cloudflare Worker forwards authentication, protocol and session headers;
it does not define the Python wrapper's return types or local tool registry.

The verified Python behavior is:

- `initialize()` is synchronous.
- `list_tools()` paginates `tools/list`, stores tool definitions in
  `self._tools`, and returns a dictionary keyed by each tool's name.
- `call_tool()` is synchronous, sends `tools/call`, and returns a dictionary.
- Tool errors are raised by the existing client as
  `OwnerMemoryWritebackError` with bounded credential-redacted details.
- The existing Owner Memory `_extract_file()` parser handles the GitHub
  MCP resource block and returns the file content and blob SHA.

Do not treat `list_tools()` as a list or as an object containing a `tools`
array. Keep the gateway's header-forwarding responsibility separate from
the Python client's initialization, discovery, invocation and parsing.

For the verified VM-side usage, retain the existing protected credential,
gateway, client and parser. Do not recreate the PAT or redeploy the Worker.

## 13. PR #36 VM-native protocol/client acceptance — 2026-12-15

The end-to-end VM publication in PR #36 independently confirmed that the existing gateway and Python client work together for a complete documentation update, validation and merge.

- VM identity: brvin on cline-dev-vm, workspace /home/brvin/jarvis.
- Protected credential remained at /etc/brvin/credentials/github/GITHUB_PAT_TOKEN; its value was never exposed.
- VM MCP identity: ashini-x.
- Live tool discovery returned 154 tools on this run. Earlier December 15 verification returned 116; the count is dynamic and must not be hardcoded.
- The client is synchronous: initialize() -> list_tools() -> call_tool().
- list_tools() returns the name-keyed dictionary and populates self._tools.
- _extract_file() handles the actual MCP resource block and yields content plus Git blob SHA.
- PR #36 head 19e5ebd12a84a84a855f6f7b7a511a6dedc41bb4 passed workflow run 49609760877 and was merged at 2026-12-15T18:13:30Z.
- Merge commit: 7e003845c3c2755617e69b7fb09a44a77813e3fa.
- Post-merge readback verified both changed files from main.

This is VM-originated evidence supplied by the Owner's VM execution output and independently matched to GitHub's PR, workflow and merge records. It is separate from any ChatGPT-connected GitHub operation.

The one-command automation is specified in docs/VM_ONE_COMMAND_GITHUB_ROUNDTRIP.md, but a durable generic runner is not yet installed or accepted. Do not treat the current closeout CLI as a generic multi-file auto-merge tool.
