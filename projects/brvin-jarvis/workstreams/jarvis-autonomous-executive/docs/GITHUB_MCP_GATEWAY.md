# B.R.V.I.N. JARVIS — GitHub MCP Gateway

**Status:** Cloudflare Worker deployed; VM-side PAT provisioning and Codex connection pending.  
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

## 5. Token provisioning — pending

The Owner must create a GitHub fine-grained Personal Access Token for the `ashini-x` personal account, with repository access limited to the intended repositories (select all repositories only if that is the intended scope). Store the token on the VM only; never paste it into ChatGPT, GitHub source, Cloudflare source, a prompt, or a log.

For broad repository engineering operations, select the relevant repository permissions required by the intended toolsets. At minimum, review:
- Metadata: read-only (GitHub requires this for repository access).
- Contents: read/write.
- Issues: read/write.
- Pull requests: read/write.
- Actions: read/write.
- Workflows: read/write, where the UI exposes it separately.
- Checks and commit statuses: read/write where required.
- Discussions and Projects: read/write only if those features are needed.
- Repository administration: grant read/write only if B.R.V.I.N. is intentionally allowed to change repository settings.

The remote server exposes all toolsets, but a token does not automatically gain every permission. GitHub enforces the token's actual permissions and account policies on every operation. Organization-level or account-level features may require separate authorization; do not claim them from repository permissions alone.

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

## 8. Verification and remaining acceptance

**Verified from Cloudflare API:**
- Correct `VM Infrastructure` account is visible to the ChatGPT Cloudflare connector.
- Owner membership is accepted and reports `Super Administrator - All Privileges`.
- New Worker upload succeeded.
- workers.dev is enabled; preview URLs are disabled.
- Worker has no secret bindings, no custom domains and no DNS/zone routes.
- Observability is disabled.
- Existing `github-git-relay` source, settings and `RELAY_KEY` binding were not changed.

**Still pending:**
- Create the fine-grained PAT in GitHub.
- Import it through a hidden-input flow into protected VM credential storage under `/etc/brvin/credentials/github/`.
- Configure the `github` MCP server in `/home/brvin/.codex/config.toml` with the environment-variable reference.
- Launch/restart only the appropriate B.R.V.I.N. Codex process with `GITHUB_PAT_TOKEN` injected; do not disrupt the Owner's processes or duplicate a live campaign.
- From the VM, verify DNS/TLS to the workers.dev gateway, `GET /healthz`, unauthenticated MCP rejection, successful identity verification, MCP `initialize`, tool listing and one bounded read-only repository operation.
- Then verify a controlled write to a disposable branch/test issue only when the Owner has explicitly selected the test operation.
- Record actual available toolsets and effective permission boundaries; do not infer full account administration from successful MCP initialization.

No VM-side test has yet been run against this new endpoint. Cloudflare API deployment success is not the same as end-to-end VM connectivity or GitHub authentication success.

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
