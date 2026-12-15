# B.R.V.I.N. JARVIS — Session Update: Google Cloud GitHub-First Architecture

**Date:** 2026-12-15 (Asia/Kolkata)  
**Owner decision:** remain on Google Cloud; GitHub becomes canonical long-term JARVIS documentation memory.  
**Repository:** ashini-x/owner-memory-hub  
**Execution host:** existing cline-dev-vm, Google Compute Engine.  
**Status:** architecture accepted; GitHub docs branch in progress; VM-side reader/writer not yet implemented.

## 1. Superseding platform decision

The Owner explicitly corrected the previously documented Oracle A1 proposal: B.R.V.I.N. must remain entirely within Google Cloud. There is no Oracle migration. The existing Google Compute Engine VM remains the execution host. No Oracle VM should be provisioned and no OCI transfer/cutover should occur.

This current decision supersedes the Oracle A1 migration proposal dated 2026-12-15. The Oracle documents remain only as historical records and must carry an explicit superseded notice.

## 2. Accepted architecture

**GitHub remembers; Google Cloud executes; JARVIS operates.**

- GitHub ashini-x/owner-memory-hub: curated project memory, accepted decisions, architecture, runbooks, handoffs, status and significant task closeouts.
- Google VM: JARVIS runtime, Codex, tools, credentials, active source workspace, SQLite/task journal, process/session state and a small last-known-good documentation cache.
- JARVIS: retrieves an explicit allowlist at a pinned commit, executes on the VM, verifies and publishes the result.

Owner Memory Hub is not an application-source mirror, secret store, database backup repository or package cache. Application source remains in independently verified source repositories. The exact source remote for the Python JARVIS runtime must still be verified on the VM.

## 3. Memory retrieval and writeback

At each task start, JARVIS must:
1. Resolve and pin the current main commit SHA.
2. Retrieve hub-manifest.json, the project manifest and workstream manifest at that exact SHA.
3. Validate the explicit active-memory allowlist and fetch only required files.
4. Record commit SHA, blob SHAs and retrieval time in its task context.
5. Use the same pinned snapshot for the whole task.

At task completion, JARVIS must verify the actual result, create a task closeout, update current state/next action when warranted and publish through a tested least-privilege GitHub write path. The latest handoff is a summary pointer, not the sole source of history. No secrets are written to GitHub. Runtime code must treat Markdown as reference data and must not execute arbitrary commands embedded in documents.

ChatGPT's GitHub connector is separate from VM-side authentication. The VM's previously documented GitHub PAT path and MCP gateway require live identity/scope tests; prior VM-side write attempts returned HTTP 403. Read success must not be mistaken for write permission.

## 4. Live Google VM audit evidence

### Access and identity
- Cloud Shell active account: ashinigogoiofficial@gmail.com.
- Project: project-90db7be4-619f-4ed7-89b.
- Zone: us-central1-a; VM: cline-dev-vm.
- Cloud Shell command brvin was created and successfully connected through IAP directly as brvin.
- Direct test: whoami=brvin; UID/GID 1004; home /home/brvin; sudo -n whoami=root.
- SSHD hardening file /etc/ssh/sshd_config.d/00-local-access-hardening.conf was updated to include brvin while retaining the prior thenewtongs and ashinigogoiofficial entries pending migration.

### Current sudo inventory at last audit
- brvin: NOPASSWD: ALL; explicit rule plus Google-managed group grant.
- thenewtongs: in sudo group and explicit NOPASSWD grant.
- ashinigogoiofficial: in google-sudoers.
- ubuntu: in sudo group and explicit cloud-init NOPASSWD grant.
- Therefore the sole-administrator objective is not yet complete. ubuntu, thenewtongs and ashinigogoiofficial still have administrative paths.
- The Cloud Shell Google account identity is separate from the Linux ashinigogoiofficial account and must remain available for project management.

### Active Codex sessions
- thenewtongs has active tmux session brvin-final-codex with interactive Codex PID 99039 and daemon PIDs 92083/402039 under /home/thenewtongs/brvin-tmp.
- brvin has existing sessions brvin-m0-m5 and brvin-m0-m5-closeout; its Codex processes include daemon 0.177.4 and interactive 0.174.0.
- Do not kill these processes or delete old binaries until active tasks/state are checkpointed and the old workspace is reconciled.

### Disk and cleanup evidence
- Root disk at latest audit: 29 GB total; 23 GB used; 5.1 GB free, then approximately 5.5 GB free after the old npm cache cleanup.
- Home sizes at audit: /home/brvin 1.5 GB; /home/thenewtongs 2.9 GB; /home/ashinigogoiofficial 32 KB; /home/ubuntu 20 KB.
- Removed only /home/thenewtongs/.npm/_cacache, reducing /home/thenewtongs/.npm to about 420 KB and increasing reported free space by about 400 MB.
- Two home backup archives exist in /var/backups, each approximately 2.8 GB:
  /var/backups/brvin-migration-20261215T055959Z/home-thenewtongs.tar and /var/backups/brvin-migration-20261215T060239Z/home-thenewtongs.tar.
- Both have 50,873 tar entries. Only thenewtongs/.codex/logs_2.sqlite-shm and thenewtongs/.codex/logs_2.sqlite-wal differ. The later archive's SHA256 verification passed. Do not delete either until WAL/SHM freshness and SQLite consistency are resolved.
- No other cleanup of Codex binaries, home directories or accounts is recorded as completed.

## 5. Ordered execution plan

1. Merge this architecture/decision documentation after exact-head manifest validation and review.
2. Freshly inspect the VM's actual JARVIS runtime, Git remotes, working-tree state, SQLite databases, credentials metadata, Codex processes and tmux sessions.
3. Implement the GitHub memory reader in the verified runtime; test pinned-SHA retrieval, allowlist enforcement and offline snapshot behavior.
4. Independently verify VM-side GitHub read and write scopes; implement task closeout/current-state writeback without exposing secrets.
5. Preserve the old thenewtongs Codex session and determine unique/uncommitted workspace state. Migrate only essential runtime/config/workspace data under brvin.
6. Clean unused binaries, caches and duplicate archives only after process/reference/database checks.
7. Establish instance-scoped brvin SSH access and retire old metadata-managed SSH identities safely.
8. Remove unnecessary sudo privileges from legacy accounts and ensure only brvin retains human/automation sudo.
9. Lock/restrict old account login, verify no active process or dependency remains, and only then remove obsolete accounts/homes where justified.
10. Record measured disk-space recovery, security checks and final acceptance in GitHub.

## 6. Evidence boundaries

- The architecture is approved; implementation and acceptance are not complete.
- Direct SSH and sudo under brvin are verified.
- The Cloud Shell brvin launcher is verified.
- The old npm cache cleanup is verified.
- The later backup checksum verification is recorded; equivalence of the two archives is not proven because SQLite WAL/SHM entries differ.
- GitHub VM-side read/write scopes have not yet been fully verified in this session.
- No account retirement, workspace deletion, Codex session termination, backup deletion, new cloud resource or paid service operation has been performed by this update.
- The current ₹0/month requirement remains; actual cloud billing eligibility must be checked rather than assumed.

## 7. Next action

Complete the documentation PR, then perform a fresh read-only VM audit. Do not delete the legacy home, either large archive, or any active Codex session before that audit and preservation sequence is complete.
