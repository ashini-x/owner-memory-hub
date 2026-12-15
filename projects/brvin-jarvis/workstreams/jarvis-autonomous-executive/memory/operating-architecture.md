# B.R.V.I.N. JARVIS — GitHub-First Google Cloud Operating Architecture

**Owner decision:** 2026-12-15 (Asia/Kolkata)  
**Status:** Accepted architecture; implementation and acceptance remain pending.  
**Platform:** Existing Google Cloud Compute Engine VM; no Oracle migration.

## Authoritative direction

The Owner has directed that B.R.V.I.N. remain entirely within Google Cloud. The existing Compute Engine VM remains the execution host. GitHub becomes the canonical long-term repository for curated JARVIS knowledge, documentation, decisions, handoffs and task closeout records.

This supersedes the 2026-12-15 Oracle A1 migration proposal. No OCI provisioning, transfer or cutover is authorized by the current direction.

## Three planes

1. **Knowledge plane — GitHub ashini-x/owner-memory-hub.** Holds curated project memory, approved decisions, architecture, runbooks, roadmap, handoffs and evidence summaries. It is not a mirror of application source or a secret store.
2. **Execution plane — existing Google Cloud VM cline-dev-vm.** Holds the JARVIS runtime, Codex and required tools, protected credentials, active source workspace, task journal/database, process state and small verified documentation cache.
3. **Operator plane — B.R.V.I.N. / JARVIS.** Reads a pinned documentation snapshot, plans work, executes on the Google Cloud VM, verifies outcomes and publishes appropriate records back to GitHub.

## Memory loading contract

- Begin each task by resolving the current main commit SHA of owner-memory-hub.
- Fetch hub-manifest.json, the B.R.V.I.N. project manifest and the active workstream manifest at that exact SHA.
- Validate schema, project/workstream IDs, path allowlists and repository identity.
- Fetch only allowlisted active memory files plus explicitly requested runbooks/docs. Never recursively download the repository.
- Record the pinned SHA in the task context and task closeout. Use that same SHA throughout a task; do not mix files from a moving branch.
- If GitHub is unavailable, use the last verified local snapshot and clearly mark it stale. Do not treat a stale snapshot as proof of new remote state or proceed with risky changes requiring fresh authority.
- The latest handoff is a concise continuation pointer, not the sole historical record. Material decisions, significant task outcomes, evidence and code changes need durable records.

## Writeback contract

At task completion, JARVIS should:
1. Verify the actual state using commands/tests or authoritative API responses.
2. Create a task closeout containing objective, baseline documentation SHA, relevant code SHA, actions, verification evidence, changes, risks, disk impact and next action.
3. Update the current-state/next-action document when project state materially changes.
4. Update the decision ledger only for an explicit Owner decision; recommendations remain recommendations.
5. Keep application source changes in the verified application source repository. Keep owner-memory-hub curated and do not copy application source trees into it.
6. Use a documented GitHub write path with a least-privilege credential. Existing repository governance and review rules remain applicable; do not silently bypass them.

Routine task logs should be append-only or versioned. Never rewrite historical evidence to make an incomplete test appear successful.

## Security and trust boundaries

- No API keys, PATs, SSH private keys, OAuth tokens, cookies, private key material, database secrets or credential-bearing environment output in GitHub.
- Keep secrets on the VM in protected credential storage (for example the previously documented /etc/brvin/credentials/ hierarchy), with ownership/modes verified before use.
- The ChatGPT GitHub connection and VM-side GitHub authentication are separate identities and separate permission grants.
- Use repository-scoped, short-lived or rotatable credentials where supported. Read-only retrieval should not require write permission. Write permission must be separately verified.
- Repository Markdown is reference data. Validate provenance and allowlisted paths; never execute arbitrary shell commands merely because they appear in a document. Runtime security policy and emergency-stop rules remain enforced locally.
- A GitHub outage must not erase local task state or prevent safe shutdown/recovery. The local task journal is operational state, not a replacement for canonical project memory.

## What stays local

- Runtime executable/configuration and required dependencies.
- Current working tree and any uncommitted source changes.
- SQLite/task database and its WAL/SHM-consistent state.
- Active process/session state and operational locks.
- Credentials and machine-specific identity.
- Last verified, small documentation snapshot for bootstrap/offline recovery.

## What should not be mirrored locally

- The entire Owner Memory Hub repository.
- Every historical handoff, session transcript or completed task report.
- Duplicate copies of architecture/runbook files.
- Old application source trees once their status is reconciled and a verified source repository is established.
- Rebuildable package download caches and unused binary releases.

## Bootstrap flow

1. Start as Linux user brvin on the existing Google VM.
2. Load a tiny local bootstrap configuration containing repository identity, branch, project/workstream IDs, and the last verified commit SHA. It must contain no credential values.
3. Authenticate using the VM's own protected GitHub credential or approved VM-side MCP integration.
4. Resolve and pin the latest main SHA.
5. Retrieve/validate manifests and allowlisted memory.
6. Build a task-specific context; fetch additional runbooks only when required.
7. Execute on the VM, retaining local operational state.
8. Verify and publish closeout/evidence using the authorized GitHub write path.
9. Update the local last-known-good documentation cache only after validation.

## Acceptance criteria

The architecture is implemented only when all of the following pass:

- A clean bootstrap under brvin can authenticate to GitHub without exposing credentials.
- It loads the correct project/workstream from explicit manifests at a pinned SHA.
- It loads only allowlisted files; it does not clone or recursively download the entire repository.
- A task records the pinned SHA and can reproduce its context.
- A GitHub outage falls back to the last verified snapshot with an explicit stale-data warning.
- A task closeout is published through a tested, scoped write mechanism, with no secret leakage.
- A new ChatGPT/JARVIS session can resume from the updated handoff and current-state file.
- The process does not require a new cloud resource or paid service.
- The existing Google VM remains the execution host and the brvin Linux account is the intended sole human/automation administrator after legacy-access retirement.

## Non-goals

- No Oracle Cloud migration.
- No new Compute Engine VM or paid infrastructure.
- No full repository mirror on the VM.
- No application-source copy into Owner Memory Hub.
- No GitHub storage of secrets, SQLite operational databases or large binary backups.
- No claim that the JARVIS memory reader/writer is already implemented merely because this design is documented.

## Verified incident postmortem — 2026-12-15 VM-originated GitHub writeback

**Purpose:** Preserve the exact failure sequence and tested recovery for future ChatGPT sessions and JARVIS runtime work. Read this section before changing `core/owner_memory_writeback.py`, its MCP transport, file-response parser, GitHub credential handling, or writeback tests. Do not repeat a failed approach listed below without new evidence.

### Final accepted result

On 2026-12-15, the writeback was completed from the Google Compute Engine VM by Linux user `brvin`, using the protected VM PAT through the existing Cloudflare GitHub MCP gateway. This was the VM-originated operation; it was not performed by the separate ChatGPT-connected GitHub integration.

- VM: `cline-dev-vm`; project `project-90db7be4-619f-4ed7-89b`; zone `us-central1-a`.
- Application workspace: `/home/brvin/jarvis`.
- Source baseline: branch `campaign/m1-m5-20261207`, HEAD `c6087e97ab3e9063750556f667f082f877181ebd`.
- Final campaign: `BRVIN_OWNER_MEMORY_FINALIZE_VM_WRITEBACK.sh`.
- Final report: `/home/brvin/BRVIN_OWNER_MEMORY_FINALIZE_VM_WRITEBACK_REPORT.txt`.
- Protected backup: `/home/brvin/checkpoints/owner-memory-finalize-writeback-20261215T141543Z`.
- Focused writer tests: 17 passed.
- Full regression suite: 435 passed in 24.454 seconds.
- Compilation and `git diff --check`: passed.
- VM writeback CLI: exit 0; exactly one writeback attempt.
- GitHub branch: `brvin/owner-memory-closeout-20261215T141611Z-a245c276`.
- Draft PR: [#32 — BRVIN: Owner Memory closeout](https://github.com/ashini-x/owner-memory-hub/pull/32).
- PR head commit: `cee2fed4598a5aa99c9b6b6e454ce67c77b47dfe`; base was `main` at `b7bd9baca615a90eea754f7cf8b560c674bd7d0f`.
- Exactly one file changed: `projects/brvin-jarvis/memory/progress.md` (11 additions, 0 deletions).
- Independent GitHub inspection confirmed the PR is open, draft, unmerged, based on `main`, and contains only the approved progress file. The `Validate owner-memory manifests` GitHub Actions check completed successfully: [run 49560732600](https://github.com/ashini-x/owner-memory-hub/actions/runs/49560732600).
- No merge to `main`, database migration, production service start, AI inference, or vision request occurred.

**Acceptance interpretation:** The Owner Memory integration campaign's VM-side writeback gate passed. PR #32 remains a draft and still requires Owner review/merge. This is separate from the JARVIS application programme's M0–M5 milestone status; do not mark those product milestones complete based on this Owner Memory integration.

### Incident chronology, root causes and verified corrections

#### 1. Cloudflare Error 1010 on health probes

**Symptom:** The Python `urllib` health request to the existing `github-git-relay` `workers.dev` health endpoint received HTTP 403, Cloudflare Error 1010, `browser_signature_banned`. A normal `curl` request to the same endpoint returned HTTP 200 and the expected read-only health JSON.

**Root cause:** The Worker hostname's Cloudflare security layer rejected the default Python request signature/User-Agent. This was not a GitHub PAT failure and did not mean the relay Worker was down.

**Verified correction:** Both Python health probes use an explicit descriptive application User-Agent (the campaign used `brvin-owner-memory/1.0`). Keep the existing Worker protections. Do not loosen Cloudflare security rules or repeatedly retry the banned default signature. A plain `curl` 200 alone does not prove that the Python client's request headers are acceptable.

#### 2. MCP protocol negotiation mismatch

**Symptom:** The writeback client reported that the GitHub MCP gateway negotiated an unexpected protocol version.

**Root cause:** The client used a stateful MCP lifecycle (initialize, initialized notification, tools/list, tools/call and session handling) without consistently pinning a compatible stateful protocol version and required follow-up request headers.

**Verified correction:** Use stateful MCP protocol `2025-11-25`; validate the server-negotiated version against the explicit supported policy; send `MCP-Protocol-Version: 2025-11-25` on every POST after initialization; preserve the session header when a session is in use. The deployed Cloudflare `github-mcp-gateway` Worker already forwards `MCP-Protocol-Version` and `Mcp-Session-Id`; no Worker redeployment or gateway security change was required.

**Do not:** mix a newer stateless protocol's semantics with the older stateful initialize/session sequence. Do not silently accept arbitrary protocol versions.

#### 3. GitHub HTTP 403: insufficient PAT write permission

**Symptom:** The upstream GitHub response was captured as HTTP 403, `Resource not accessible by personal access token`, on `POST /repos/ashini-x/owner-memory-hub/git/refs` during `create_branch`.

**Root cause:** The prior VM PAT could authenticate and identify as `ashini-x`, but lacked the repository write authorization required to create a Git reference. Identity verification and successful MCP tool discovery are not proof of write permission.

**Verified correction:** The Owner created and securely installed a replacement fine-grained PAT configured for all repositories owned by `ashini-x`, with Contents read/write, Pull requests read/write and Metadata read-only. It was installed at the existing protected path `/etc/brvin/credentials/github/GITHUB_PAT_TOKEN`, retaining `root:brvin` ownership and mode `0440`. The token value must never be displayed, copied into ChatGPT, committed, or logged.

After installation, a VM-side MCP check passed authentication and discovered 116 tools, including `get_file_contents`, `create_branch`, `create_or_update_file` and `create_pull_request`. The final VM-originated writeback then proved the required write path in practice.

**Do not:** infer PAT write access from `/user` identity, gateway health, tool availability, or ChatGPT's separate GitHub connection. Verify the VM credential through its own gateway and prove write authorization with the approved, bounded operation.

#### 4. MCP tool execution errors were being hidden

**Symptom:** The writer reported only `GitHub MCP tool create_branch returned an error`, hiding the actual GitHub API rejection.

**Root cause:** `call_tool()` checked `isError == true` but discarded the MCP `CallToolResult.content` and `structuredContent` details.

**Verified correction:** Preserve useful text blocks and structured diagnostic fields, redact bearer/PAT and authorization material, normalize whitespace, and cap diagnostic output (the implementation's bounded diagnostic is 1,200 characters). Preserve the original error category/status where available. Fail closed after reporting the safe diagnostic.

**Permanent requirement:** Never replace an upstream tool error with a generic message if safe diagnostic content is available. Add a test for both structured and text-block error responses and for credential redaction.

#### 5. GitHub file response parsing did not match the actual MCP response shape

**Symptom:** After branch creation was accepted, the writer failed with `GitHub MCP file response did not include text content and a verified blob SHA`.

**Root cause:** The original `_extract_file()` parser assumed file text and SHA would be available in JSON parsed from text blocks or a conventional structured object. The live GitHub MCP `get_file_contents` response uses MCP content blocks/embedded resource content, with a status/text block that reports the Git blob SHA and a resource block carrying the file text. The writer was not extracting the file text from the resource variant.

**Verified correction:** Make the extractor understand the actual MCP resource-content representation as well as supported structured/text variants. Extract the status/SHA and resource text from the response; do not treat the status message itself as the file body. Decode content according to the returned format where applicable. Independently recompute the Git blob object hash over the exact returned UTF-8 bytes using Git's blob framing (`blob <byte-length>\0<content>`) and require the supplied SHA to match before any update. Keep this verification strict.

**Do not:** bypass SHA verification, use the file's plain-text SHA-1 instead of the Git blob object hash, assume all MCP file content is in `structuredContent.content`, or infer success from a non-empty response. If response structure changes, capture a safely redacted sample and update the adapter and fixtures together.

#### 6. Test fixtures contained fabricated/stale Git blob SHAs

**Symptom:** After adding strict blob verification, focused tests failed even though production validation was correctly rejecting the inputs. The first correction fixed two fake fixtures but missed one remaining fixture, so a second campaign still failed before live writeback.

**Root cause:** Existing mocked responses used placeholder hashes (`"a" * 40` and `"b" * 40`) instead of the Git blob SHA for the exact test content. The remaining stale fixture demonstrated that fixing only the first matching test is insufficient.

**Verified fixture hashes:**
- Exact bytes `# progress` (no trailing newline): Git blob SHA-1 `dcf1d412707a345ec2bfa90c3cde6a78c3ca3eab`.
- Exact bytes `# Progress\n` (one trailing newline): Git blob SHA-1 `366624721fcc89963bccde4f9d5dd3768d3b4e59`.

These values depend on exact capitalization, byte encoding and trailing newline. Recalculate fixture hashes from the exact bytes in the test rather than copying a hash from similar text. Prefer a shared test helper that computes a Git blob SHA, so future fixture edits cannot silently leave stale hashes.

**Do not:** weaken production hash verification to make a test pass. Fix the fixture and add tests that prove mismatched SHA is rejected and correctly hashed content is accepted.

### Permanent writeback preflight and execution contract

Before a future writeback:

1. Confirm Linux identity is `brvin` and workspace is `/home/brvin/jarvis`. Do not substitute legacy user accounts or home paths.
2. Load the current pinned Owner Memory snapshot and validate manifests, repository identity, project/workstream IDs and active path allowlist.
3. Confirm the approved repository, base branch and exact target file path. For this workflow the only approved write target was `projects/brvin-jarvis/memory/progress.md`.
4. Read the PAT only from `/etc/brvin/credentials/github/GITHUB_PAT_TOKEN` through the protected reader. Never print it, pass it in command-line arguments, interpolate it into a shell command, or include it in an exception.
5. Use the existing GitHub MCP gateway. The read-only Git relay is Git transport only; it is not a REST/MCP write proxy.
6. Use the tested descriptive User-Agent for Python health requests. Keep the gateway's fixed upstream, owner restriction, authentication checks, method allowlist, body limit, redirect protections and no-secret-logging policy.
7. Negotiate stateful MCP `2025-11-25`; validate protocol and maintain required protocol/session headers on subsequent requests.
8. Discover live tool schemas with `tools/list`; validate required arguments and optional fields against the live schema. Do not guess field names.
9. For every `tools/call`, preserve safe upstream diagnostics when `isError` is true.
10. For `get_file_contents`, parse actual text/resource content and reported blob SHA; recompute and verify the Git blob hash before preparing an update.
11. Create a uniquely named branch from the verified base; check whether it already exists before retrying after an ambiguous timeout or interrupted run.
12. Update only the allowlisted file with the verified current blob SHA. Preserve the existing file content and append a clearly dated, evidence-based entry; do not overwrite unrelated history.
13. Create a draft PR targeting `main`; do not merge automatically. Verify the branch, commit, changed-file list, PR state/draft flag and CI result independently.
14. Record the pinned documentation SHA, source workspace branch/HEAD, backup path, test totals, command exit status, branch, commit, PR URL, changed files and remaining acceptance items in the closeout.
15. If any step fails, stop at the first failure, preserve the checkpoint and diagnostic, and do not blindly rerun non-idempotent writes. Inspect remote state before deciding whether a branch/file/PR operation already succeeded.

### Regression tests that must remain

- MCP protocol negotiation accepts the approved stateful version and sends the required protocol header on follow-up POSTs.
- MCP session headers are retained where required.
- Upstream `isError` content and `structuredContent` are preserved in bounded, redacted diagnostics.
- Tool schemas are discovered live and required parameters are validated.
- GitHub file responses containing MCP resource blocks are parsed correctly.
- Text/resource content and the supplied Git blob SHA are independently verified.
- Incorrect/missing Git blob SHA is rejected.
- Exact-content fixtures compute valid Git blob SHAs, including newline/case differences.
- Branch/file/PR write tests prove the fixed repository and path allowlist, branch-only update, draft PR and no merge to `main`.
- No test may replace strict production validation with a permissive mock that would conceal malformed live data.

### Separation of identities and evidence

The ChatGPT-connected GitHub integration and the VM's PAT/MCP gateway are separate credential paths. A write performed by ChatGPT must never be recorded as proof that the VM writer works. Conversely, the final PR #32 was initiated by the VM campaign and independently confirmed through GitHub; it is the acceptance evidence for this VM writeback.

The Owner Memory Phases 2–5 integration campaign is not the same as the JARVIS application programme M0–M5. Record them separately. This writeback completion does not by itself close application M0–M5 or start M6.

<!-- OWNER-MEMORY-ARCHITECTURE-PUBLICATION-UPDATE-20261215 -->
### Publication status update — 2026-12-15

The incident chronology and acceptance statements above were recorded while PR #32 was still a draft. Subsequent publication event: PR #32 was merged into `main` at 2026-12-15T15:21:56Z using merge commit `200ac9bc4bb3fc604b91e107b40388f499271abb`. The earlier statements describing PR #32 as awaiting Owner review describe the state at the time they were written and are superseded by this dated update. PR #34 is the follow-up documentation PR, retargeted to `main` after the merge of PR #32 and subject to its own final validation. This publication update concerns Owner Memory Phases 2–5, not JARVIS application milestones M0–M5.

<!-- BRVIN-GITHUB-AUTOMATION-CURRENT-STATUS-20261215 -->
## Current authoritative GitHub automation status — 2026-12-15

This section supersedes historical statements above that PR #32 or PR #34 remained drafts, that the Owner Memory writeback was pending, or that its VM credential was still unverified.

### Accepted VM-native Owner Memory path

- VM execution identity: brvin on cline-dev-vm; workspace /home/brvin/jarvis.
- GitHub identity verified through the VM gateway: ashini-x.
- Protected credential path: /etc/brvin/credentials/github/GITHUB_PAT_TOKEN; value never exposed.
- Reader refresh: pinned main snapshot b7bd9baca615a90eea754f7cf8b560c674bd7d0f; 11 Git objects and 8 active documents validated; remote-by-default; last accepted cache stale=false.
- Writer acceptance: 17 focused tests and 435 full regression tests passed; compilation and git diff --check passed; bounded VM CLI exited 0 after exactly one attempt.
- PR #32 merge: 200ac9bc4bb3fc604b91e107b40388f499271abb at 2026-12-15T15:21:56Z.
- PR #34 merge: 122ec292e15a7f0603872ca8807b379a8d467d5b at 2026-12-15T16:27:47Z; exact-head validation run 49585580885 passed for 3a12281d5cc0c888a92c07872d32a88865872af3.

### Current operator source of truth

For future read/write/merge tasks, use docs/GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md. The workstream manifest includes that playbook, GITHUB_MCP_GATEWAY.md and AUTONOMOUS_EXECUTION_AND_AUTHORITY.md in activeFiles. This makes the recovery instructions available during JARVIS memory bootstrap.

### Separate ChatGPT and VM execution paths

The ChatGPT-connected GitHub integration and VM PAT/MCP gateway are separate credential paths, even if both show the ashini-x account. Record which path performs each operation. PRs #32 and #34 are VM-originated evidence. A later ChatGPT connector test is separate evidence and must never be attributed to the VM.

### Success boundary

Owner Memory Phases 2–5 read/write and documentation publication are complete. This does not assert that the autonomous JARVIS daemon has implemented the documented circuit breaker, does not complete application M0–M5, and does not authorize M6. Runtime retry/circuit-breaker implementation must have its own code and test acceptance.

## Verified VM-native documentation round-trip — PR #36 (2026-12-15)

This entry records the complete successful VM-originated transaction and supersedes any earlier statement implying that only PRs #32 and #34 had demonstrated VM-side publication.

### Verified result

- Execution: directly from the existing VM as Linux user brvin on cline-dev-vm, workspace /home/brvin/jarvis.
- Authentication: existing protected VM PAT and existing Cloudflare GitHub MCP gateway.
- GitHub login: ashini-x.
- Existing Python client: GatewayMCPClient from core.owner_memory_writeback.py.
- Tool discovery: 154 live tool definitions on this session.
- Source main SHA: 566e107ba7c0bf0119982de9ba8173f21a6b138f.
- Branch: brvin/vm-mcp-docs-20261215T180112Z-83ae5.
- PR #36: https://github.com/ashini-x/owner-memory-hub/pull/36.
- Head: 19e5ebd12a84a84a855f6f7b7a511a6dedc41bb4.
- Changed files: GITHUB_MCP_GATEWAY.md (+26) and GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md (+36), exactly two files.
- Both files were read back and their supplied Git blob SHAs independently matched Git's blob hash over exact UTF-8 bytes.
- Exact-head workflow run 49609760877 completed successfully; Validate owner-memory manifests passed on the exact head.
- PR was marked ready, re-read immediately before merge, and merged through the VM MCP tool with expectedHeadSha equal to the exact head.
- GitHub confirmed merged=true at 2026-12-15T18:13:30Z.
- Merge commit: 7e003845c3c2755617e69b7fb09a44a77813e3fa.
- Both files were fetched again from the post-merge main SHA and their final blob hashes verified.

### Failure and recovery record

The operation was completed despite orchestration mistakes; the mistakes were in newly authored harness code, not evidence of a broken VM integration.

1. A script saved under /tmp initially failed to import core because its directory was not on Python's import path. Setting PYTHONPATH=/home/brvin/jarvis corrected the import.
2. The first publication run then successfully initialized the existing client, discovered 154 tools, verified ashini-x, pinned main, read the manifests and files, created the branch, updated both files with existing blob SHAs, read them back successfully and created PR #36. It stopped at PR verification because the session MCP request budget was exhausted. The script reported the branch and PR; no write was blindly replayed.
3. A continuation attempt queried get_check_runs but assumed an unsupported parsed response shape. It stopped without changing the PR.
4. A second continuation used actions_list / list_workflow_runs and verified run 49609760877 by exact head SHA, completed status and success conclusion. It then checked reviews and PR state, marked the PR ready, rechecked the head, and merged with expectedHeadSha.
5. The VM wrapper's PR metadata response did not expose merge_commit_sha after the merge. This was not a merge failure. GitHub's independent PR read confirmed merge_commit_sha = 7e003845c3c2755617e69b7fb09a44a77813e3fa, matching the post-merge main commit. Both main files passed content/blob verification.

### Permanent lessons

- The existing VM client is synchronous. Do not use asyncio for its lifecycle.
- list_tools() returns a dictionary keyed by name; do not parse it as a list or nested tools object.
- Use live inputSchema values and exact VM-side argument casing. The VM MCP merge argument is expectedHeadSha.
- Use the existing _extract_file() resource-aware parser. Do not write a replacement parser.
- For exact-head CI acceptance, query actions_list with method=list_workflow_runs and compare head_sha, status and conclusion. Do not infer failure from a get_check_runs adapter that returns another normalized shape.
- A request-budget exhaustion requires a fresh session and remote reconciliation. Never replay writes.
- A missing optional merge_commit_sha field must be resolved from the merge result and authoritative GitHub PR/main state, not treated as a failed merge.

### One-command automation follow-up

The full one-command requirement is documented in docs/VM_ONE_COMMAND_GITHUB_ROUNDTRIP.md and included in the workstream activeFiles manifest. A persistent generic runner is not yet implemented or accepted on the VM. Its required design is a single CLI command with a JSON request file, internal checkpointing, fresh-session recovery after request-budget exhaustion, exact-head workflow checks, expectedHeadSha merge guard and post-merge readback. Keep this implementation requirement distinct from the already successful PR #36 transaction.
