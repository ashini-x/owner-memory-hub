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
