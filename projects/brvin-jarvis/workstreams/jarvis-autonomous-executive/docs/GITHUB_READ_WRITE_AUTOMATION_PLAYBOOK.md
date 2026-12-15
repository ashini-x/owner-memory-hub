# B.R.V.I.N. JARVIS — GitHub Read/Write Automation Playbook

**Status:** Operational reference grounded in the verified Owner Memory Phase 2–5 implementation and December 15 publication results.  
**Canonical repository:** ashini-x/owner-memory-hub  
**Execution VM:** cline-dev-vm, Linux user brvin, workspace /home/brvin/jarvis  
**Last verified:** 2026-12-15

## 1. Purpose and default rule

This playbook is the first operational reference for ChatGPT and JARVIS/B.R.V.I.N. when a task needs to read, update, validate or publish Owner Memory documentation.

Do not rediscover the GitHub integration from scratch. Do not rebuild the client, redeploy the gateway, create another token, or ask the Owner to repeat completed Phase 2–5 work unless fresh evidence proves a component has changed or failed.

Start each task by reading the current Owner Memory manifests and relevant active documents from GitHub at one pinned commit SHA. Treat the files, not a previous chat transcript or model recollection, as the source of truth. Record the pinned SHA with the task.

## 2. Two authenticated execution paths — never confuse them

### A. VM-native B.R.V.I.N. path

- Execution identity: Linux user brvin.
- Host/workspace: cline-dev-vm, /home/brvin/jarvis.
- Existing MCP client: core/owner_memory_writeback.py.
- Existing closeout entry point: bin/brvin-memory-writeback.
- Protected VM credential: /etc/brvin/credentials/github/GITHUB_PAT_TOKEN.
- Existing gateway: https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all.
- Gateway fixed upstream: GitHub official remote MCP endpoint; gateway restricts identity to ashini-x.
- The VM PAT and gateway session are private to the VM. Never display, copy, prompt, log or commit the token.

This path produced VM-originated PRs #32 and #34. That is the proof of VM-side write authorization and publication.

### B. ChatGPT-connected GitHub path

ChatGPT may have a separately connected GitHub integration that can read files, create branches, update files, open PRs and merge PRs when its current permissions allow.

Verify the connected login at the start of each task. During the December 15 documentation round-trip, the connected login was ashini-x (GitHub user ID 335008601).

This is a separate credential/session path from the VM PAT, even when the account login is identical. Record the execution path accurately:
- A ChatGPT connector write is ChatGPT-connected, not VM-originated.
- A VM MCP write is VM-originated, not ChatGPT-connector-originated.
- Neither path proves that the other path is currently connected or authorized.

Use the path appropriate to the task. If ChatGPT's connector is unavailable, that does not mean the VM gateway is down. If the VM gateway fails, that does not mean ChatGPT's connector is down.

## 3. Read first: manifest-led, pinned-SHA memory

At the beginning of a new ChatGPT session or JARVIS task:

1. Resolve the current main commit SHA.
2. Fetch projects/brvin-jarvis/manifest.json at that SHA.
3. Fetch the workstream manifest at that same SHA.
4. Validate project ID, workstream ID, schema version and activeFiles.
5. Fetch every required active file using the same pinned SHA, not moving main refs.
6. Read the GitHub MCP gateway and this playbook before diagnosing or changing GitHub integration.
7. Read AUTONOMOUS_EXECUTION_AND_AUTHORITY.md for permissions, task lifecycle and failure boundaries.
8. Read current-state.md, operating-architecture.md and progress.md for actual status and accepted evidence.
9. Fetch deeper runbooks only when the task requires them.
10. Record source commit SHA, blob SHAs, paths and retrieval time in the task journal.

Do not recursively clone the entire Owner Memory Hub to obtain memory. The manifest's explicit active-file allowlist is the contract. Do not mix files fetched at different commits within one task context.

## 4. Existing VM integration: reuse rather than rebuild

The Owner Memory Phase 2–5 implementation is accepted for the documented read/write path:

- Remote-by-default retrieval with verified stale-cache fallback.
- A live pinned snapshot validated 11 Git objects and 8 active documents.
- Last accepted freshness was stale=false.
- The existing Python MCP writer and protected VM PAT completed one bounded writeback.
- Focused writer tests: 17 passed.
- Full regression suite: 435 passed in 24.454 seconds.
- Compilation and git diff --check passed.
- The closeout CLI exited 0 and made exactly one writeback attempt.

The closeout CLI is a Bash script, not a Python script. Use Bash to invoke it. Passing the Bash file to python3 produces a SyntaxError at set -euo pipefail and does not indicate a GitHub outage.

The closeout CLI submits a verified BRVIN closeout Markdown file as a draft PR. It is not a generic claim that every possible documentation path is automatically allowlisted. For other approved documentation edits, use the established MCP client and the live server tool schema, while respecting repository/path policy and exact Git blob validation.

## 5. Correct MCP lifecycle and tool invocation

For the current GatewayMCPClient implementation, the sequence is mandatory:

1. Create the client using the protected token reader.
2. Call initialize().
3. Call list_tools() on the same client instance.
4. Validate the discovered tools and their live input schemas.
5. Only then call call_tool(name, arguments).
6. Close the session in finally.

The key distinction is that initialize() establishes the MCP session but does not populate the Python client's local tool registry. list_tools() populates that registry. The observed local error "Required GitHub MCP tool is unavailable" occurred because call_tool() was invoked before list_tools(). That error was raised locally before the remote tools/call request. It was not a gateway or PAT failure.

Always inspect the live tools/list result and actual inputSchema. Do not invent tool names or parameter casing. A tool appearing in tools/list proves advertisement, not permission for every operation.

The stateful MCP client uses protocol version 2025-11-25. Validate the negotiated version; send MCP-Protocol-Version on subsequent POSTs; preserve Mcp-Session-Id when provided; send the initialized notification; and close sessions best-effort. Do not mix stateful lifecycle requirements with another protocol's stateless behavior.

## 6. Failure classification — correct the cause, not the symptom

| Symptom | Correct interpretation and response |
|---|---|
| Cloudflare Error 1010 / browser_signature_banned from Python | Default Python User-Agent/request signature was blocked. Use the verified descriptive User-Agent brvin-owner-memory/1.0. Keep Cloudflare protections. A curl 200 does not prove Python headers are accepted. |
| Unexpected MCP protocol version | Inspect initialization and required headers. Use the verified stateful 2025-11-25 sequence. Do not silently accept another version. |
| Local "tool unavailable" before list_tools | Populate the same client's local registry by calling list_tools() after initialize(). Do not diagnose an outage or rotate credentials. |
| Tool absent in live tools/list | Inspect pagination, gateway route and actual live schema. Do not guess a replacement tool. |
| GitHub 401 | Authentication failure. Check protected-file readability and identity without exposing the token. Stop writes. |
| GitHub 403 / Resource not accessible by personal access token | Authenticated identity may be valid while the operation is unauthorized. Check exact repository permission. The verified Owner Memory write path used Contents read/write, Pull requests read/write and Metadata read-only. Do not broaden scopes automatically. |
| MCP isError | Preserve safe text content and structuredContent diagnostics. Redact bearer/PAT/authorization material and cap the displayed diagnostic at 1,200 characters. |
| File body or blob SHA missing | Parse actual MCP content blocks, including resource blocks. Do not treat status text as file content. Stop if the file body or SHA cannot be validated. |
| Git blob SHA mismatch | Integrity failure. Recompute from exact UTF-8 bytes using Git blob framing: blob + byte length + NUL + content. Never bypass verification. |
| Timeout after a write | The side effect is ambiguous. Inspect branch, file commit and PR state before deciding whether anything may be retried. |
| PR retargeted but no check appears | Inspect workflow triggers and current runs. The repository validation workflow supports pull_request, push to main and workflow_dispatch. A PR edited/retarget event did not produce an observed run in the December 15 sequence; the workflow was dispatched on the exact PR branch and its exact head_sha was verified. A queued response alone is not success. |

## 7. Bounded retries and no-error-loop policy

Read-only operations:
- Only transient network/server failures may receive one retry, on a fresh MCP session.
- Maximum two attempts total for the same read operation.
- Do not retry unchanged Cloudflare 1010, protocol mismatch, local registry error, 401/403, invalid schema, parser failure or blob mismatch. Correct the specific cause once or stop.

Writes:
- Never automatically repeat branch creation, file update, PR creation, PR retargeting, ready-for-review transition or merge.
- If the response is ambiguous, read remote state first.
- If the branch/file/PR/merge already exists, resume from verified state instead of replaying the write.
- A merge must use the exact current PR head SHA as expectedHeadSha.
- Never bypass required checks, reviews or branch protection.

Circuit states for the autonomous executive:
- HEALTHY: identity and required read operations currently verified.
- DEGRADED: one transient failure; allow the one bounded fresh-session retry.
- OPEN: two consecutive transient failures, or one authentication, protocol, security or integrity failure. Suspend writes and repeated probes.
- HALF_OPEN: one later task-boundary or Owner-authorized probe. Success returns to HEALTHY; failure returns to OPEN.

While OPEN:
- preserve task journal and checkpoint;
- record the last verified documentation SHA and retrieval time;
- mark cached memory stale if current remote freshness is unknown;
- continue only safe local diagnostics and reversible work that does not require fresh Owner policy;
- defer merges, publication and sensitive/irreversible operations;
- record a bounded local outbox/closeout;
- report the classified blocker and stop.

This is the required operating policy. Do not claim that the JARVIS daemon has implemented or passed circuit-breaker tests until runtime code and regression tests prove it.

## 8. Safe read/write/PR/merge sequence

For a curated documentation change:

1. Read the manifests and all task-relevant active docs from one pinned main SHA.
2. Confirm repository, project/workstream identity and exact path allowlist.
3. Resolve current main and create a unique branch from that exact base.
4. Check whether a proposed branch already exists before retrying after ambiguous results.
5. Fetch the target file from that branch and obtain its current Git blob SHA.
6. Preserve the full existing content. Make only task-scoped, dated and evidence-backed edits.
7. Update the file using the verified blob SHA.
8. Read it back from the branch. Verify content and blob SHA.
9. Inspect the complete PR diff and changed-file list.
10. Open a draft PR unless the validation trigger requires an immediately reviewable PR. Never merge merely because PR creation succeeded.
11. Verify the exact PR head SHA, base main, changed-file scope, review state and mergeability.
12. Verify a successful required check against that exact head SHA. For this repository the workflow is .github/workflows/validate-manifests.yml, job Validate owner-memory manifests; it runs node scripts/validate-manifests.mjs and node --test test/manifest-validation.test.mjs.
13. If no run was triggered, inspect the workflow's configured events. If workflow_dispatch is enabled, dispatch it on the exact branch and verify the returned run's head_sha, status and conclusion.
14. Mark ready only when repository policy permits.
15. Merge using expectedHeadSha and the repository-supported merge method.
16. Read the PR after merge and verify merged=true plus the merge commit SHA.
17. Verify the resulting main files and update progress/current-state when publication materially changes the project state.

Never infer success from tool-call success, a queued workflow, a branch existing, or an earlier check run on a different SHA.

## 9. Verified December 15 VM acceptance record

Owner Memory Phases 2–5:
- Live remote refresh: pinned main snapshot b7bd9baca615a90eea754f7cf8b560c674bd7d0f.
- Validation: 11 Git objects and 8 active documents.
- Runtime: remote-by-default, verified stale-cache fallback; last accepted stale=false.
- Writer: 17 focused tests; 435 full regression tests; compilation and git diff --check passed.
- CLI: exit 0; exactly one bounded writeback attempt.

PR #32:
- VM-originated closeout.
- Head: cee2fed4598a5aa99c9b6b6e454ce67c77b47dfe.
- Manifest check passed.
- Merged 2026-12-15T15:21:56Z.
- Merge commit: 200ac9bc4bb3fc604b91e107b40388f499271abb.

PR #34:
- VM-originated postmortem publication.
- Final head: 3a12281d5cc0c888a92c07872d32a88865872af3.
- Exact-head workflow run 49585580885 and check 152688539609 passed.
- Merged 2026-12-15T16:27:47Z.
- Merge commit: 122ec292e15a7f0603872ca8807b379a8d467d5b.

Both VM PRs were created and merged through the VM's own protected PAT/MCP route. No database migration, production service start, AI inference or vision call occurred during that closeout. This is separate from JARVIS application M0–M5; it does not authorize M6.

## 10. Session handoff rule

A new ChatGPT session must read this playbook and the active workstream documents from GitHub rather than ask the Owner to repeat the integration history. JARVIS must load this playbook through the workstream activeFiles manifest and retain the source SHA in its task journal.

If the documents and live GitHub state disagree, prefer a fresh pinned-SHA read plus live PR/check state, preserve historical entries, and add a dated correction. Never silently rewrite an old incident into a different chronology.

<!-- BRVIN-VM-NATIVE-MCP-CONTRACT-20261215 -->

## Verified VM Python MCP client contract — 2026-12-15 18:01 UTC

A fresh VM diagnostic confirmed the actual implementation in
`core/owner_memory_writeback.py`:

- `initialize()` is synchronous and returns `None`.
- `list_tools()` is synchronous and returns a dictionary keyed by tool name.
- The tool dictionary is stored in the same client's local `self._tools`
  registry.
- `call_tool(name, arguments)` is synchronous and returns the MCP result
  dictionary.
- The existing `call_tool()` raises `OwnerMemoryWritebackError` on
  `isError=true`, preserving bounded and credential-redacted diagnostics.
- The existing `_extract_file(result)` parser handles the GitHub MCP
  resource response and returns `(content, blob_sha)`.
- File replacement requires the current Git blob SHA; recompute the Git
  blob hash over the exact UTF-8 bytes before and after the update.

The correct client sequence remains:

1. Construct `GatewayMCPClient` with `_safe_token_from_file()`.
2. Call `initialize()`.
3. Call `list_tools()` on that same instance.
4. Validate the selected tool's live `inputSchema`.
5. Call `call_tool()` synchronously.
6. Use `_extract_file()` for repository file reads.
7. Close the session best-effort.

The December 15 VM inspection registered 154 tools. This is an observation,
not a permanent expected tool count.

Do not replace the existing MCP client or file parser with a separately
implemented transport/decoder. A diagnostic parser must respect the
dictionary return type of `list_tools()` and the MCP resource content block.

## 12. VM-native end-to-end acceptance — PR #36 (2026-12-15)

PR #36 is the first recorded VM-native execution of the complete documentation round-trip through the existing GatewayMCPClient, from fresh pinned reads through merge and post-merge readback.

**Verified execution details**

- VM user: brvin; hostname: cline-dev-vm; workspace: /home/brvin/jarvis.
- GitHub identity from the VM MCP session: ashini-x.
- The live tool registry returned 154 entries in this run. This is an observed count, not a required constant.
- Source main: 566e107ba7c0bf0119982de9ba8173f21a6b138f.
- Branch: brvin/vm-mcp-docs-20261215T180112Z-83ae5.
- PR #36: https://github.com/ashini-x/owner-memory-hub/pull/36.
- PR head: 19e5ebd12a84a84a855f6f7b7a511a6dedc41bb4.
- The only changed files were GITHUB_MCP_GATEWAY.md (+26) and GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md (+36).
- The VM read back each file after its update and verified exact content and Git blob SHA before creating the PR.
- Workflow run 49609760877 completed successfully on the exact PR head; required check Validate owner-memory manifests passed.
- The VM continuation marked the PR ready, verified the same head again, and merged using expectedHeadSha equal to the exact PR head.
- GitHub independently confirmed merged=true at 2026-12-15T18:13:30Z.
- Merge commit and post-merge main SHA: 7e003845c3c2755617e69b7fb09a44a77813e3fa.
- Post-merge blob SHA: gateway 5b9619e29bf8ab2dda6fbffdcc7be7695bff8e94; playbook 4b6b7851a6e479280bc8684bb0db15f9e5e21d90.

**Execution recovery lessons**

- A script saved in /tmp must explicitly set PYTHONPATH=/home/brvin/jarvis or run as a module from the project. Merely changing the shell's current directory is not sufficient for a script located outside the project.
- A long MCP session exhausted its request budget after creating PR #36. The write/readback/PR actions had succeeded. The operation was resumed in a fresh VM MCP session after independently reconciling branch, PR and exact-head workflow state. No writes were repeated.
- The first resume parser incorrectly expected the get_check_runs response to contain a record with head_sha. The successful method was actions_list with method=list_workflow_runs, filtering by exact head_sha, status=completed and conclusion=success.
- The normalized VM PR response omitted merge_commit_sha after a successful merge. GitHub's independent PR read confirmed the actual merge commit, which matched the new main ref.
- Do not repeat these mistakes or recreate the client/parser.

**One-command requirement**

The reusable runner specification is now documented in docs/VM_ONE_COMMAND_GITHUB_ROUNDTRIP.md. The target command is a single invocation from Cloud Shell, but the executable has not yet been implemented, installed or tested on the VM. Do not claim that one-command automation is available until its separate implementation and acceptance gate passes.


## 13. GitHub write-success checkpoints — mandatory acceptance contract (2026-12-16)

A GitHub write is **not successful merely because an MCP/API call returned success**. The terminal status may be `SUCCEEDED` only after the repository's resulting state has been independently read back and matches the task's postconditions.

### Required checkpoints for every publication transaction

1. **Task and intent checkpoint**
   - Persist task/transaction ID, authenticated execution origin, repository, base branch, exact target paths, requested operation, expected content digest or deletion intent, and the stated postconditions.
   - Record the pinned source commit SHA and the applicable manifest/path authorization.
   - Classify each remote operation as read-only, idempotent, or non-idempotent.

2. **Identity and capability checkpoint**
   - Verify the active GitHub identity and repository permissions for the actual execution path.
   - Discover live tools and validate each selected tool's current input schema.
   - Keep credentials in the protected credential path or connector-managed secret store. Never put token values, authorization headers or credential-bearing environment output in the journal, prompt, logs, PR or repository.

3. **Branch checkpoint**
   - Create a unique working branch from the pinned base commit SHA.
   - Read the branch ref back and prove it starts from the intended commit before changing files.
   - If the branch-create response is ambiguous, inspect remote refs before retrying.

4. **Mutation checkpoint**
   - Verify the precondition for each path: expected absence for create, expected current blob SHA for update/delete.
   - Persist a `PREPARED` journal state immediately before each non-idempotent write.
   - Use the exact current blob SHA for update/delete operations. Serialize writes to the same path.
   - Persist the returned commit/blob identifiers and resulting step state. Never replay an ambiguous write until remote state has been reconciled.

5. **Branch readback and integrity checkpoint**
   - Fetch every changed path from the working branch after mutation.
   - Compare exact UTF-8 bytes with the intended content (or confirm the expected absence for deletion).
   - Recompute Git blob SHA using Git's blob framing and compare it with the fetched blob SHA.
   - Confirm the complete changed-file set is exactly the task's declared scope. Stop on a mismatch.

6. **Pull-request checkpoint**
   - Open a draft PR targeting the intended base branch.
   - Read the PR back and verify repository, base, head branch, current head SHA, draft/open state and complete changed-file list.
   - Inspect review state; do not proceed with a `CHANGES_REQUESTED` review, unresolved blocker or unexpected file change.

7. **Exact-head validation checkpoint**
   - Match the required GitHub Actions run to the exact current PR head SHA, not merely to the branch name or an earlier commit.
   - Require the relevant workflow to finish with `status=completed` and `conclusion=success`.
   - A queued/in-progress run, a successful run on an older SHA, or a tool-call success is not a passing validation.
   - If the expected run is absent, use only a verified configured workflow-dispatch route; otherwise stop with a resumable checkpoint.

8. **Merge checkpoint**
   - Re-read PR metadata and its head immediately before merge.
   - Mark ready only after validation and review gates pass.
   - Merge using the repository-approved method and the exact head SHA as the merge precondition (`expectedHeadSha` on the VM MCP contract; the equivalent connector field must be schema-validated).
   - Do not infer failure from an omitted optional merge-commit field; reconcile the PR and main ref.

9. **Post-merge proof checkpoint**
   - Read the PR and confirm `merged=true`; record PR number, final head SHA, workflow run ID and merge commit SHA where available.
   - Resolve the resulting `main` SHA and fetch each changed path from that exact resulting main snapshot.
   - For writes, verify the exact expected content and Git blob SHA from `main`.
   - For deletions, verify the file is absent from `main` and that no active manifest still references it.
   - Record the postcondition evidence and mark `SUCCEEDED` only after all checks pass.

10. **Closeout checkpoint**
    - Persist a credential-free journal containing source/main SHAs, branch, paths, original/result blob SHAs, PR number, PR head, workflow run, merge result, post-merge verification and execution origin.
    - Report completed, incomplete, blocked and residual-risk states separately. Keep a link to the PR and relevant workflow run.
    - The audit record is append-only/versioned; do not rewrite earlier evidence to make a partial transaction appear complete.

### Terminal states and recovery

- `SUCCEEDED`: every applicable checkpoint, including post-merge verification, passed.
- `WRITE_MERGED_DELETE_PENDING`: a canary/write phase merged, but its planned cleanup/deletion phase has not yet been proven. This is not overall success.
- `NEEDS_RECONCILIATION`: a timeout, lost response or restart leaves a non-idempotent remote effect uncertain. Inspect GitHub before any retry.
- `BLOCKED`: a known external prerequisite (permission, required review, workflow, quota, network or service) prevents safe progress; preserve the journal and exact blocker.
- `FAILED`: a confirmed failure with remote state reconciled and no unresolved side effect.

For an unmerged transaction, rollback may restore modified originals and remove files created by that transaction after verifying their current blob SHAs; close the PR. For an already merged transaction, correction is a compensating PR. Normal deletion removes a file from the current branch but does **not** erase it from Git history. History rewriting or sensitive-data purging is a separate incident procedure.

A fresh MCP session after a request-budget failure is a transport recovery step, not permission to repeat a write. Always reconcile branch, file, PR, workflow and merge state first.

Execution origin is mandatory metadata:
- `vm_gateway_mcp`: action actually executed by the VM's GatewayMCPClient and protected VM credential.
- `chatgpt_github_connector`: action actually executed by the ChatGPT-connected GitHub integration.
Never describe one as the other.

