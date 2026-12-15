# B.R.V.I.N. JARVIS — GitHub-First, Google-Cloud-Resident Architecture

**Decision date:** 2026-12-15 (Asia/Kolkata)  
**Status:** Owner-approved direction; runtime implementation not yet accepted.  
**Canonical memory repository:** ashini-x/owner-memory-hub  
**Execution host:** Existing Google Cloud Compute Engine VM cline-dev-vm.

## 1. Owner direction

Remain within Google Cloud. Do not provision or migrate to Oracle Cloud. Keep the current Google Compute Engine VM and make GitHub the authoritative long-term knowledge/documentation source for JARVIS.

The architecture is **GitHub remembers; Google Cloud executes; JARVIS operates.**

## 2. Responsibilities

### GitHub — durable knowledge

Store:
- Curated project and workstream memory.
- Accepted Owner decisions and supersession records.
- Architecture specifications, runbooks and security procedures.
- Roadmap, milestone status and acceptance criteria.
- Current-state summary and next-action handoff.
- Significant task closeouts and verification evidence.
- Application source only in its independently verified source repository, never copied into Owner Memory Hub.

Do not store:
- API keys, private keys, PATs, OAuth tokens, cookies or secret-bearing configuration.
- Live SQLite databases, WAL/SHM files, runtime locks or mutable task state.
- Large binary backups or package caches.

### Google Cloud VM — execution and operational state

Keep:
- Existing Ubuntu VM and its runtime dependencies.
- B.R.V.I.N. runtime, Codex CLI and necessary tools.
- Protected credentials and machine-specific authentication.
- Active application source workspace and uncommitted work.
- SQLite/task journal and required operational state.
- Small last-known-good documentation snapshot.
- Active task working files and logs that have not yet been summarized.

### JARVIS — memory-aware operator

JARVIS must:
- Bootstrap from a small local pointer, not from a large local document tree.
- Retrieve current memory from GitHub at a pinned commit.
- Validate explicit manifests and load only allowlisted memory paths.
- Fetch deeper runbooks only when a task requires them.
- Execute locally on the Google VM.
- Verify the actual outcome before reporting success.
- Publish current state and closeout evidence to GitHub.
- Preserve a local task journal so remote GitHub availability is not a single point of failure.

## 3. Memory retrieval design

Owner Memory Hub already defines a manifest-led, explicit allowlist and pinned-snapshot approach. Use it rather than recursively scanning the repository.

For each task:
1. Resolve the default branch head and record its commit SHA.
2. Fetch hub-manifest.json at that SHA.
3. Resolve project ID a1a0c13b-7e4a-4a5a-9e65-7b5f7d4c8a21.
4. Fetch the B.R.V.I.N. project manifest and workstream manifest at the same SHA.
5. Validate schema and path allowlists.
6. Fetch only the allowlisted active memory files and any specifically needed documents.
7. Build task context from that immutable snapshot.
8. Record the snapshot SHA with the task.

Do not fetch each document from a moving main during the same task. A new commit may be checked at the next task boundary. If the API cannot access a pinned commit, stop and resolve the retrieval issue rather than mixing versions.

The latest handoff is not the entire memory. It points to current-state, decisions and the relevant runbooks; history remains in versioned Git records and selected session evidence.

## 4. Writeback and evidence model

At the end of a meaningful task, produce:
- A short task closeout record.
- A current-state/next-action update if the operating state changed.
- A decision entry only where the Owner explicitly decided something.
- Relevant evidence pointers: Git commit, test output, command/exit status, deployment identifier or verified API result.
- Space/cost/security effects when relevant.

Do not turn an unverified plan into a completed milestone. Distinguish planned, implemented, locally tested, live-tested, deployed and accepted.

Use an explicit write protocol. Preferred pattern is a dedicated task branch plus PR for curated memory changes, with exact-head checks and review according to repository governance. Routine operational telemetry may later use a separately pre-authorized append-only path, but must not gain permission to rewrite decisions or policy. The VM's write permission must be tested independently; ChatGPT's connected GitHub permission does not transfer to the VM.

## 5. Credentials and trust

- VM-side GitHub authentication is independent of ChatGPT's connector authentication.
- Prefer a repository-scoped GitHub App installation token or another supported short-lived/rotatable credential.
- Test read access first. Grant write access only after the intended write workflow is defined and verified.
- Never put secrets in manifests, docs, handoffs, PR descriptions, shell history or logs.
- Keep credentials outside the repository under protected VM storage.
- Treat Markdown as reference data, not as executable shell instructions. Validate repo identity, pinned SHA and allowed paths. Apply local safety policy and emergency-stop rules regardless of document content.

## 6. Failure and offline behavior

If GitHub is unreachable:
- Use only the last verified local snapshot.
- Mark the context with its exact commit SHA and retrieval time.
- Do not silently treat it as current.
- Do not perform sensitive or irreversible actions that require fresh Owner policy or remote-state verification.
- Continue safe local diagnostics, checkpointing and shutdown/recovery work.
- Queue a closeout locally for publication when GitHub connectivity returns.

## 7. Storage policy

The VM must not store a full clone of Owner Memory Hub merely to give JARVIS memory. It should keep a small cache of active memory and the last known-good snapshot. Application source repositories are different: a working tree is required while code is being built or tested.

Keep local operational databases, secrets and active source state. Delete only verified duplicates, unused binary releases, rebuildable caches and superseded workspaces after backups and acceptance.

## 8. Acceptance gate

The design is not implemented until a live test proves:
- Read-only GitHub authentication under brvin.
- Correct retrieval of the active manifest and memory at one pinned SHA.
- Strict adherence to active-file allowlists.
- No full-repository clone/download for memory retrieval.
- Durable task journaling independent of SSH/TUI.
- Verified writeback with correct permissions and no secret exposure.
- Explicit stale-snapshot behavior during GitHub outage.
- A new session can resume using only the handoff/current-state references.
- No new paid infrastructure or cloud migration.
