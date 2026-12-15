# B.R.V.I.N. — One-Command VM GitHub Round-Trip

**Status:** Operating specification. The reusable one-command runner is NOT yet installed or accepted on the VM.  
**Last updated:** 2026-12-16  
**Repository:** ashini-x/owner-memory-hub  
**Execution host:** cline-dev-vm, Linux user brvin, workspace /home/brvin/jarvis

## 1. Purpose

The goal is to make the next approved GitHub documentation transaction a single command from Google Cloud Shell. That command must run the entire VM-native sequence:

pinned read → local content preparation → branch → SHA-guarded writes → readback → draft PR → exact-head workflow validation → ready-for-review → expected-head merge → post-merge readback.

The command must use the existing VM's protected GitHub credential, Cloudflare GitHub MCP gateway and Python client. It must not use Codex or the separate ChatGPT-connected GitHub integration.

**Important status distinction:** PR #36 proved that the underlying VM-native round-trip works. It did not install a permanent generic one-command runner. The runner described here remains a follow-up implementation and acceptance task. Do not tell the Owner that the one-command executable already exists until it is installed and passes the acceptance tests in section 9.

## 2. Verified PR #36 result

PR #36 was created and merged by the VM workflow on 2026-12-15.

- PR: https://github.com/ashini-x/owner-memory-hub/pull/36
- Branch: brvin/vm-mcp-docs-20261215T180112Z-83ae5
- Source main SHA: 566e107ba7c0bf0119982de9ba8173f21a6b138f
- PR head SHA: 19e5ebd12a84a84a855f6f7b7a511a6dedc41bb4
- Two changed files only: GITHUB_MCP_GATEWAY.md (+26 lines) and GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md (+36 lines).
- Both files were read back from the branch and verified against their Git blob SHA before PR creation.
- Required check: Validate owner-memory manifests.
- Exact-head workflow run: 49609760877; event pull_request; status completed; conclusion success; head SHA exactly matched the PR head.
- PR was changed from draft to ready, then merged through the VM's own MCP client using expectedHeadSha set to the exact verified PR head.
- GitHub independently confirmed merged=true at 2026-12-15T18:13:30Z.
- Merge commit: 7e003845c3c2755617e69b7fb09a44a77813e3fa.
- Post-merge main readback verified both target documents and their Git blob hashes:
  - GITHUB_MCP_GATEWAY.md: 5b9619e29bf8ab2dda6fbffdcc7be7695bff8e94
  - GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md: 4b6b7851a6e479280bc8684bb0db15f9e5e21d90

The VM process reported merge_commit_sha as None in its normalized PR response. That was a response-field extraction limitation, not a merge failure. An independent GitHub PR read returned the merge_commit_sha above, equal to the new main commit. The future runner must first read sha/merged from the merge tool response, then use the PR metadata, and finally verify the main ref; it must not equate a missing optional field with a failed merge.

## 3. Exact existing VM client contract

The VM diagnostic and successful PR #36 execution established these facts from the actual local source and live output:

- Linux user: brvin.
- Hostname: cline-dev-vm.
- Workspace: /home/brvin/jarvis.
- Protected token reader: _safe_token_from_file().
- Client: GatewayMCPClient from core.owner_memory_writeback.
- initialize() is synchronous and returns None.
- list_tools() is synchronous and returns a dictionary keyed by tool name; it populates self._tools.
- call_tool(name, arguments) is synchronous and returns an MCP result dictionary.
- call_tool() raises OwnerMemoryWritebackError for isError=true and preserves bounded, credential-redacted diagnostics.
- _extract_file(result) handles the actual MCP resource block and returns (content, blob_sha).
- Current live discovery during PR #36: 154 tools. Tool count is dynamic and must never be hardcoded as an acceptance invariant.
- Current VM merge tool argument is expectedHeadSha (camel case); it must equal the exact current PR head SHA.

Never wrap this synchronous client in asyncio. Never treat the dictionary returned by list_tools() as a list or an object containing a tools array. Never replace the proven file parser with a home-grown MCP resource decoder.

## 4. Why the earlier attempts failed — and what was learned

The PR #36 transaction exposed several avoidable harness mistakes:

1. A Python file saved under /tmp could not import the local core package merely because the shell's current directory was /home/brvin/jarvis. Running with PYTHONPATH=/home/brvin/jarvis fixed that import-path issue. The permanent executable must be installed inside the workspace (preferably under bin/) or explicitly establish the project root on sys.path.
2. The first orchestration run successfully created the branch, wrote both files, verified both readbacks and opened PR #36. It then stopped with MCP request budget exceeded during PR verification. The writes and PR were real and were not replayed.
3. A first continuation attempt inspected pull_request_read(get_check_runs) using an assumed head_sha shape and failed to recognize the successful check. This was a parser/response-shape mistake.
4. The successful continuation used actions_list with method=list_workflow_runs and matched the workflow run by exact head_sha, status=completed and conclusion=success. It then re-read PR metadata, checked reviews, marked the PR ready, re-read the head, merged using expectedHeadSha, and verified both files from main.
5. The final PR metadata response omitted merge_commit_sha in the VM wrapper output even though GitHub had merged the PR. The main ref and independent PR API read established the actual merge commit.

No credentials were exposed. No gateway, PAT, client, parser, VM or Codex installation was replaced.

## 5. One-command interface

After the runner has been implemented, installed and accepted, the intended Google Cloud Shell command is:

    gcloud compute ssh brvin@cline-dev-vm --project=project-90db7be4-619f-4ed7-89b --zone=us-central1-a --command='cd /home/brvin/jarvis && ./bin/brvin-github-roundtrip --request /home/brvin/requests/<request-name>.json'

When already inside the VM shell as brvin, the same operation is:

    cd /home/brvin/jarvis && ./bin/brvin-github-roundtrip --request /home/brvin/requests/<request-name>.json

This is the target invocation, not a command that works today: bin/brvin-github-roundtrip has not yet been installed or accepted. The request JSON and its local content files must exist before invocation. Preparing the content is separate from executing the publication transaction.

## 6. Request file contract

The runner should accept one JSON request file. A proposed shape is:

    {
      "title": "docs: describe the approved change",
      "body": "Purpose, scope and evidence for reviewers.",
      "base": "main",
      "files": [
        {
          "path": "projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/example.md",
          "mode": "append",
          "content_file": "/home/brvin/requests/example-section.md"
        }
      ]
    }

Supported modes should be:
- append: append the local UTF-8 content file while preserving existing remote content.
- replace: replace an existing file only when the request explicitly supplies the complete intended content and the existing remote blob SHA has been verified.
- create: create a new file only when the same transaction also updates the appropriate manifest activeFiles list.

The runner must reject paths outside the repository's manifest-led active-file allowlist. A new document must be added to activeFiles in the same PR. Never silently broaden the allowlist.

## 7. Required one-command execution behavior

The runner must:

1. Verify brvin, cline-dev-vm and /home/brvin/jarvis.
2. Load the protected credential without printing or persisting its value.
3. Use the existing GatewayMCPClient and gateway.
4. Call initialize(), list_tools(), and call_tool() synchronously on the same session.
5. Validate every tool invocation against the live inputSchema.
6. Resolve main once, pin that SHA, and read both manifests plus all relevant active files at the same SHA.
7. Validate the project/workstream identity and requested destination paths.
8. Create a unique branch from the pinned main. Verify the new branch points at the pinned source before writing.
9. Fetch the latest file blob SHA, make a narrowly scoped edit, and update sequentially with the exact SHA.
10. Use _extract_file() for resource-aware reads and recompute the Git blob SHA over exact UTF-8 bytes.
11. Read every changed file back and verify exact bytes and blob SHA.
12. Create one draft PR, then verify PR number, base, branch, head SHA, draft state and complete changed-file scope.
13. Query actions_list using method=list_workflow_runs and the validation workflow ID 435921324; require a completed successful run whose head_sha exactly equals the current PR head. Do not rely on a guessed get_check_runs response shape.
14. If no run exists, dispatch workflow 435921324 on the exact PR branch once, then poll a bounded number of times.
15. Check reviews and mergeability. Do not merge if changes are requested or validation failed.
16. Mark the PR ready only after all checks pass.
17. Re-read the PR head immediately before merge.
18. Call merge_pull_request with merge_method=merge and expectedHeadSha equal to that exact head.
19. Verify merged=true, capture the merge tool's returned sha when available, and fall back to PR metadata/main-ref verification if the optional PR merge_commit_sha field is missing.
20. Read all changed files from the resulting main SHA and recompute every blob SHA.
21. Print one compact final report and write a credential-free task journal locally.

## 8. MCP request-budget and resume design

PR #36 proved that a single long MCP session can exhaust its request budget after the writes and PR creation. A production one-command runner must therefore checkpoint progress and manage fresh MCP sessions internally.

Required behavior:
- Persist a local journal before and after each non-idempotent operation. The journal contains no PAT or authorization header.
- Record pinned main SHA, branch, files, source and result blob SHAs, PR number, PR head SHA, workflow run ID, merge result and last completed stage.
- On an MCP request-budget error, close the current session, initialize a fresh GatewayMCPClient, call list_tools() again, verify the same GitHub identity, then resume from the journal.
- Before resuming any branch/file/PR/ready/merge operation, inspect GitHub remote state. Never replay an ambiguous side effect merely because its response was lost.
- A fresh session refreshes transport state only; it does not authorize changing the planned branch, content, PR head or merge target.
- Bound workflow polling and read-only retries. No infinite loops.
- If the request budget is an invocation-wide quota rather than a session quota, stop safely with a resume journal. Do not assume session renewal resets every limit.

## 9. Installation and acceptance status

**Not yet completed:** implementation and installation of bin/brvin-github-roundtrip on the VM.

Before declaring the one-command workflow available:
- Implement the runner in the existing /home/brvin/jarvis project, reusing core.owner_memory_writeback.py.
- Add unit tests for request parsing, active-file allowlist checks, exact Git blob verification, response parsing, request-budget checkpoint/restart, ambiguous-write reconciliation, exact-head workflow matching and expectedHeadSha merge.
- Test first with dry-run mode.
- Test a disposable, explicitly approved documentation branch and PR.
- Verify that one top-level command handles a request-budget restart without duplicating writes.
- Only after the full VM-originated test succeeds should the command be documented as installed/accepted.

The existing bin/brvin-memory-writeback remains the narrower verified closeout tool; it is not a substitute for this generic multi-file PR-and-merge runner.

## 10. Safety boundaries

- No Codex is required for this operation.
- No ChatGPT-connected GitHub action may be represented as VM-originated.
- No PAT, token, authorization header or secret may enter the request JSON, journal, output or GitHub.
- Never write directly to main.
- Never bypass CI, reviews, path allowlists or blob integrity checks.
- Never blindly retry branch creation, file writes, PR creation, ready transition or merge.
- Merge only with the exact expectedHeadSha.
- A successful tool response is not completion; post-merge main readback is mandatory.


## 11. Disposable VM canary: write → merge → delete → merge

**Status as of 2026-12-16: acceptance procedure documented; the runner and this VM canary have NOT yet been implemented/executed.** PR #36 proves the underlying VM-native documentation publication path. It does not prove the reusable one-command runner, automatic delete phase or end-to-end canary.

The first end-to-end canary must run as one top-level command on the VM through the existing `GatewayMCPClient`, protected PAT and Cloudflare GitHub MCP gateway. Codex is not required for the GitHub API transaction itself. The execution journal must label the origin `vm_gateway_mcp`.

### Phase A — publish the exact test value

1. Generate a unique transaction ID and a path beneath:
   `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/verification/github-write-smoke/<transaction-id>.txt`.
2. Pin the starting `main` SHA. Confirm the test path does not exist and is not already in the workstream manifest's `activeFiles`.
3. Create a dedicated branch from that exact SHA.
4. In that same branch/PR, add the test path to the workstream manifest's `activeFiles` and create the file with the exact UTF-8 content `Success from B.R.V.I.N.` (no extra text).
5. Fetch both branch files back. Verify the test file's exact bytes and Git blob SHA, and verify the manifest contains exactly one new test-path entry.
6. Open a draft PR. Verify its complete changed-file set is limited to the workstream manifest and this single test file.
7. Require the manifest-validation workflow to complete successfully on the exact PR head. Check review/mergeability state, mark ready, re-read the head and merge with the exact expected head SHA.
8. Fetch the test file and manifest from the resulting `main` snapshot. Confirm the exact sentinel content remains present and the manifest references the test path. Record PR, workflow run, merge commit and main SHA.

### Phase B — remove only the canary created by Phase A

1. Pin the new `main` SHA after Phase A. Confirm the file content and manifest entry still match the Phase A journal exactly.
2. Create a second unique branch from that exact SHA.
3. Delete only the canary file using its current fetched blob SHA. In the same branch/PR, remove only that exact path from the workstream manifest's `activeFiles`.
4. Read both paths back from the branch: the test file must be absent and the manifest must no longer reference it. Verify the complete diff contains only those two expected changes.
5. Open a second draft PR and require a completed successful manifest-validation run on its exact current head. Check review/mergeability, mark ready, re-read the head and merge with the exact expected head SHA.
6. Fetch the resulting `main` snapshot. Confirm the canary file is absent (not merely empty) and the manifest has no reference to it. Record the second PR, workflow, merge commit and final main SHA.

### Canary completion rule

The canary is accepted only when **both** PRs are merged and independently verified:
- Phase A: exact sentinel exists on `main`.
- Phase B: exact file is absent from `main`, and its activeFiles entry is absent.
- Both PR heads passed the required workflow on their exact SHAs.
- The journal records both branches, PRs, workflow runs, merge commits, pre/post main SHAs, file blob SHA and final absence check.
- No credential material is present in the journal or output.

If Phase A merges but Phase B is interrupted, record `WRITE_MERGED_DELETE_PENDING`, preserve the Phase A evidence and resume only the deletion phase after remote reconciliation. Do not report the full canary as passed. If an MCP response is lost, inspect remote state before repeating anything. Do not attempt to rewrite Git history; the test file's creation and later deletion remain visible in repository history.

The eventual one-command entry point must run both phases, checkpoint after every non-idempotent operation, recover from a fresh MCP session when needed, and stop with a resumable journal on an invocation-wide quota or any unresolved state. It must not blindly retry writes, PR creation or merge.

