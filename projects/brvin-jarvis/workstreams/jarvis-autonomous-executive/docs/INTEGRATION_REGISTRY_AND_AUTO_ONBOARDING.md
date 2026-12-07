# B.R.V.I.N. JARVIS — Integration Registry and Automatic Credential Onboarding

**Decision status:** Accepted Owner requirement — 2026-12-07 (Asia/Kolkata)  
**Implementation status:** Design documented; registry, importer and watcher not yet implemented.  
**VM administrator:** `brvin` (UID 1004; passwordless unrestricted sudo verified)  
**Human Owner:** `thenewtongs` (UID 1003; existing passwordless sudo preserved)

## 1. Purpose and binding requirement

B.R.V.I.N. must automatically inherit and use current and future MCP integrations, API connections, provider credentials and VM-resident operational credentials from a standard VM location, without routine Owner approval.

This is a permanent platform capability, not a one-time copy of today's FreeModel key.

The intended workflow is:

1. Existing credentials and integration configurations are discovered and imported from the current VM locations.
2. They are normalized into one canonical B.R.V.I.N. integration/credential registry.
3. A future API or MCP integration is added by placing its manifest/configuration and referenced credential files in that registry (or by using B.R.V.I.N.'s own integration-management tool, which writes the same format).
4. B.R.V.I.N. automatically detects the change, validates the manifest, resolves credential references, authenticates/connects, discovers or registers available tools, and makes the integration available.
5. Credential rotation, replacement, revocation or configuration changes automatically refresh the affected integration.
6. No Owner prompt or approval is required for this ordinary integration onboarding.

The Owner should never have to manually copy a token into a prompt, restart several unrelated processes, or approve routine connector setup. B.R.V.I.N. owns the integration lifecycle.

## 2. Canonical registry layout

Use one authoritative system-level location, outside either user's home:

```text
/etc/brvin/
  integrations.d/
    <integration-id>.json
  credentials/
    <integration-id>/
      <credential-name>
  schemas/
    integration-v1.schema.json
  trust/
    ca-bundles/
```

### 2.1 Configuration manifests

- `/etc/brvin/integrations.d/` contains one versioned JSON manifest per integration.
- A manifest describes the connector; it contains credential references, never literal credential values.
- `integration-id` is stable, unique, lowercase and filesystem-safe.
- Manifests declare whether the integration is `api` or `mcp`, its adapter/transport, endpoint or executable, version/dependency information, auth mechanism, referenced credentials, exposed tool capability metadata, health check and reload behavior.
- The manifest schema is versioned. Invalid or unknown schema versions are rejected and reported with a reason; they do not trigger an Owner approval request.

### 2.2 Credential files

- `/etc/brvin/credentials/<integration-id>/<credential-name>` stores the actual secret value as file content.
- Credential values never appear in a manifest, Git repository, chat, model prompt, terminal output or normal log.
- The directory tree and files are root-owned, not world-readable, and readable by the B.R.V.I.N. service only through the selected protected delivery mechanism.
- Recommended baseline: root-owned directories with restrictive mode (for example `0750`) and root-owned credential files with no world permissions (for example `0640` with the `brvin` service group only where direct file access is required). Final modes must be validated against the deployed service design.
- A manifest references a secret by logical ID, for example `credentials/example-api/API_TOKEN`; the reference is not the secret.
- Symlinks, path traversal and credential references escaping the canonical credential root are rejected.
- Credentials are never copied into the documentation repository or source-code repository.

### 2.3 Example manifest shapes (illustrative; no real credentials)

API integration:

```json
{
  "schema_version": 1,
  "id": "example-api",
  "kind": "api",
  "adapter": "openapi",
  "base_url": "https://api.example.invalid",
  "openapi_spec": "/etc/brvin/integrations.d/specs/example-api.json",
  "auth": {
    "type": "bearer",
    "credential_ref": "example-api/API_TOKEN"
  },
  "enabled": true,
  "reload": "on-change"
}
```

MCP integration:

```json
{
  "schema_version": 1,
  "id": "example-mcp",
  "kind": "mcp",
  "transport": "stdio",
  "command": "/usr/bin/node",
  "args": ["/opt/brvin/mcp/example-server/index.js"],
  "environment": {
    "SERVICE_TOKEN": {
      "credential_ref": "example-mcp/SERVICE_TOKEN"
    }
  },
  "enabled": true,
  "tool_discovery": "protocol",
  "reload": "on-change"
}
```

These are schema illustrations only. Real manifests must use verified commands, endpoints, supported transports, pinned dependencies and actual authentication conventions.

## 3. Integration manager and automatic discovery

A lightweight B.R.V.I.N. Integration Manager runs as part of the persistent runtime or as a small supervised component.

It must:

1. Scan `integrations.d` at startup.
2. Watch the canonical integration and credential directories for changes (filesystem event watcher, with a periodic reconciliation scan so missed events are recovered).
3. Validate each manifest against the versioned schema.
4. Resolve every referenced credential from the canonical credential store or an explicitly registered legacy source.
5. Validate endpoint, command/transport, dependency availability, credential presence and declared capabilities.
6. Authenticate or connect using the credential through the connector's supported mechanism.
7. For MCP, negotiate the declared transport/protocol and discover the server's available tools and schemas.
8. For APIs, load the declared adapter/OpenAPI operations or a tested native adapter, validate its operation schemas, and register the available actions.
9. Add successful tools/connections to B.R.V.I.N.'s live tool registry and project/session capability map.
10. Record health, version/config digest, authentication outcome, discovered tool names and last successful refresh—never secret values.
11. Reconnect/reload only the affected integration when its manifest or credential changes.
12. On credential removal/revocation, disable the affected connection and remove its tools from the active registry.
13. Reconcile actual running connector processes with registry state after service restart or VM reboot.

The manager must be idempotent: repeated scans do not launch duplicate servers, duplicate tools or duplicate jobs.

## 4. No-approval onboarding behavior

A valid integration manifest plus its referenced credential files are the standing configuration needed for onboarding. B.R.V.I.N. automatically validates, connects and registers the integration.

- No routine Owner approval is required to add or update a local API/MCP integration.
- No routine Owner approval is required to use the integration's declared tools.
- No routine Owner approval is required to rotate or replace a local credential when a valid replacement is available.
- B.R.V.I.N. may install an integration's pinned dependencies and start its MCP process using the existing VM and available package/network configuration, subject to the no-additional-paid-infrastructure rule.
- If a required credential, endpoint, package, permission or manifest field is missing/invalid, the integration is marked with a precise technical state (for example `MISSING_CREDENTIAL`, `INVALID_MANIFEST`, `AUTH_FAILED`, `DEPENDENCY_UNAVAILABLE` or `CONNECT_FAILED`). B.R.V.I.N. attempts autonomous diagnosis/recovery and reports the blocker if it cannot resolve it; it does not ask for routine approval.
- The existing zero-additional-infrastructure-cost constraint remains in force. Automatic integration onboarding must not create a paid service, paid subscription or additional VM.

## 5. API keys are not, by themselves, MCP integrations

An API credential tells a client how to authenticate; it does not necessarily describe the API's endpoint, request schema, operations or intended use. Likewise, an MCP token alone does not identify the MCP server command/URL, transport or tools.

Therefore the automatic unit of onboarding is an **integration manifest plus credential references**, not an unlabelled secret file.

The system must support:
- Prebuilt adapters for common API providers.
- OpenAPI-described APIs where a valid specification is available.
- MCP stdio and supported remote transports, with server command/URL and authentication mapping.
- Existing Codex/CLI provider configurations and known MCP configuration formats through import adapters.
- A simple management interface/tool through which B.R.V.I.N. can create/update the manifest and securely write the credential file itself.

If a user places an arbitrary, unlabelled token in an unrelated directory, the system cannot reliably infer the provider, endpoint, scopes, transport or intended tool semantics. Such a file is not silently executed or guessed. The canonical registry provides the one predictable location and schema that enables reliable automatic inheritance. Known legacy locations are scanned/imported during initial migration.

## 6. Existing credential and integration migration

The initial importer must inspect the whole VM for existing operational integration material, including (not limited to):

- `/home/thenewtongs/.codex/auth.json` and `/home/thenewtongs/.codex/config.toml`.
- `/home/thenewtongs/.cline/data/settings/providers.json` and all Cline MCP server settings/configuration files.
- Existing shell, tmux, process and service environments.
- Existing FreeModel provider configuration and `FREEMODEL_API_KEY` source.
- Cloudflare Wrangler configuration/authentication and any existing deployment tokens.
- GitHub MCP configuration, tokens, deploy keys and SSH material where present.
- Google Cloud/gcloud authentication and application credentials where present.
- Application `.env`/secret files, database/service credentials and local certificates/CA bundles.
- Any other VM-resident API/MCP credentials and integration configuration, regardless of which Linux account owns them.

### 6.1 Known results from the Owner-provided 2026-12-07 read-only audit

The audit established the following without exposing secret values:

| Item | Observed result | Migration status |
|---|---|---|
| Codex auth candidate | `/home/thenewtongs/.codex/auth.json`, 4,038 bytes, mode `0600`, Owner-owned | Not imported |
| Codex configuration | `/home/thenewtongs/.codex/config.toml`, 494 bytes, mode `0600`, Owner-owned | Not imported |
| Cline provider configuration | `/home/thenewtongs/.cline/data/settings/providers.json`, 295 bytes | Not imported |
| Cline extra CA bundle | `/home/thenewtongs/.cline/cli-node-extra-ca-certs.pem`, 502,293 bytes, mode `0600` | Trust bundle to assess/copy if required |
| FreeModel key in running environment | `FREEMODEL_API_KEY` appeared in Codex PIDs 98957 and 99039; not in PID 92083 | Source matched both live values in memory; imported to `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`; `brvin` read test passed; original source preserved |
| Owner shell profile | No `FREEMODEL_API_KEY` variable name found in the inspected `.bashrc`, `.profile` or `/etc/environment` | Key is not sourced from those inspected files; investigate the application/launcher bootstrap that reads `freemodel.env` |
| Direct access from `brvin` | Not directly readable for Owner `.codex`, `.cline`, `.ssh` and application workspace paths | Expected permissions; use privileged import |
| Current tools | Codex and Wrangler paths found; `gh` and `cloudflared` were not found on the inspected PATH; `gcloud` and SSH were present | Verify actual auth sources/configs |

Do not assume `auth.json` is a simple API key; inspect its JSON structure with all values redacted and use Codex's supported authentication/configuration mechanism. The Owner-provided source-file check found `/home/thenewtongs/.config/brvin/freemodel.env`; its value matched the live Codex process environments for PIDs 98957 and 99039 in memory. The key was imported into the canonical credential path, the `brvin` read test passed, and the original source was preserved. The tmux session and global tmux environments had reported the key absent. Process ancestry showed PID 99039 under a shell in the tmux server tree, while PID 98957 had PPID 1 in a user systemd session.

The previous inventory searched selected credential filenames and directories; it did not prove that every MCP configuration file or every credential source on the VM had been found. Continue a filename-only scan of relevant application, Cline, Codex and service configuration roots.

### 6.2 Safe import sequence

1. Discover candidate sources and record paths, owners, modes, format and consumer names; never emit values.
2. Parse supported formats into a redacted structural representation (JSON keys, TOML keys/tables, environment variable names).
3. Resolve each credential's provider, purpose, scope and current consumer.
4. Back up source files with restrictive permissions.
5. Create normalized manifest and credential entries in the canonical registry.
6. Deliver credentials to the `brvin` runtime using the supported file/credential mechanism.
7. Run an authenticated, non-destructive health check and a bounded real tool/API call.
8. Confirm logs, events, exceptions and model context contain no secret values.
9. Only after successful verification may an old credential source be retired; preserve a rollback path and do not delete the sole working copy prematurely.

## 7. Credential delivery and hot reload

- The B.R.V.I.N. service runs as `brvin`; the integration registry is managed under root control.
- Prefer systemd `LoadCredentialEncrypted=` or `LoadCredential=` for stable service credentials where the installed Ubuntu/systemd version supports the required behavior.
- A connector process receives only the specific credential references it needs. Never pass every credential to every MCP server or API adapter.
- Where a connector needs an environment variable, the runtime injects it directly into that child process without logging the value. Prefer file-based credential delivery where supported.
- The main executive model receives tool descriptions and call results, not raw API keys or authorization headers.
- New credential or manifest changes trigger validation and targeted reload/restart of the affected connector; unrelated B.R.V.I.N. sessions and connectors should continue.
- For systemd credentials that are snapshotted at service activation, the manager must restart/re-exec only the relevant supervised integration/service so the updated credential is loaded. It must not claim hot reload if the process still holds the old secret.
- Credential rotation follows: stage new secret -> validate -> reconnect/authenticate -> confirm tool health -> switch active reference -> retire old secret if safe.
- Revocation follows: disable connector -> remove tools -> terminate managed MCP child -> record result.

## 8. Audit and observability

Every integration lifecycle event records:
- Integration ID and kind (API/MCP).
- Manifest version and non-secret config digest.
- Event type (discovered, validated, connected, authenticated, tool list changed, updated, rotated, failed, disabled).
- Timestamp, process identity and exit/status result.
- Credential reference ID and a non-reversible version/fingerprint where useful; never the secret.
- Discovered tool names and schemas/version hashes.
- Health-check outcome and redacted error classification.

Do not log:
- API key/token/password/private-key contents.
- Authorization headers or signed request material.
- Raw `auth.json` contents.
- Full child-process environment.
- Unredacted command arguments if a connector places credentials in them.

## 9. Acceptance tests

The integration registry is not complete until the following tests pass on the actual VM:

- **AT-IR-01 — Initial import:** current Codex auth/config, Cline provider configuration, FreeModel key source and existing MCP/API configurations are inventoried and imported; source copies remain recoverable.
- **AT-IR-02 — Owner-home source:** B.R.V.I.N. can securely import a credential from the existing `thenewtongs` home without exposing its value.
- **AT-IR-03 — API auto-onboarding:** add a test API manifest and test credential to the canonical locations; B.R.V.I.N. discovers, authenticates and registers the adapter without an Owner prompt.
- **AT-IR-04 — MCP auto-onboarding:** add a test MCP manifest and test credential; B.R.V.I.N. starts/connects, negotiates protocol, discovers tools and registers them without an Owner prompt.
- **AT-IR-05 — Credential rotation:** replace a test credential; only the affected integration reloads and re-authenticates successfully.
- **AT-IR-06 — Revocation/removal:** remove/disable an integration; its tools disappear and managed child processes stop.
- **AT-IR-07 — Reconciliation:** restart the service or VM; registry state is rediscovered and valid connectors restored without duplicates.
- **AT-IR-08 — Missing/invalid config:** invalid manifests and missing credentials produce actionable technical status, not Owner approval prompts.
- **AT-IR-09 — Secret isolation:** no secret appears in logs, terminal output, model prompts, task journal, telemetry or Git repositories.
- **AT-IR-10 — Cost constraint:** onboarding does not create paid infrastructure, paid subscription or a new VM.
- **AT-IR-11 — Current provider continuity:** Codex and native B.R.V.I.N. provider calls succeed using the imported FreeModel credential without relying on a manually opened Owner shell.

## 10. Current implementation status and next action

- `brvin` Linux account: created and verified as UID/GID 1004.
- `brvin` passwordless unrestricted sudo: installed and verified; `sudo -n id -u` returned `0`.
- `thenewtongs` Owner account and passwordless sudo: preserved and verified.
- Base `/etc/brvin/` and credential directories, including `credentials/freemodel/`, now exist with `root:brvin` ownership and mode `0750`. The FreeModel credential file exists as `root:brvin`, mode `0440`.
- FreeModel source `/home/thenewtongs/.config/brvin/freemodel.env` was compared in memory with live Codex PIDs `98957` and `99039`; both matched. The key was imported successfully, `brvin` read access passed, and the original source was preserved unchanged.
- A live authenticated request made as `brvin` has **not yet** been demonstrated.
- Codex auth/config and Cline provider/MCP configuration have not yet been fully inspected/imported.
- Integration manifest schema, Integration Manager, watcher, automatic API/MCP discovery, registration, rotation/revocation and restart reconciliation are not implemented.
- B.R.V.I.N. runtime and managed Codex migration: pending.

**Next engineering action:** run a bounded authenticated FreeModel `GET /v1/models` request as `brvin` using the canonical credential file. Then finish the redacted Codex/Cline/MCP inventory and configuration migration, and implement the manifest/schema/manager and automatic onboarding. Do not remove the Owner source, interrupt the existing Codex processes, or migrate the live runtime until backup-backed acceptance succeeds.


## 11. GitHub remote MCP gateway — deployed, VM authentication pending

A dedicated Cloudflare Worker has been deployed in the Owner-verified **VM Infrastructure** account to front GitHub's official hosted remote MCP server and avoid requiring direct VM egress to GitHub.

**Worker:** github-mcp-gateway (version annotation v1.0.1).  
**URL:** https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all  
**Health:** https://github-mcp-gateway.vm-infrastructure.workers.dev/healthz  
**Upstream:** https://api.githubcopilot.com/mcp/x/all (all toolsets).

The Worker accepts only the exact MCP path and Streamable HTTP methods GET/POST/DELETE, requires a caller-supplied Bearer token, verifies the token's GitHub login through api.github.com/user and allows only ashini-x. It forwards to the fixed upstream, blocks redirects, disables caching and observability, and stores no PAT or other secret. Identity verification is cached for no more than 60 seconds using a SHA-256 fingerprint in volatile isolate memory. No secrets, custom domains, zone routes or DNS records were added.

The PAT is deliberately not stored in Cloudflare. The Owner must create a fine-grained PAT scoped to the intended ashini-x repositories/permissions, import it to protected VM storage under /etc/brvin/credentials/github/ using hidden input, and expose it to Codex only as GITHUB_PAT_TOKEN through the credential delivery mechanism. Codex configuration uses bearer_token_env_var = GITHUB_PAT_TOKEN and the gateway URL. No token may be pasted into ChatGPT, committed, hardcoded in TOML or emitted in shell history/logs.

**Acceptance still pending:** VM DNS/TLS/health probe, missing-token rejection, valid token identity check, MCP initialize and tool-list discovery, bounded read-only repository call, and later a deliberately selected test write. Cloudflare API confirms the upload and workers.dev enablement; no VM-side request has yet tested the endpoint. The existing github-git-relay remains read-only and unchanged.

Full implementation record: docs/GITHUB_MCP_GATEWAY.md.
