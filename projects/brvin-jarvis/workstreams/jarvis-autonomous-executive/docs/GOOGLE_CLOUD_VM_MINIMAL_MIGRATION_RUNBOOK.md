# B.R.V.I.N. JARVIS — Google Cloud VM-Minimal Migration Runbook

## Current acceptance update — Owner Memory GitHub integration (2026-12-15)

The earlier Stage B and Stage C sections describe the implementation plan at the time they were written. The Owner Memory Phase 2–5 implementation and bounded VM read/write path have since been completed and independently published.

Accepted evidence:
- The VM reader refreshed pinned main snapshot b7bd9baca615a90eea754f7cf8b560c674bd7d0f and validated 11 Git objects and 8 active documents.
- Runtime memory behavior was remote-by-default with verified stale-cache fallback; last accepted cache freshness was stale=false.
- Writer tests: 17 focused and 435 full-regression passed; compilation and git diff --check passed.
- VM writeback CLI exited 0 after exactly one bounded writeback attempt.
- PR #32 merged to main with merge commit 200ac9bc4bb3fc604b91e107b40388f499271abb.
- PR #34 merged to main with merge commit 122ec292e15a7f0603872ca8807b379a8d467d5b; its exact-head manifest check passed in run 49585580885.

This acceptance applies to the Owner Memory read/write integration and its guarded documentation PR workflow. It does not complete the wider host migration, legacy-account retirement, backup reconciliation, disk cleanup, Codex process acceptance or JARVIS application M0–M5. Those remain separately gated.

The operating instructions for future GitHub read/write/recovery are in docs/GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md and docs/GITHUB_MCP_GATEWAY.md. The autonomous execution authority and retry-stop contract is in docs/AUTONOMOUS_EXECUTION_AND_AUTHORITY.md. Do not recreate or reprovision the accepted integration without fresh failure evidence.



**Decision date:** 2026-12-15 (Asia/Kolkata)  
**Status:** In progress; documentation architecture approved, runtime migration and legacy-account retirement pending.  
**Platform:** Existing Google Cloud Compute Engine VM cline-dev-vm; no Oracle migration.  
**Google Cloud project:** project-90db7be4-619f-4ed7-89b  
**Zone:** us-central1-a  
**Cloud Shell identity:** ashinigogoiofficial@gmail.com (cloud identity, distinct from Linux accounts).  
**Target Linux administrator:** brvin, /home/brvin.

> This is a staged runbook. A stage is complete only when its verification evidence exists. Do not delete accounts, homes, archives or active workspaces simply because a later stage is documented.

## 1. Objective

Keep JARVIS inside Google Cloud on the existing VM. Make Owner Memory Hub the canonical long-term source for JARVIS documentation and decisions. Keep the VM lean: runtime, tools, secrets, active workspace and operational state only. Retire unnecessary Linux administrator access after preserving active work and verifying the new operating path.

## 2. Non-negotiable boundaries

- Do not create an Oracle VM or migrate to Oracle Cloud.
- Do not recreate the GCE VM or change its region/zone as part of this runbook.
- Keep the existing project, instance, IAP access and Cloud Shell workflow.
- The normal Cloud Shell entry point is brvin, which connects directly as Linux user brvin.
- Target one designated human/automation Linux administrator: brvin. The Linux root account and required system/service accounts are not counted as additional human administrators.
- The Google Cloud account identity remains separate and is retained to administer the project.
- No new paid infrastructure, paid GitHub service, paid storage tier, paid model usage or billable cloud feature is authorized. Recheck actual billing/eligibility; do not claim ₹0/month without evidence.
- Never store secrets in GitHub or ChatGPT.
- Never interrupt or overwrite live Codex/tmux sessions before checkpointing and preserving their work.
- Preserve SQLite database consistency; do not copy a live main DB without its WAL/SHM state or an application-consistent backup.

## 3. Current verified baseline — 2026-12-15

### Google Cloud access
- Active Cloud Shell Google account: ashinigogoiofficial@gmail.com.
- Project: project-90db7be4-619f-4ed7-89b.
- Instance: cline-dev-vm, zone us-central1-a.
- Cloud Shell executable ~/bin/brvin connects directly through IAP as brvin; it was successfully tested.
- SSHD hardening file: /etc/ssh/sshd_config.d/00-local-access-hardening.conf. Its original AllowUsers list contained thenewtongs ashinigogoiofficial; brvin was added while the old users were retained. Direct SSH login and passwordless sudo as brvin were verified.
- Direct login output identified brvin UID/GID 1004, home /home/brvin, and sudo -n whoami = root.

### Administrator inventory
At the recorded audit:
- brvin: NOPASSWD: ALL in /etc/sudoers.d/90-brvin-admin, and a duplicate grant via google-sudoers.
- thenewtongs: member of sudo, with an explicit NOPASSWD rule in /etc/sudoers.d/90-thenewtongs-brvin.
- ashinigogoiofficial: member of google-sudoers; cloud guest-agent/metadata-managed SSH access needs review before removing it.
- ubuntu: member of sudo, plus /etc/sudoers.d/90-cloud-init-users grants NOPASSWD:ALL. Cloud-init defaults also list sudo in its ubuntu groups.
- Group entries: sudo: ubuntu,thenewtongs; google-sudoers: ashinigogoiofficial,brvin.
- root remains the system root account. Do not attempt to delete or rename it.

### Active work and disk
- Old user tmux session: brvin-final-codex, with Codex PID 99039 in /home/thenewtongs/brvin-tmp; old daemon PIDs 92083 and 402039 were present. Preserve and checkpoint before retiring the account.
- brvin has existing tmux sessions brvin-m0-m5 and brvin-m0-m5-closeout, with Codex processes. Do not terminate them as a cleanup shortcut.
- Homes at audit: /home/brvin 1.5 GB; /home/thenewtongs 2.9 GB; /home/ashinigogoiofficial 32 KB; /home/ubuntu 20 KB.
- Root disk: 29 GB total, about 23 GB used. After npm cache cleanup: about 5.5 GB available (81% used).
- Old npm cache /home/thenewtongs/.npm/_cacache was removed; /home/thenewtongs/.npm fell to about 420 KB and reported free disk increased from 5.1 GB to 5.5 GB.
- /var/backups contains two approximately 2.8 GB archives:
  - /var/backups/brvin-migration-20261215T055959Z/home-thenewtongs.tar
  - /var/backups/brvin-migration-20261215T060239Z/home-thenewtongs.tar
- Both tar archives have 50,873 entries. Their manifests differ only for thenewtongs/.codex/logs_2.sqlite-shm and thenewtongs/.codex/logs_2.sqlite-wal. The later backup's recorded SHA256 check passed. The archive pair is not yet declared redundant; inspect WAL/SHM sizes/timestamps and SQLite consistency before deleting either.
- Codex releases under /home/brvin include active daemon 0.177.4 and active interactive Codex 0.174.0; an older 0.177.3 directory is a cleanup candidate only after package/symlink/process reference checks.
- Old user Codex binaries 0.177.4 daemon and 0.174.0 interactive were running. Do not delete those binaries while processes/session still depend on them.

All process IDs, sizes and statuses above are time-bound audit evidence. Recheck live before action.

## 4. Stage A — GitHub becomes the source of truth

Canonical repository: ashini-x/owner-memory-hub.

1. Keep its curated documentation role; do not turn it into an application-source mirror.
2. Maintain project and workstream manifests with explicit active memory paths.
3. Add a current operating architecture and this migration runbook.
4. Update the current-state file, project decisions, workstream decisions, progress and ChatGPT handoff.
5. Mark the Oracle A1 proposal/runbook/handoff as superseded historical material; do not delete the historical record.
6. Pin the documentation branch/commit for each task or session.
7. Run manifest validation and inspect the exact GitHub diff before merging.

Owner Memory Hub already defines a manifest-led explicit allowlist. The VM loader must fetch only that allowlist and explicitly requested additional files, not recursively clone the entire repo.

## 5. Stage B — implement the VM-side memory reader

Do not write a new tool until the actual JARVIS runtime language, source remote and integration surface have been re-verified on the VM.

### B1. Read-only live inventory
As brvin:
- Identify the runtime entry point and process tree.
- Inspect /home/brvin/jarvis Git root, branch, HEAD, status, refs and remotes; redact credentials embedded in remote URLs.
- Inventory installed GitHub MCP/API clients and credential file metadata without printing values.
- Check whether a VM-side GitHub credential exists at the previously documented path /etc/brvin/credentials/github/GITHUB_PAT_TOKEN; do not assume it is current or valid.
- Test read-only GitHub identity and access without logging Authorization headers.
- Keep ChatGPT's connected GitHub integration separate; it does not automatically grant VM-side access.

### B2. Reader contract
Implement a small runtime component with these operations:
- Resolve latest approved documentation commit.
- Fetch hub-manifest.json, project manifest and workstream manifest at one pinned commit.
- Validate repository, project/workstream IDs, schema and active-file allowlist.
- Fetch only listed Markdown files at that same commit.
- Return a structured context containing source commit SHA, file paths, blob SHAs and fetch time.
- Cache only the latest verified snapshot locally.
- Never execute arbitrary shell commands found in Markdown.

Prefer the existing VM-side GitHub MCP integration if its identity and read access are verified. Otherwise use the GitHub REST Contents API with an appropriately scoped VM credential. A ChatGPT-side connector is not a VM credential.

### B3. Reader acceptance
- The reader loads the right B.R.V.I.N. project and workstream.
- Every file is fetched at the same commit SHA.
- Unlisted documents are not loaded automatically.
- It does not clone or recursively download the repository.
- Output contains no secrets.
- An offline test uses the last known-good snapshot and marks it stale.

## 6. Stage C — implement safe GitHub writeback

1. Verify VM-side write permission separately; historical VM PAT writes returned HTTP 403, so do not assume write works.
2. Prefer a dedicated GitHub App or short-lived token with repository-scoped Contents write permission where supported.
3. Use a separate write path from the read-only retrieval path.
4. Task completion produces an append-only closeout and updates current-state/next-action when required.
5. Policy/decision documents are changed only when an explicit Owner decision authorizes the change.
6. Routine telemetry must not be able to rewrite decisions, manifests or security policy.
7. Use a branch/PR with exact-head validation for curated docs, consistent with repository governance.
8. Verify the commit/PR SHA after publication. If writeback fails, retain the closeout in the local task journal and report it; do not claim it was published.

## 7. Stage D — reduce local documentation footprint

- Do not clone owner-memory-hub wholesale.
- Keep a small active-memory snapshot and last-known-good SHA.
- Use GitHub links/SHAs in task records instead of local duplicate documents.
- Do not place application source into the memory repository.
- Keep required source worktrees for active engineering.
- Historical task logs can be summarized and archived; retain raw evidence only where it is necessary for audit or reproducibility.

## 8. Stage E — consolidate the old runtime/data

Before changing ownership or deleting anything:
1. Inspect /home/thenewtongs/brvin-tmp Git status, branch, HEAD, remotes, untracked/ignored files and database files.
2. Identify whether it contains uncommitted source, unique artifacts or active Codex context not present under /home/brvin.
3. Preserve Codex conversation/session state and configuration needed for continuity; do not copy machine-bound auth blindly.
4. Determine the actual JARVIS application source repository from the live Git remote; never guess a remote.
5. Produce Git bundles for committed history and separate reviewed archives for uncommitted/non-Git data where needed. A bundle does not preserve uncommitted changes.
6. Use SQLite's supported online backup mechanism for live databases and verify integrity. Do not independently delete or copy WAL/SHM files.
7. Bring only the necessary active source/config into /home/brvin; reinstall rebuildable tools from lockfiles.
8. Test all required commands and Codex runtime under brvin.
9. Only then checkpoint/close the old Codex session and confirm no process uses the old home.

## 9. Stage F — reclaim disk space

Prioritize safe and measurable cleanup:
1. Rebuildable package caches (the old npm cache cleanup is already complete).
2. Unused Codex release directories only after checking running processes, symlinks and package-manager state.
3. Redundant backups only after full content and database-consistency comparison.
4. Duplicate workspace copies only after matching Git refs, working-tree changes, databases and unique artifacts.
5. The obsolete old home only after all required data and live work are migrated and independently tested.

Never:
- Delete the 2.8 GB archive solely because another archive has the same tar entry names.
- Delete SQLite WAL/SHM independently.
- Remove the only known-good backup before the new environment passes acceptance.
- Use broad rm -rf commands based only on approximate directory sizes.

After every cleanup:
- df -h /
- record exact bytes reclaimed;
- verify runtime, Codex, task database, GitHub reader and active sessions;
- retain one verified recovery point until final migration acceptance.

## 10. Stage G — make brvin the sole designated Linux administrator

The end state has one designated human/automation administrator: brvin. System root and non-privileged system users remain.

### G1. Preserve recovery
- Verify direct Cloud Shell-to-brvin IAP SSH again.
- Verify sudo -n id -u returns 0.
- Confirm the Cloud Shell brvin launcher works in a fresh shell.
- Back up only the relevant small SSH/sudo/cloud-init configuration before editing; do not duplicate the full home archive.

### G2. Google-managed SSH access
- Inspect project and instance metadata separately, including OS Login flags, project-key blocking and usernames in SSH key metadata.
- Determine why ashinigogoiofficial was added to google-sudoers; Google guest agent can reconcile metadata-managed users/keys.
- Establish and verify an instance-scoped key for brvin before blocking inherited project keys or removing project-level entries.
- Apply a restrictive instance SSH policy only after a fresh independent brvin session succeeds.
- Verify effective sshd -T and auth logs.
- Retain the Google Cloud account identity needed for Cloud Shell/IAM; retiring its Linux account does not delete the cloud identity.

### G3. Sudo retirement
- Remove ubuntu NOPASSWD rule and sudo-group membership only after checking cloud-init's default user configuration and confirming no bootstrap dependency.
- Remove thenewtongs from sudo and retire its explicit NOPASSWD drop-in after its old Codex task is safely closed and no required admin recovery path depends on it.
- Remove ashinigogoiofficial from Google-managed sudo by correcting its metadata/login source; do not merely delete a group membership that the guest agent will re-add.
- Keep brvin's single explicit admin rule; verify with visudo -c, sudo -l -U brvin and sudo -n id -u.
- Keep ubuntu as an unprivileged/locked bootstrap account if cloud-init/image operation requires it; deleting a default system login is not required to achieve one sudo administrator.
- Lock/restrict interactive access for legacy accounts only after SSH metadata and AllowUsers policy are correct.

Never run an account deletion before checking processes, cron, systemd, file ownership, application references and recovery requirements.

## 11. Stage H — final acceptance

- Existing Google VM remains healthy and in the intended project/zone.
- Cloud Shell command brvin connects directly through IAP as Linux user brvin.
- brvin has the sole intended human/automation sudo authority.
- No unintended legacy SSH identity or project-wide key grants access.
- JARVIS can retrieve pinned current memory from GitHub with read-only authentication.
- JARVIS can publish a verified task closeout through the intended scoped write path.
- Offline fallback works and marks memory stale.
- No secrets appear in GitHub, prompts or logs.
- No full documentation repository has been copied to the VM.
- Active source, task database, Codex runtime and required integrations work under brvin.
- Unneeded caches, releases, duplicate backups and obsolete home data have been removed only after checks.
- Disk-space before/after and exact bytes reclaimed are recorded.
- Strict zero-additional-spend gate is respected; actual billing/eligibility claims are backed by evidence.
- Current-state, decisions, progress, runbook and ChatGPT handoff all agree.

## 12. Immediate next actions

1. Finish the GitHub documentation PR that establishes this architecture and supersedes the Oracle proposal.
2. Run a fresh read-only VM inventory of the JARVIS runtime, Git remotes, task DB, active Codex/tmux sessions and GitHub credential metadata.
3. Implement and test the pinned-SHA GitHub memory reader under brvin.
4. Verify an authorized writeback route without exposing the GitHub credential.
5. Preserve and reconcile the old thenewtongs Codex workspace; do not stop its live session yet.
6. Resolve the two archive WAL/SHM differences and remove only a proven redundant backup.
7. Finish local runtime consolidation, disk cleanup, sudo/SSH retirement and final acceptance in that order.

**Final invariant:** JARVIS stays on Google Cloud; GitHub is its authoritative documentation memory; brvin is the sole designated Linux administrator; the VM contains only what execution and operational continuity require.
