# JARVIS Autonomous Executive — Current State

Last updated: 2026-12-16 (Asia/Kolkata)

## V2-01 read-only audit batch 1 — 2026-12-16

Publication: PR #42 merged as `27501f1d360243c46b4cf7911b3891d879644800`; exact-head manifest run 49799490441 and post-merge run 49799550881 passed. This is documentation evidence only.

Audit summary: docs/V2_01_READONLY_AUDIT_BATCH_1_2026-12-16.md. Source report remains on VM at /var/tmp/brvin-v2-01-readonly-20261216T124014Z.txt.

- brvin NOPASSWD sudo works; account is UID/GID 1004.
- VM is Ubuntu 24.04.5, 2 vCPU, 953 MiB RAM, zram and 10 GiB swap. Root has 5.3 GiB free / 82% used.
- Legacy sudo and SSH grants still exist. The sole-designated-admin end state is not achieved.
- Active Codex processes remain under brvin and thenewtongs; brvin tmux brvin-m0-m5 exists. No JARVIS systemd unit found. Preserve all work.
- /home/brvin/jarvis remains on campaign/m1-m5-20261207 at c6087e97ab3e9063750556f667f082f877181ebd with 3 modified source files and untracked Owner Memory integration files/tests. Its origin points to a local source-base.bundle, not a verified GitHub app remote.
- The legacy /home/thenewtongs/brvin-tmp path was not testable in the brvin shell, but privileged inventory found files below it. Resolve path permissions; do not infer deletion.
- SQLite databases/WAL/SHM files and two ~3.0 GB archives were inventoried only; no integrity/freshness check was run.
- /etc/brvin/integrations.d is empty; credential files are present but no active Integration Manager is proven.
- Application tests, provider catalogue/quota/multiplier/billing/no-auto-recharge preflight were not run.

**Status:** V2-01 in progress. Audit batch 1 is evidence only, not implementation acceptance. Next perform read-only path/permissions and dirty-file/process mapping, then plan safe DB/backup checks and test/cost preflight. No destructive action.

## AUTHORITATIVE PROGRAMME V2 OVERRIDE — 2026-12-16

The Owner has confirmed a broader final product direction: B.R.V.I.N. is to become a persistent, autonomous, general-purpose creation and problem-solving intelligence for feasible software, AI/data, infrastructure, integration, automation, research and technical objectives. It must discover and acquire missing capabilities, coordinate specialist work, execute persistently, independently verify outcomes and accumulate tested knowledge. “Build anything” is the north-star ambition, bounded by real access, compute, legal/safety and cost constraints; it is not a guarantee of unlimited compute or universal success.

The active product programme is now V2-00 through V2-14 in docs/PROGRAMME_ROADMAP.md. This explicitly supersedes the former M0–M11 roadmap as the active execution sequence. The former roadmap and matrix are preserved in:
- docs/PROGRAMME_ROADMAP_V1_SUPERSEDED_2026-12-16.md
- docs/ACCEPTANCE_TEST_MATRIX_LEGACY_M0_M11_2026-12-16.md

Do not reuse legacy M0–M11 issue IDs #15–#26 for V2 work. Old code/test evidence remains historical and must be refreshed before transfer to a V2 acceptance claim.

**Owner Memory integration is a separate accepted workstream:** Phases 2–5 read/write integration/publication and VM-native PR #36 round-trip are recorded complete. The specified persistent one-command GitHub round-trip runner remains uninstalled/unaccepted. These facts do not complete the B.R.V.I.N. product or any new V2 phase.

**Historical application baseline only:** the 2026-12-08 campaign reported branch campaign/m1-m5-20261207, commit c6087e97ab3e9063750556f667f082f877181ebd and 412 tests passing in 23.253 seconds. M0 was complete, M1 locally complete, M2 qualified, M3 implemented but semantics alignment pending, M4 partial, M5 controlled lifecycle acceptance passed while production live cancellation was not claimed. M6–M11 were not accepted at that checkpoint. Revalidate all current code, branch, source remote, tests and runtime facts in V2-01; do not claim the old test count is current.

**Next implementation phase:** V2-01 — fresh read-only audit of the existing Google VM, source workspaces, exact repository identity, branches/HEADs, active processes, database/WAL/SHM integrity, backups, sudo/SSH state, model catalogue and cost protections. No destructive migration, cleanup, new Codex campaign, live inference or production service action before this baseline and preservation plan.

**Handoff rule:** update docs/CHATGPT_HANDOFF.md after every meaningful implementation step/action batch and before moving to the next distinct step, as well as on any result, decision, failure, blocker, rollback, context compaction, restart, PR/merge or phase transition. Keep progress/current-state/roadmap/decisions and acceptance matrix synchronized. The handoff must always state exact current evidence and one next action.


## CURRENT AUTHORITATIVE OVERRIDE — Owner Memory GitHub automation accepted (2026-12-15)

Owner Memory Phases 2–5 read/write integration and documentation publication are complete. This overrides older same-day snapshots below that said the VM reader/writer, token authorization or GitHub publication were still pending.

- VM: brvin on cline-dev-vm, workspace /home/brvin/jarvis.
- GitHub: ashini-x via the existing Cloudflare GitHub MCP gateway and protected VM credential at /etc/brvin/credentials/github/GITHUB_PAT_TOKEN. The secret value is never documented.
- Reader: pinned main snapshot b7bd9baca615a90eea754f7cf8b560c674bd7d0f, 11 Git objects and 8 active documents validated; remote-by-default with verified stale-cache fallback; last accepted stale=false.
- Writer: 17 focused tests passed; 435 full regression tests passed in 24.454 seconds; compilation and git diff --check passed; VM writeback CLI exited 0 after exactly one attempt.
- PR #32 merge commit: 200ac9bc4bb3fc604b91e107b40388f499271abb.
- PR #34 merge commit: 122ec292e15a7f0603872ca8807b379a8d467d5b. Its exact head 3a12281d5cc0c888a92c07872d32a88865872af3 passed manifest validation in run 49585580885 / check 152688539609.
- The VM-side read/write path is accepted for Owner Memory. The ChatGPT-connected GitHub integration is a separate authentication path and must never be represented as VM-originated.
- Read the following active files before any future GitHub work: docs/GITHUB_MCP_GATEWAY.md; docs/GITHUB_READ_WRITE_AUTOMATION_PLAYBOOK.md; docs/AUTONOMOUS_EXECUTION_AND_AUTHORITY.md; memory/operating-architecture.md.
- JARVIS must reuse the existing integration, read these documents from GitHub at a pinned SHA, and follow the bounded retry/stop/reconcile procedure. Do not recreate the PAT, gateway, reader or writer without new live evidence.
- Runtime implementation of an autonomous circuit breaker remains a separate acceptance item. Owner Memory completion does not complete application M0–M5 or authorize M6.




> **AUTHORITATIVE CURRENT OVERRIDE — 2026-12-15:** The Owner has explicitly directed that B.R.V.I.N. remain on Google Cloud. The Oracle A1 proposal later in this historical file is superseded and must not be executed. The existing Google Compute Engine VM cline-dev-vm remains the execution host. GitHub Owner Memory Hub is the authoritative curated documentation/memory source; the VM retains runtime, tools, credentials, active workspace, operational databases/process state and a small last-known-good memory cache. The designated human/automation Linux administrator is brvin. Legacy Linux accounts and sessions remain in transition until their work, keys, sudo paths and dependencies are safely retired. See memory/operating-architecture.md and docs/GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md.

## Current live transition evidence — 2026-12-15

- Google Cloud project: project-90db7be4-619f-4ed7-89b; zone us-central1-a; instance cline-dev-vm.
- Cloud Shell identity ashinigogoiofficial@gmail.com is separate from the Linux account with the same local-part and remains needed for Google Cloud administration.
- Cloud Shell command ~/bin/brvin connects directly through IAP as Linux user brvin. Direct login reports UID/GID 1004, home /home/brvin, and sudo -n whoami returns root.
- SSHD AllowUsers rule in /etc/ssh/sshd_config.d/00-local-access-hardening.conf was extended to include brvin while retaining thenewtongs and ashinigogoiofficial. Old access is not yet retired.
- sudo remains available to four named Linux accounts at last audit: brvin, thenewtongs, ashinigogoiofficial and ubuntu. brvin is the intended sole designated human/automation admin, but this end state is not yet achieved. The ubuntu account has both sudo-group membership and an explicit cloud-init NOPASSWD rule. google-sudoers currently includes ashinigogoiofficial and brvin.
- thenewtongs still owns active tmux session brvin-final-codex and Codex processes operating from /home/thenewtongs/brvin-tmp. Preserve and checkpoint before retiring the account or home.
- brvin has existing active tmux sessions brvin-m0-m5 and brvin-m0-m5-closeout. Do not kill or duplicate them during migration.
- Disk audit: 29 GB root filesystem, about 23 GB used. After removing only /home/thenewtongs/.npm/_cacache, free space increased from about 5.1 GB to about 5.5 GB; the old npm cache now occupies about 420 KB.
- /home/brvin is about 1.5 GB; /home/thenewtongs about 2.9 GB; /home/ashinigogoiofficial about 32 KB; /home/ubuntu about 20 KB.
- Two approximately 2.8 GB backups exist at /var/backups/brvin-migration-20261215T055959Z and /var/backups/brvin-migration-20261215T060239Z. Both contain 50,873 tar entries; only the SQLite logs_2.sqlite-shm and logs_2.sqlite-wal entries differ. The later archive's recorded SHA256 check passed. They are not yet proven interchangeable; do not delete either until WAL/SHM freshness and SQLite consistency are resolved.
- The GitHub-first architecture and runbook are documented. The VM-side memory reader/writer has not yet been implemented or accepted. Previously documented VM GitHub write attempts returned HTTP 403; verify current identity and scope before relying on writeback.

## Immediate next steps — Google Cloud GitHub-first migration

1. Merge the GitHub documentation PR only after exact-head manifest validation and review.
2. Perform a fresh read-only VM audit of /home/brvin/jarvis and /home/thenewtongs/brvin-tmp, source remotes, uncommitted changes, databases, credentials metadata, Codex processes and tmux sessions.
3. Implement GitHub retrieval at a pinned commit SHA using the explicit manifest allowlist; prove no full repository clone is needed.
4. Verify VM-side write permission separately and implement task closeout/current-state writeback without exposing secrets.
5. Preserve and reconcile the old Codex session and workspace before changing ownership or deleting data.
6. Inspect the two backup WAL/SHM differences and remove only a proven redundant archive.
7. Clean unused Codex releases and workspace duplicates only after reference checks and backups.
8. Retire unnecessary sudo/SSH access from legacy Linux accounts after Google metadata-managed keys and cloud-init dependencies are resolved.
9. Lock/remove obsolete Linux accounts and homes only after no process, systemd job, scheduled task or application dependency remains.
10. Record measured disk recovery, final admin/SSH state and acceptance evidence in GitHub.

Detailed operating architecture: docs/GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md  
Detailed runbook: docs/GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md  
Session evidence: docs/SESSION_UPDATE_2026-12-15_GOOGLE_CLOUD_GITHUB_FIRST.md

Historical baseline last updated: 2026-12-07 (Asia/Kolkata)

## V2-00 documentation/governance closeout — 2026-12-16

- PR #39 merged: https://github.com/ashini-x/owner-memory-hub/pull/39.
- Exact PR head: \`1a8095786e70c8aa3f30b0490bee4bc2ceac8aca\`.
- Exact-head validation run 49797142684 passed.
- Merge commit: \`c32109611093b93bd5d4ec65e4b9064798c88408\`.
- Post-merge validation run 49797234104 passed.
- New V2 roadmap, product vision, capability acquisition specification, V2 acceptance matrix and synchronized handoff are verified on main.
- V2-01 is tracked by https://github.com/ashini-x/owner-memory-hub/issues/40.
- V2-00 is documentation/governance complete only. No application/runtime code, VM, DB, production service, billing or inference changed in this phase.
- Next work is V2-01 read-only runtime/VM/source revalidation; preserve active sessions, old workspaces, databases/WAL/SHM and backups.

## Overall

**M0 documentation baseline complete.** PR #27 is merged into `main` and both exact-head PR validation and post-merge `main` validation passed. This is not a claim that the JARVIS runtime or full product has been implemented.

## New accepted Owner decision — dedicated VM administrator identity (2026-12-07)

The Owner has accepted a separate B.R.V.I.N. Linux identity:
- Human Owner remains `thenewtongs` with home `/home/thenewtongs`; existing account and working environment must remain intact.
- B.R.V.I.N. service/admin account is `brvin` with target home `/home/brvin`.
- `brvin` must receive unrestricted passwordless sudo (`NOPASSWD: ALL`), giving standing VM-wide super-administrator capability without a second UID-0/root account.
- B.R.V.I.N. must be able to access and use all VM-resident operational API keys/service credentials needed for its responsibilities. Credential values must never be printed, logged or committed; deliver them through protected service credential storage.
- Run the persistent runtime and managed Codex controller as `brvin` after a verified migration.

**Implemented and Owner-verified on 2026-12-07:** Linux account `brvin` exists with UID/GID 1004 and home `/home/brvin`; `/etc/sudoers.d/90-brvin-admin` grants `NOPASSWD: ALL`; `visudo -c` passed; and `sudo -n id -u` run as `brvin` returned `0`. The human Owner account `thenewtongs` and its existing passwordless sudo rule remain intact. **Still pending:** importing operational credentials, implementing the automatic integration registry, migrating runtime ownership and running Codex under `brvin`, and persistent-service acceptance.

Canonical design and migration checks: `docs/VM_ADMIN_IDENTITY_AND_CREDENTIAL_AUTHORITY.md`.

## Repository and programme
- Documentation repository: `ashini-x/owner-memory-hub` (private).
- Project slug: `brvin-jarvis`; project ID: `a1a0c13b-7e4a-4a5a-9e65-7b5f7d4c8a21`.
- Workstream slug: `jarvis-autonomous-executive`; workstream ID: `b7e3c2d1-4a95-4c23-8f6b-2d7a91f0c345`.
- Documentation branch `docs/brvin-jarvis-program-20261206` was squash-merged through PR #27: https://github.com/ashini-x/owner-memory-hub/pull/27.
- Final PR head `0f52e037dce920637f8641282e2c43d236979547` passed exact-head validation run `47672684142`.
- Merge commit: `48012b41b03a59db6af161d0afba5d0e18e837e2`.
- Post-merge `main` validation run `47675315565` passed.
- Application directory: `/home/thenewtongs/brvin-tmp`.

## Verified bootstrap facts
- VM audit supplied by Owner on 2026-12-06 reported Linux user `thenewtongs`, host `cline-dev-vm`, Codex CLI `0.174.0`, Cline `3.0.76`, Node `v22.23.5`, npm `10.9.9`, approximately 953 MiB RAM and 10 GiB swap.
- The audit reported `/home/thenewtongs/brvin-tmp`, branch `main`, HEAD `9fa10a4`, clean worktree at audit time.
- Connected Cloudflare API inspection identified Worker `freemodel-proxy`; the account workers.dev subdomain returned as `thenewtongs`. Exact endpoint: `https://freemodel-proxy.thenewtongs.workers.dev/v1`.
- Authenticated catalogue request through the proxy passed.
- One authenticated Responses API request for exact model `gpt-6.2-astra`, reasoning medium, passed with marker `BRVIN_FREEMODEL_RESPONSES_OK`; a later repeat timed out with no response bytes.
- Actual Codex CLI smoke task passed and printed `BRVIN_FREEMODEL_CODEX_OK`.
- Owner subsequently confirmed Codex TUI opened showing GPT-6.2 Astra and Medium after managed app-server restart with credential-loaded environment.

## Not yet verified
- Native B.R.V.I.N. provider request after latest provider configuration.
- Live catalogue metadata and current eligibility for `gpt-6-luna`, `gpt-6.2-astra` and secondary candidates.
- Real context windows, plan multipliers and account quota for each candidate.
- Final Tier 1/2/3 benchmark ranking and activation.
- Codex unattended full-access mode and no-routine-approval configuration.
- Programmatic B.R.V.I.N.-managed Codex task create/monitor/cancel/resume.
- Autonomous runtime, systemd service, web UI, memory integration, voice/vision and final end-to-end objective.
- Exact Git remote for the VM-hosted Python JARVIS application must be checked on the VM before associating it with `parmar-ai` or another repository.

## Immediate work sequence
1. M0 is complete; no further documentation-merge work is pending.
2. Complete the remaining M1 credential/provider baseline: trace the durable source of `FREEMODEL_API_KEY`, inspect Codex/Cline/MCP configuration with values redacted, import the existing integrations into the canonical registry, and verify authenticated use under `brvin`. The `brvin` account and unrestricted passwordless sudo are already implemented and verified.
3. Run model-candidate benchmark (M2).
4. Freeze/activate the three-tier policy only after eligibility and benchmark evidence.
5. Build unified executive intelligence and managed Codex orchestration under the `brvin` service identity.

## Continuity rules
- Linux user is exactly `thenewtongs`; home is `/home/thenewtongs`.
- Never reveal API keys or secrets.
- Preserve current VM, app files, SQLite data, backups, Cline setup, SSH config and Worker proxy.
- Do not treat Codex smoke success as proof that native B.R.V.I.N. routing works.
- Update this file and `docs/CHATGPT_HANDOFF.md` whenever state or next gate changes.

## GitHub phase tracking
- M0: https://github.com/ashini-x/owner-memory-hub/issues/15
- M1–M11: issues #16–#26, linked from `docs/PROGRAMME_ROADMAP.md`.
- Native GitHub milestone creation is not available through the connected action set; dedicated phase issues are the active tracking records.


## Dedicated administrator identity documentation merge — 2026-12-07

- PR #28: https://github.com/ashini-x/owner-memory-hub/pull/28
- PR head: `7b72be478ed0a9f283c21e310519a07fb540cb09`
- Squash merge commit: `029cdc6453c29c6df97f01a548a547b6f0cd057d`
- The merged identity specification and related updates are present on `main`.
- Post-merge workflow lookup returned no workflow runs and the combined commit-status lookup returned no checks. Therefore no CI pass is claimed for PR #28.

The decision is documented and merged; the `brvin` Linux account, sudoers rule, credential access and runtime migration are still pending actual VM implementation and acceptance.


## VM administrator identity baseline audit — Owner-provided, 2026-12-07

Read-only audit from `cline-dev-vm`:

- Current login: `thenewtongs`, UID/GID 1003; supplementary groups include `sudo` and `users`.
- `thenewtongs` has working non-interactive sudo. `sudo -n -l` reports both the normal sudo-group grant and `(ALL : ALL) NOPASSWD: ALL`.
- Existing sudoers drop-in: `/etc/sudoers.d/90-thenewtongs-brvin`, containing `thenewtongs ALL=(ALL:ALL) NOPASSWD: ALL`. Preserve this for Owner recovery/maintenance.
- `brvin` account does not exist; `/home/brvin` does not exist.
- Existing project directory: `/home/thenewtongs/brvin-tmp`; existing launcher: `/home/thenewtongs/bin/brvin-codex`.
- Codex CLI: `0.174.0`; executable: `/home/thenewtongs/.local/bin/codex`.
- Existing tmux session `brvin-final-codex` is attached. The audit observed multiple Codex-related processes. Do not stop or disrupt them as part of account creation.
- No matching B.R.V.I.N./Codex/Cline systemd service was listed in the audit.
- Resources at audit time: 953 MiB RAM total, approximately 576 MiB available, 10 GiB swap with 114 MiB used; root disk 29 GiB total, 15 GiB used, 14 GiB free.
- The audit's mandate-file `NOT_FOUND` result is inconclusive because the displayed command contained a hidden formatting character in the filename. The earlier file search had found `/home/thenewtongs/BRVIN_JARVIS_FINAL_MASTER_MANDATE.md`; recheck using the exact literal path before relying on the file.

**Next action:** trace the FreeModel key source, structurally inspect Codex/Cline authentication and MCP configuration with values redacted, and establish the canonical integration registry. Do not migrate application data or interrupt the live Codex session yet.


## B.R.V.I.N. Linux administrator account creation — Owner-provided verification, 2026-12-07

**Step 2: complete on the VM.** The Owner supplied the complete command output confirming:

- Created Linux user/group `brvin`, UID/GID `1004`, supplementary group `users`, home `/home/brvin`, shell `/bin/bash`.
- Installed `/etc/sudoers.d/90-brvin-admin` with `brvin ALL=(ALL:ALL) NOPASSWD: ALL`.
- `visudo -cf` parsed the temporary rule successfully and `visudo -c` parsed the complete sudoers configuration, including the existing Owner rule.
- As `brvin`, `sudo -n id -u` returned `0`; unrestricted passwordless privilege escalation is verified.
- The existing `thenewtongs` account's `sudo -n id -u` also returned `0`; Owner recovery/admin access remains intact.
- The existing `/etc/sudoers.d/90-thenewtongs-brvin` rule was preserved.
- The existing Codex processes, tmux session, application workspace and credentials were not migrated or modified by this step.

**Current boundary:** The separate account and sudoers authority are implemented and verified. Credential inventory/access, runtime ownership migration, B.R.V.I.N.-managed Codex operation and persistent service are still pending. Do not claim those later stages are complete.


## Current credential/integration inventory — Owner-provided, 2026-12-07

The first read-only credential inventory was supplied by the Owner. No secret values were displayed.

**Existing identity and permissions**
- `thenewtongs`: UID/GID 1003, groups include `sudo` and `users`; retains working passwordless sudo.
- `brvin`: UID/GID 1004, home `/home/brvin`, shell `/bin/bash`; unrestricted passwordless sudo installed in `/etc/sudoers.d/90-brvin-admin`. Owner verified as `brvin` that `sudo -n id -u` returns `0`.
- Direct file access from `brvin` to the Owner's private Codex/Cline/SSH/application paths currently fails; privileged import is required and available through sudo.

**Discovered credential/configuration candidates**
- `/home/thenewtongs/.codex/auth.json` — 4,038 bytes, mode 0600, Owner-owned.
- `/home/thenewtongs/.codex/config.toml` — 494 bytes, mode 0600, Owner-owned.
- `/home/thenewtongs/.cline/data/settings/providers.json` — 295 bytes.
- `/home/thenewtongs/.cline/cli-node-extra-ca-certs.pem` — 502,293 bytes, mode 0600; trust bundle candidate.
- Running Codex PIDs 98957 and 99039 expose the environment variable name `FREEMODEL_API_KEY`; PID 92083 did not. Values were not shown.
- The variable name was not found in the inspected `.bashrc`, `.profile` or `/etc/environment`; its durable source remains unknown.
- No matching service units were found by the audit's B.R.V.I.N./Codex/Cline service-name filter.
- The audit did not enumerate every MCP settings filename; a full filename-only scan remains pending.
- `wrangler`, `gcloud` and `ssh` executables were found; `gh` and `cloudflared` were not found on the inspected PATH. This does not prove that their credentials or MCP integrations are absent.

**Next required work**
1. Trace the source/injection path of `FREEMODEL_API_KEY` for the running Codex processes without displaying its value.
2. Inspect Codex auth/config and Cline provider/MCP config structure with all values redacted; enumerate all relevant MCP config files.
3. Create the canonical registry at `/etc/brvin/integrations.d/` and credential store at `/etc/brvin/credentials/`.
4. Import current sources and verify authenticated FreeModel/Codex use under `brvin` before retiring old sources.
5. Implement and test automatic future API/MCP manifest discovery, onboarding, credential rotation/revocation and restart reconciliation.

The automatic registry is specified in `docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`. It is not yet implemented.


## Automatic API/MCP integration registry documentation merge — 2026-12-07

- PR #29: https://github.com/ashini-x/owner-memory-hub/pull/29
- PR head: `d6826b77ff49301ab5fe139683ff0161f41c9b4b`
- Exact-head validation run `47735883769`: passed (manifest validation and negative tests).
- Squash merge commit: `222ce9d28a1554465db87498abaa000939da6e8a`.
- Canonical specification: `docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`.
- The specification and linked roadmap, authority, engineering standard, test matrix, memory and handoff updates are merged. The live Integration Manager/registry has not yet been implemented.
- Post-merge push workflow lookup did not yet return a run; do not claim post-merge validation passed until separately observed.


## Repository-wide Owner username and FreeModel hostname spelling audit — 2026-12-07

A full repository scan was performed against the `main` Git tree snapshot `21e7797dc3e1b9357cc227b798210f04fa804b30`:
- 50 tracked text/configuration files were fetched and scanned: 33 Markdown/MDX documents and 17 JSON/YAML/TOML/TXT/MJS files.
- The incorrect double-`n` variant of the Owner username was found in five B.R.V.I.N. documents: `projects/brvin-jarvis/memory/progress.md`, `projects/brvin-jarvis/memory/project-memory.md`, `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/memory/current-state.md`, `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/CHATGPT_HANDOFF.md`, and `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/INTEGRATION_REGISTRY_AND_AUTO_ONBOARDING.md`.
- All occurrences were corrected to the canonical Linux username `thenewtongs`, including the historical sudoers filename reference.
- The incorrect FreeModel Worker host in the ChatGPT handoff was corrected to `https://freemodel-proxy.thenewtongs.workers.dev/v1`.
- Live Cloudflare account API inspection verified account workers.dev subdomain `thenewtongs` (11 exact characters), confirmed Worker script `freemodel-proxy` exists, and reported its workers.dev subdomain enabled.
- A second scan of all 50 current `main` text files after the corrections returned zero incorrect username or Worker-host occurrences.

This was a documentation-only spelling correction. No Cloudflare Worker configuration, deployment, VM account, credential or running process was changed by the audit.


## FreeModel credential source match and canonical import — Owner-provided verification, 2026-12-07

The Owner supplied the completed import and verification output:

- Source `/home/thenewtongs/.config/brvin/freemodel.env` matched the live `FREEMODEL_API_KEY` values in Codex PIDs `98957` and `99039`, compared in memory; no value was displayed.
- Imported successfully to `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`.
- `/etc/brvin`, `/etc/brvin/credentials` and `/etc/brvin/credentials/freemodel`: `root:brvin`, mode `0750`.
- Destination credential: `root:brvin`, mode `0440`, 51-byte value.
- A read test as `brvin` passed. Original source remains unchanged.
- The canonical credential path is now created and usable by the dedicated administrator identity. This does not yet prove an authenticated FreeModel request, a migrated Codex provider configuration, or native B.R.V.I.N. inference.

**Current boundary:** separate `brvin` account and unrestricted passwordless sudo are verified; the FreeModel credential source match, protected import and `brvin` read access are now also verified. Still pending: authenticated provider smoke under `brvin`, inspection/import of Codex and Cline auth/provider/MCP configuration, integration manifests/schema/manager and automatic onboarding, managed Codex/runtime migration, and persistent-service acceptance.

**Immediate next action:** run a bounded authenticated `GET /v1/models` request as `brvin` using only the canonical credential file. Report status/metadata only. Then continue configuration inventory and migration planning without disturbing the existing Owner-side Codex runtime.


## B.R.V.I.N. FreeModel inference under dedicated Linux identity — Owner-provided verification, 2026-12-07

The Owner ran a bounded authenticated Responses API request from `cline-dev-vm` as Linux user `brvin`, reading only the protected credential at `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`. No credential value was displayed.

Verified output:
- Authenticated `GET /v1/models` as `brvin`: HTTP 200, valid JSON, 23 models returned, including `gpt-6.2-astra`, `gpt-6-luna`, and `gpt-6-astra`.
- Authenticated `POST /v1/responses` as `brvin`: HTTP 200, valid JSON.
- Exact requested model: `gpt-6.2-astra`; requested reasoning effort: `medium`.
- Response ID: `resp_64a272ab3ee9d6f3dda36bac`.
- Model returned the expected marker `BRVIN_NATIVE_INFERENCE_OK`; acceptance check passed.
- The initial Python `urllib` request without a descriptive User-Agent received Cloudflare Error 1010; repeating with `User-Agent: brvin-jarvis/0.1` succeeded. This is a client-signature/browser-integrity issue, not evidence of a missing GitHub or Cloudflare VM connection.

**What this proves:** DNS and outbound HTTPS from the VM, Cloudflare Worker proxy access, protected credential readability by `brvin`, FreeModel authentication, model catalogue retrieval, and a real Responses API inference request under the dedicated `brvin` identity.

**What it does not yet prove:** integration into the B.R.V.I.N. application/runtime, Codex provider migration or managed Codex execution under `brvin`, unattended orchestration, a persistent service, or GitHub/Cloudflare app access from the VM.

**Connector boundary:** GitHub (authenticated login `ashini-x`) and Cloudflare are available as ChatGPT-side connected apps in this session. Those connections do not automatically install credentials, CLIs, MCP servers, or permissions on `cline-dev-vm`. VM-side GitHub and Cloudflare integration remains to be inventoried and implemented separately.

**Next M1 gate:** perform a read-only, value-redacted inventory of Owner and `brvin` Codex/Cline/provider/MCP configuration, executable availability, credential/config filenames and service units. Preserve the live Owner Codex processes and all existing source files. Then design and test the VM-side GitHub/Cloudflare integration path and registry manifests before enabling services or migrating ownership.


## Latest VM integration audit and native inference verification — Owner-provided, 2026-12-07

**Verified under brvin:** the protected FreeModel credential is readable; authenticated GET /v1/models returned HTTP 200 with 23 models; authenticated Responses API inference using gpt-6.2-astra and medium reasoning returned HTTP 200 and BRVIN_NATIVE_INFERENCE_OK.

**Latest read-only configuration inventory:**
- Owner Codex: /home/thenewtongs/.codex/config.toml selects gpt-6.2-astra, provider freemodel, Responses protocol and the correct Cloudflare Worker proxy. Its parsed MCP server map is empty.
- B.R.V.I.N. Codex: /home/brvin/.codex/config.toml does not exist.
- Owner Cline: /home/thenewtongs/.cline/data/settings/providers.json selects provider cline and model cline-free/nemotron-3.5-super-vl; no /home/brvin/.cline exists.
- Owner provider metadata /home/thenewtongs/.config/brvin/provider.json names gpt-6-astra, while active Codex config and the successful brvin inference use gpt-6.2-astra. Reconcile this before production routing.
- Cached Codex Cloudflare MCP manifest points to https://mcp.cloudflare.com/mcp using remote Streamable HTTP. The GitHub plugin cache has an installation marker, but no active VM-side authenticated GitHub session has been demonstrated.
- /home/thenewtongs/.config/git/github-relay-auth exists (158 bytes); its format exposes an extraHeader field name, but the consuming program and authentication meaning are not yet established. No value was displayed.
- Wrangler is present in the Owner's Node v22.23.5 installation at /home/thenewtongs/.nvm/versions/node/v22.23.5/bin/wrangler. gh and cloudflared were not found in the inspected PATH. SSH inventory showed only known-host files and no SSH keypair.
- /etc/brvin/integrations.d/ exists and is empty; the FreeModel credential directory contains the canonical credential.
- No matching B.R.V.I.N./Codex/Cline/Cloudflare systemd service was found. The observed Owner Codex processes (PIDs 92083, 98957, 99039 and 99279) remain running and must not be interrupted during migration.

**Architecture consequence:** a persistent authenticated Owner-to-B.R.V.I.N. request/response channel is now an explicit critical-path requirement under M6/M8. The FreeModel proxy is an inference route, not a remote VM command channel. ChatGPT-side GitHub/Cloudflare connectors do not transfer their sessions or credentials into the VM.

**Next gate:** design the zero-additional-cost remote control channel and validate its threat model/transport; then finish the M1 integration inventory and brvin Codex bootstrap, implement M5/M6, and preserve all Owner-side sources until B.R.V.I.N.-owned acceptance passes.


## Approved two-tranche execution decision — 2026-12-07

Owner-selected sequence: first complete the M0–M5 tranche with one Codex CLI engineering campaign running as `brvin` inside tmux, using the existing FreeModel proxy. M0 is already complete; the campaign must finish M1, M2, M3, M4 and M5 in order, continuing independent work when an external criterion is blocked. GitHub/Cloudflare VM-side MCP/API installations, the Integration Manager and the persistent Owner remote-control channel are deferred to M6. M6–M11 begin only after the M0–M5 closure report is reviewed.

M1/M6 acceptance boundary is clarified: M1 inventories GitHub/Cloudflare/Cline/MCP material and establishes the FreeModel/Codex baseline; it does not require live GitHub/Cloudflare MCP/API onboarding or an automatic API/MCP registry watcher. Those are tested in M6 (AT-M6-08 through AT-M6-16).

Codex must use the installed 0.174.0 version's verified full-access/no-approval option after inspecting exact local help, run as `brvin`, avoid disturbing Owner processes, persist checkpoints, operate sequentially on the 1-GB VM, and never expose secrets. Genuine external credentials/OAuth/permissions/quota/model eligibility cannot be fabricated. Prepare local evidence and documentation updates during Tranche A; synchronize via GitHub once the VM-side GitHub integration is established in M6.

Latest VM evidence remains: `brvin` identity/sudo verified; protected FreeModel key imported; authenticated catalogue (23 entries) and native `gpt-6.2-astra` Responses API inference passed. Owner Codex is configured, but `/home/brvin/.codex/config.toml` is absent and a real Codex task under `brvin` remains an M1 requirement. Owner provider metadata still reports `gpt-6-astra`; reconcile it before routing.


## Owner-directed access bootstrap update — 2026-12-07

The Owner has changed the earlier sequencing decision: **establish VM-side GitHub and Cloudflare MCP access, with the broadest required account/repository read-write permissions, before beginning the M1–M5 autonomous campaign.** This is a prerequisite/bootstrap task, not the M6 Integration Manager milestone. M6 still owns automatic manifest-based onboarding, credential lifecycle/reconciliation, the complete host-tool plane and the persistent Owner request/response channel.

### Required bootstrap

- Configure the official GitHub MCP endpoint/client under the dedicated `brvin` Codex home, using a supported OAuth or token flow that can provide the Owner's intended full repository administration capabilities.
- Configure Cloudflare's official remote API MCP endpoint `https://mcp.cloudflare.com/mcp` under the same `brvin` Codex home and complete OAuth authorization for the intended Cloudflare account and required account/zone/Workers/DNS permissions.
- Keep credentials under protected `/etc/brvin/credentials/<integration-id>/` or Codex's private OAuth credential store. Never commit, display or put secrets in prompts/logs.
- Enable Codex live web search where the configured FreeModel provider/runtime supports it; test this independently from direct shell internet connectivity. The command-line network and hosted web-search tool are separate capabilities.
- Verify actual network family support from the VM for each destination. Do not assume the VM is IPv6-only or dual-stack without `ip -4/-6 route`, DNS and `curl -4/-6` evidence. Do not assume all GitHub endpoints support IPv6 merely because GitHub's Meta API publishes IPv6 ranges.
- Inspect the existing `/home/thenewtongs/.config/git/github-relay-auth` file without showing its value; identify its consumer, relay base URL, DNS name and actual purpose before altering it.

### Cloudflare account audit performed from the connected ChatGPT Cloudflare integration

- One account and one active zone were visible: `brvin.in`.
- DNS records contained the direct `vm.brvin.in` AAAA record and existing mail/web records, but no hostname identifiable as a GitHub relay.
- Worker routes for `brvin.in` were empty.
- The only Worker custom domain returned was `brvin.in` attached to `brvin-web`.
- The Worker script inventory contained no script named `github-relay` or `github-proxy`.
- No DNS, Worker, route, secret or production resource was changed during this audit.
- This proves only what is present in the currently connected Cloudflare account/zone. It does not identify the VM-local relay configuration or prove the historic mechanism was never present elsewhere.

### Permission boundary and evidence

The connected ChatGPT GitHub integration currently reports admin/push/pull/maintain permissions for the five visible repositories: `parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub` and `testv1`. Those permissions are not inherited by the VM or Codex.

The connected Cloudflare integration identifies the Owner's Cloudflare user and can read account, zone, DNS and Worker inventories. Cloudflare's documented OAuth baseline is `user:read` and `account:read`; `whoami` does not expose effective permissions. Therefore do not claim full Cloudflare write access until the separate Codex OAuth authorization and required scope grants have been completed.

### IPv6 and GitHub relay decision

GitHub's current REST Meta documentation states that its metadata includes both IPv4 and IPv6 addresses but explicitly warns that not all GitHub features support IPv6. The VM must test the exact hosts/protocols it uses (GitHub MCP, API, git HTTPS, OAuth/device flow, raw/release downloads) before any relay change.

Do not create, delete or repoint DNS records as a guess. If tests show that one or more required GitHub endpoints are inaccessible over the VM's available address family, inspect and validate the existing relay design first. Only then implement the smallest authenticated Cloudflare Worker/custom-domain bridge required for those endpoints, with allowlisted upstream hosts, strict method/path handling, no generic open proxy, no token logging, and rollback. A Cloudflare DNS record alone is not an application-layer GitHub proxy.

### Tranche order after this update

1. Complete this one-time GitHub/Cloudflare/web-search/network access bootstrap under `brvin`.
2. Deliver the complete documentation bundle locally from `owner-memory-hub` (and verify its commit SHA).
3. Execute M1 through M5 as the previously approved single autonomous Codex campaign.
4. Only after the M0–M5 closure report, enter M6–M11.


## Account authority verification — 2026-12-07

A further read-only audit of the connected app identities confirmed:

- GitHub App installation for `ashini-x` has `repository_selection: all`; the five repositories currently listed to this connected session (`parmar-ai`, `askmoina-voice`, `brvin-teachers`, `owner-memory-hub`, `testv1`) each report `admin=true`, `push=true`, `pull=true` and `maintain=true`.
- Cloudflare account membership for the Owner's user reports **Super Administrator - All Privileges**, including edit permissions for Workers, DNS records, zones, account members and billing.
- The Cloudflare membership role is not the same as a Codex MCP OAuth grant. Codex must complete its own authentication and the actual scope must be verified there.
- Full Cloudflare account authority includes billing and purchasing operations. B.R.V.I.N. remains bound by the Owner's strict ₹0/month directive: do not buy, subscribe, enable paid products, allocate billable resources or create paid infrastructure.
- These checks did not modify GitHub, Cloudflare DNS, Workers, deployments, billing or VM processes.


### Additional relay/source-code inspection — 2026-12-07

A read-only scan of the deployed Worker script bundles found no dedicated Worker named `github-relay` or `github-proxy`. No route exists under the visible `brvin.in` zone, and no DNS record named for a GitHub relay was returned. The `freemodel-proxy` Worker is pinned to `https://freemodel.in`; it is not a GitHub relay.

The deployed `parmar-ai` Worker bundle does contain the application's BRVIN provider connection wizard compiled from `src/brvin/connect-wizard.ts`. That code calls `https://api.github.com` and `https://api.cloudflare.com/client/v4` directly and implements application-level GitHub App / Cloudflare OAuth connection flows, permission checks, and encrypted storage in the application's D1 database. It is a product connector, not proof of an IPv6 relay or a generic GitHub reverse proxy. The local `/home/thenewtongs/.config/git/github-relay-auth` file's consumer and relationship to this wizard remain unknown.

Do not alter the zone's DNS records or Workers based on the relay assumption. First inspect the local file structure with values redacted, identify the consuming process and configured URL, and test exact VM connectivity per address family. GitHub's own Meta API documentation warns that although it publishes IPv4 and IPv6 ranges, not all GitHub features support IPv6.

Source inspected: `ashini-x/parmar-ai/src/brvin/connect-wizard.ts` (default branch), and the current deployed `parmar-ai` Worker bundle.

## Cloudflare account separation clarification — Owner correction, 2026-12-07

The Owner clarified that the GitHub Git relay Worker belongs to a separate Cloudflare account named **VM Infrastructure**, accessed using the same email identity. That account is distinct from the account currently exposed by the connected ChatGPT Cloudflare integration.

The Owner supplied the complete `github-git-relay` Worker source. It is a private, authenticated, read-only Git Smart HTTP relay:
- Fixed upstream origin: `https://github.com`.
- Allowed owner: `ashini-x`.
- Requires `x-relay-key` matched against Worker secret `RELAY_KEY`.
- Allows Git discovery, `git-upload-pack`, HEAD and object GET/HEAD only.
- Blocks Git receive/push and redirects; deliberately does not forward the relay key.
- Health endpoint `/healthz` is public and reports a read-only service marker.

This is a Git clone/fetch relay, not a general GitHub REST API proxy or GitHub MCP endpoint. Do not replace or broaden its behaviour as part of the access bootstrap without a new threat-model decision. Test the VM's existing remote/relay URL and key consumer; preserve the relay key without showing it.

The prior connected-account audit returned only the other Cloudflare account and therefore **did not establish that the VM Infrastructure account lacked the relay**. No Worker, DNS record or route in VM Infrastructure has been inspected by ChatGPT yet. The user must add the VM Infrastructure Cloudflare account as a second ChatGPT Cloudflare connection where supported. Once visible, inspect only that account's Worker, custom domains/routes, DNS records and bindings; the user reports that it contains only `github-git-relay`.

Distinguish two auth planes:
1. ChatGPT-side Cloudflare connection: enables this conversation to inspect the VM Infrastructure account.
2. VM-side Codex Cloudflare MCP OAuth: separately required for Codex on the VM; it is not automatically shared with ChatGPT.

Do not ask the Owner to paste `RELAY_KEY`, API tokens, OAuth tokens or any secret. Keep the strict ₹0/month directive.

## Corrected GitHub relay account topology — Owner clarification, 2026-12-07

The earlier Cloudflare audit covered only the Cloudflare account currently exposed to ChatGPT's connected Cloudflare app. The Owner has clarified that the existing Git relay is deployed in a **separate Cloudflare account named `VM Infrastructure`**, under the same email identity. That account is not currently visible to the connected Cloudflare app in this ChatGPT session. Therefore the earlier observation of no GitHub relay Worker/hostname applies only to the inspected primary account and must not be interpreted as absence of the second account's relay.

The separate account contains the Worker `github-git-relay`. The Owner supplied its deployed Worker source for review. Its stated design:
- fixed GitHub upstream origin (verify the actual deployed JavaScript string; the pasted rich-text representation displayed the origin as a Markdown link);
- repository owner allowlist restricted to `ashini-x`;
- repository path constrained to `/{owner}/{repository}.git/...`;
- private `RELAY_KEY` checked against the incoming `x-relay-key` header using constant-time comparison;
- relay key deliberately removed before forwarding;
- allows Smart HTTP discovery only for `service=git-upload-pack`, POST `/git-upload-pack`, plus HEAD/object GETs;
- rejects other methods/paths and blocks upstream redirects;
- therefore this is a private **read-only Git clone/fetch relay**, not a Git push relay, GitHub REST API proxy, GitHub OAuth endpoint, or GitHub MCP server.

**Decision:** preserve and continue using this existing relay for Git clone/fetch through its configured hostname and key. Do not modify its code, DNS, secret or route during bootstrap unless a specific connectivity test proves correction is required. Do not request or copy the relay key into ChatGPT or model prompts.

**MCP remains separate:** register the official local GitHub MCP Server under the `brvin` Codex home and use its built-in OAuth device-code flow for GitHub API/repository operations. Register Cloudflare API MCP at `https://mcp.cloudflare.com/mcp` and authorize the Cloudflare identity; then enumerate accessible account IDs and explicitly select/verify the `VM Infrastructure` account before managing resources. The same email address does not prove both Cloudflare accounts are exposed to every connected app.

**Network requirement:** test DNS, IPv4 and IPv6 separately. Preserve the relay if direct GitHub connectivity fails. The relay is a working workaround for Git transport, not a generic solution for GitHub API or MCP traffic.


## VM network and tmux evidence — Owner-provided, 2026-12-07

- tmux session `thenewtongs:brvin-final-codex`: detached, preserved, pane contains a live process.
- tmux session `brvin:brvin-m0-m5`: detached, preserved, pane contains a live process.
- No sessions existed for the other checked accounts. No inactive/dead-pane sessions were found to close.
- Active process inventory for `brvin`: tmux server PID 128669, Codex PID 128670, child Codex processes PIDs 128713 and 128793. Preserve them; do not start a duplicate Tranche A Codex process or kill/restart either session.

**Owner's network probe results:**
- Forced IPv4 requests to `github.com`, `api.github.com`, `api.githubcopilot.com` and `mcp.cloudflare.com` all timed out connecting to TCP/443.
- Forced IPv6 lookups for GitHub hosts `github.com`, `api.github.com`, `api.githubcopilot.com` failed with curl error 6 (could not resolve host).
- Forced IPv6 request to `mcp.cloudflare.com` reached Cloudflare over IPv6 and received HTTP 401, confirming DNS/TLS/network reachability to that MCP endpoint; authentication is not yet established.
- These results show IPv4 connection failures in this probe and a GitHub IPv6 DNS-resolution failure. They do **not** establish that every destination is IPv6-only/unreachable or that the VM is globally IPv6-only.

**Operational decision:** continue with the existing B.R.V.I.N. tmux session; preserve both sessions. Configure and OAuth-authorize Cloudflare MCP under `/home/brvin/.codex` (the Cloudflare endpoint is reachable over IPv6). Diagnose and use the existing separate-account `github-git-relay` for Git clone/fetch and canonical documentation retrieval; do not disclose its secret or modify its source/DNS. The relay is a read-only Git Smart HTTP proxy and cannot by itself provide GitHub REST API, OAuth or GitHub MCP operations. Test the exact relay hostname and existing configuration before deciding whether an additional API/MCP bridge is needed.

## Bootstrap execution update — Owner-shared Codex report, 2026-12-07 13:39 IST

The active Tranche A Codex process reports:
- Codex installation and Cloudflare MCP server configuration are in place under the B.R.V.I.N. environment.
- Cloudflare OAuth login is pending in interactive terminal session `62417`; it is waiting for the full authorization callback URL. No Cloudflare account identity, account selection, Worker access or DNS permissions have yet been verified.
- The bootstrap has not yet verified the separate `VM Infrastructure` account or made any Cloudflare resource changes.
- The relay credential/Git configuration under `/home/thenewtongs` were not inspected because the first attempt found the path absent or inaccessible to the `brvin` process. Do not infer the relay is absent. Re-attempt a strictly read-only inspection through narrowly scoped `sudo -n` access, redacting all values, and identify the real configured hostname/consumer. Never reveal the relay secret.
- GitHub direct IPv4 HTTPS timed out for `github.com`, `api.github.com`, the device authorization endpoint and repository access. GitHub IPv6 DNS resolution failed. No GitHub MCP binary was installed and no untrusted mirror was used.
- The existing relay has not yet been tested; canonical documentation has not yet been downloaded.
- No Cloudflare Worker, DNS record, relay code or relay secret was modified.

**Current gate:** resume the pending Cloudflare OAuth process; verify its authenticated identity and select the `VM Infrastructure` account explicitly. Then inspect the existing relay via privileged, redacted Owner-home inspection and prove private read-only `git ls-remote`/fetch. If the Git relay works, use it to obtain the canonical documentation bundle. GitHub REST/MCP remains a separate network/authentication issue and needs a dedicated supported path; the Git-only relay must not be mistaken for API or MCP transport.

Do not restart the existing `brvin-m0-m5` tmux session or create a duplicate Codex process. M1–M5 implementation has not begun.

## GitHub MCP gateway deployment — 2026-12-07

A separate GitHub API/MCP gateway is now deployed in the verified Cloudflare **VM Infrastructure** account, without changing the existing read-only Git transport relay.

- Worker: **github-mcp-gateway**, version tag **v1.0.1**.
- Endpoint: **https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all**; health path **/healthz**.
- Fixed upstream: GitHub official remote MCP **https://api.githubcopilot.com/mcp/x/all**, exposing all MCP toolsets.
- Strict path/method allowlist for Streamable HTTP MCP (GET/POST/DELETE); redirect blocking; JSON POST requirement; declared 2 MiB body ceiling; cache disabled; Worker observability disabled.
- GitHub Bearer token is supplied by the client, checked against **https://api.github.com/user**, and accepted only if authenticated login is exactly **ashini-x**. Verification hash is cached in volatile isolate memory for at most 60 seconds. No PAT is stored, bound or logged in the Worker.
- workers.dev enabled and preview URLs disabled. No custom domain, route, zone or DNS record was created. Worker has no secret bindings. Existing **github-git-relay** remains unchanged.
- Cloudflare API reports upload success. VM-side live health/MCP tests and GitHub PAT authentication are pending.

**Not yet complete:** create a fine-grained PAT owned by **ashini-x**, store only on the VM under protected **/etc/brvin/credentials/github/**, inject as **GITHUB_PAT_TOKEN** into the B.R.V.I.N. Codex process, configure the MCP endpoint in **/home/brvin/.codex/config.toml**, and verify token identity, MCP initialize, tool discovery and a read-only repository operation. Never send the token to ChatGPT or put it in configuration text/logs.

Detailed design and acceptance: **docs/GITHUB_MCP_GATEWAY.md**. M1–M5 campaign remains unstarted; preserve existing Owner and B.R.V.I.N. processes while completing bootstrap.


## GitHub MCP gateway — cost audit qualification (2026-12-07)

The new Cloudflare Worker `github-mcp-gateway` is deployed in VM Infrastructure, but its zero-cost status is not yet confirmed. It and the pre-existing `github-git-relay` report `usage_model: standard`. Cloudflare's published pricing states that Workers Paid starts at $5/month and includes the Standard usage model. The ChatGPT Cloudflare OAuth grant can read/write Workers but lacks the separate `Billing Read` scope, so billing profile, account subscriptions and Workers billing usage returned HTTP 403. No subscription or paid add-on was purchased by the Worker upload. Before routine traffic, check the account is on Workers Free (or reconnect Cloudflare with Billing Read); do not upgrade. Detailed gate is in `docs/GITHUB_MCP_GATEWAY.md`.


## GitHub PAT storage and Codex MCP registration — Owner-provided, 2026-12-07

The Owner completed the hidden-input installation of a GitHub PAT at `/etc/brvin/credentials/github/GITHUB_PAT_TOKEN`; the terminal confirmed **GitHub credential installed securely**. The Owner then ran `codex mcp add github --url https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all --bearer-token-env-var GITHUB_PAT_TOKEN` as `brvin`; Codex confirmed **Added global MCP server 'github'**.

**Verified at this point:** the PAT storage command completed without printing the value, and the Codex global MCP configuration entry was added. **Not yet verified:** the file's final owner/mode/readability, the gateway's live VM health/auth response, whether the running Codex process has the PAT in its environment, MCP initialization/tool discovery, token identity confirmation as `ashini-x`, or a GitHub repository read. `codex mcp add` stores the environment-variable reference; it does not itself inject the value into an already-running process. Next create a fresh isolated `brvin` Codex verification session with `GITHUB_PAT_TOKEN` read from the protected file, after non-secret health and unauthenticated rejection probes. Preserve existing sessions.


## GitHub gateway VM preflight — Owner-provided verification, 2026-12-07

The Owner's cline-dev-vm output verifies:
- IPv6 GET /healthz: HTTP 200, service github-mcp-gateway, fixed official GitHub MCP upstream, all toolsets, ashini-x identity restriction, token not stored, request logging disabled.
- Unauthenticated IPv6 GET to /mcp/x/all: HTTP 401, as expected.
- /etc/brvin/credentials/github/GITHUB_PAT_TOKEN: owner root, group brvin, mode 0440, size 94 bytes. brvin read test succeeded. No token content was shown.
- Codex mcp list under /home/brvin/.codex: Cloudflare OAuth enabled; GitHub endpoint enabled with Bearer Token Env Var GITHUB_PAT_TOKEN.
- No active brvin tmux sessions were listed. Two Codex app-server processes (PIDs 128713 and 128793) remain with PPID 1; preserve them and do not assume they have the PAT environment. No active TUI/session has been proven.

Next: launch a new isolated brvin Codex process in a new tmux session, with GITHUB_PAT_TOKEN read from the protected file into its environment. Do not print the variable or expose it through arguments/history. Verify GitHub MCP initialize/tool list, authenticated identity exactly ashini-x, list of accessible repositories and a bounded read-only fetch from ashini-x/owner-memory-hub. Do not perform writes. Preserve the existing daemon processes until session ownership/role is understood. End-to-end GitHub MCP acceptance remains pending.


Current implementation state — M0–M5 final closeout and 2026-12-08 routing clarification

## Current implementation state — M0–M5 closeout and Owner routing clarification (2026-12-08)

The Owner uploaded and reviewed the final M0–M5 Codex closeout transcript. The final local application state reported by the transcript is:

- Workspace: /home/brvin/jarvis
- Branch: campaign/m1-m5-20261207
- Final application commit: c6087e97ab3e9063750556f667f082f877181ebd
- Working tree: clean at closeout
- Regression: 412 tests passed in 23.253 seconds
- Python compilation, config JSON validation, git diff --check and evidence JSON parsing passed
- Full local history backup: /home/brvin/checkpoints/campaign-20261207/final-pre-closeout-20261208T023005Z.bundle
- M6–M11 have not started.

### M0–M5 current disposition

| Milestone | Status |
|---|---|
| M0 | Complete; previous documentation acceptance preserved |
| M1 | Complete locally; baseline and provider/Codex evidence preserved |
| M2 | Qualified; candidate catalogue and routing implementation evidence exist, but multipliers are dated 2026-12-05 and cost/allowance checks remain |
| M3 | Implemented and earlier live smoke preserved; revised small/medium/major semantics still need code alignment |
| M4 | Partial; local response-contract/regression work passed, live medium/major acceptance and full orchestrator path remain |
| M5 | Controlled lifecycle acceptance passed; earlier real completed-job Codex E2E preserved; live production Codex cancellation is not claimed |

### M4 final live probe

Three bounded sequential text-only probes ran with 1,200 output tokens and zero retries:
- Small — deepseek-v4.1-flash-1017: PASS.
- Medium — claude-opus-5-5: HTTP 503 overloaded.
- Major — claude-opus-5-5: HTTP 503 overloaded.

No response envelope was returned for medium/major, so classification and route were not observed. The harness did not run the complete native application orchestrator. The 503s apply to the exact model and test window; they do not prove GPT-6.2 Astra failed.

The catalogue snapshot contained 21 model records, 14 eligible routing entries and 7 rejected records. Astra was excluded by a conservative context-metadata filter before being called; it was not tested and found failing in this batch. Snapshot account/multiplier metadata is historical and must be refreshed before future dispatch.

### Owner-confirmed GPT-6.2 Astra evidence

On 2026-12-08 the Owner confirmed that the submitted implementation campaign was performed using exact FreeModel model ID gpt-6.2-astra, and reported that it works well and better than alternatives in actual usage. Earlier evidence also records a successful authenticated Astra Responses request and Astra Codex smoke task.

Do not reject Astra solely because context_window is reported as zero. Interpret zero/null/missing/unparseable as unknown, neither zero usable context nor unlimited context. Use a conservative empirically demonstrated request envelope until the true maximum is measured. Astra is a strong candidate for major/hard work and may also be used for medium tasks. If unavailable or overloaded, dynamically select another currently eligible candidate.

### Updated routing semantics — 2026-12-08

The Owner's intended tiers now represent task complexity:
- Tier 1: small/routine.
- Tier 2: medium.
- Tier 3: major/hard.

Vision is independent of complexity. An image request at any tier adds a vision capability requirement. This supersedes the previous Tier 3 = visual-only interpretation. The final application closeout identified a parser restricted to tiers 1/2 and Tier 3 test coverage coupled to vision; code, schema, classifier, prompts, orchestrator, selector, tests and telemetry must be aligned before claiming this policy is implemented.

Model selection must remain dynamic and model-agnostic. Do not hardcode one model as the only model for a tier. For medium, compare Astra with eligible models such as GPT-5.6 Terra, DeepSeek V4.1 Flash and GLM candidates using task-specific quality, tool correctness, reliability, latency and verified cost. For major/hard work, prefer Astra when available and suitable; dynamically fail over to a currently eligible candidate when it is down/overloaded. Candidate examples are not guarantees of current availability or pricing.

### Cost and acceptance boundary

The final three live probes proceeded without independently verifying the active FreeModel no-auto-recharge condition; this is a recorded preflight deviation. No purchase/top-up was sent. Cloudflare monthly cost remains unverified. Do not claim that the stack is proven ₹0/month. Verify FreeModel no-top-up/current allowance before more live inference, and verify Cloudflare account/plan/billing before any Cloudflare change. No new paid resource or spend is authorized.

Production inference and vision remained disabled/unapproved; no production DB write/migration was performed during closeout. M0–M5 remains PARTIAL pending M4 orchestrator acceptance, cost verification and remaining publication/remote questions.

Detailed evidence and next action: docs/SESSION_UPDATE_2026-12-08.md and docs/CHATGPT_HANDOFF.md.


## Oracle A1 migration — accepted target (2026-12-15)

**Status: PLAN ACCEPTED; provisioning and migration NOT STARTED.**

Target:
- OCI `VM.Standard.A1.Flex`; 2 OCPUs / 12 GB RAM; Ubuntu 24.04 LTS standard/full ARM64; default 50 GB boot volume; tenancy home region.
- Only one human Linux login on Oracle: `brvin`, home `/home/brvin`.
- Only human sudo administrator: `brvin`, non-zero UID, unrestricted passwordless sudo (`NOPASSWD: ALL`).
- No `thenewtongs` or second Owner/service/admin Linux account on Oracle.
- Initial Ubuntu image bootstrap user is disabled for sudo/SSH after independent `brvin` login and sudo verification.
- Root SSH and password SSH disabled; key-based SSH restricted to `brvin`.
- OCI tenancy Owner is a cloud identity, not a Linux login.

Oracle's current documented Always Free A1 allowance is 1,500 OCPU-hours and 9,000 GB-hours/month, equivalent to 2 OCPUs and 12 GB for an Always Free tenancy. Combined boot/block-volume allowance is 200 GB, with five volume backups; default boot volume is 50 GB. Always Free compute must be in the home region. A1 may be reclaimed under its 7-day low-utilization criteria; Free Tier has no SLA. Verify the live Console labels and usage before provisioning.

**Old Google VM:** keep unchanged as rollback. Its historical Owner account `thenewtongs` and separate `brvin` arrangement remain only on the old machine during migration. Do not change its users, data, tmux or Codex processes while provisioning Oracle.

**Next action:** OCI account/home-region/Always Free eligibility preflight. No network, instance, archive, transfer or cutover operation has occurred. Fresh read-only source-VM inventory is also required before packaging.

Primary documents:
- `docs/ORACLE_A1_MIGRATION_RUNBOOK.md`
- `docs/ORACLE_A1_MIGRATION_CHATGPT_HANDOFF.md`
- `docs/SESSION_UPDATE_2026-12-15_ORACLE_A1_MIGRATION.md`

## AUTHORITATIVE OVERRIDE — PR #36 VM-native publication and one-command follow-up (2026-12-16)

PR #36 completes a fresh VM-originated documentation read/write/PR/CI/merge/readback transaction. This supersedes older summaries that list only PRs #32 and #34 as VM publication evidence.

- VM identity: brvin on cline-dev-vm; workspace /home/brvin/jarvis.
- VM GitHub identity: ashini-x.
- Tool discovery during PR #36: 154 tools (dynamic observation, not invariant).
- PR #36: https://github.com/ashini-x/owner-memory-hub/pull/36.
- Exact PR head: 19e5ebd12a84a84a855f6f7b7a511a6dedc41bb4.
- Exact-head workflow: 49609760877, completed/success.
- Merge time: 2026-12-15T18:13:30Z.
- Merge commit and post-merge main SHA: 7e003845c3c2755617e69b7fb09a44a77813e3fa.
- Gateway and playbook post-merge Git blob checks passed.

The successful transaction reused the existing synchronous GatewayMCPClient, protected VM credential and resource-aware _extract_file parser. No Codex, new PAT, new gateway or replacement MCP client was used.

The next objective is to implement and accept one persistent CLI runner, documented in docs/VM_ONE_COMMAND_GITHUB_ROUNDTRIP.md. Until its code is installed and one-command tested on the VM, do not describe the one-command runner as already available.
