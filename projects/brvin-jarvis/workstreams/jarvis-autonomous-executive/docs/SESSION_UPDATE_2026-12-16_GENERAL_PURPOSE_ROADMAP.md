# Session Update — 2026-12-16 — General-Purpose Product Roadmap V2

## Owner direction

The Owner confirmed that the final B.R.V.I.N. product must be capable of working towards building any feasible digital, software, AI/data, infrastructure, integration, automation, research or technical system, including objectives that require technologies or capabilities not installed at the outset.

The product's differentiator is an independent persistent executive control plane around replaceable model providers: capability discovery/acquisition, specialist orchestration, durable execution, compounding verified knowledge and independent QA. This is an architectural target, not an assertion that the current runtime already provides it.

## Documentation changes on this branch

Branch: docs/brvin-general-purpose-roadmap-v2-20261216

- Replaced docs/PROGRAMME_ROADMAP.md with the V2-00–V2-14 general-purpose programme.
- Preserved old M0–M11 roadmap in docs/PROGRAMME_ROADMAP_V1_SUPERSEDED_2026-12-16.md.
- Added docs/PRODUCT_VISION_AND_ARCHITECTURE_V2.md.
- Added docs/CAPABILITY_ACQUISITION_ENGINE.md.
- Replaced active docs/ACCEPTANCE_TEST_MATRIX.md with V2 tests.
- Preserved old M0–M11 matrix in docs/ACCEPTANCE_TEST_MATRIX_LEGACY_M0_M11_2026-12-16.md.
- Synchronized project/workstream memory, accepted decisions, progress and current ChatGPT handoff.
- Added the per-step handoff cadence to the engineering/documentation standard and handoff template.
- Updated the root README pointers to the V2 product documents.

## Explicit historical boundaries

- Owner Memory Hub Phases 2–5 read/write integration/publication remain recorded complete; VM-native PR #36 round-trip is recorded merged and verified.
- The persistent one-command round-trip runner remains not installed / not VM-accepted.
- Historical application M0–M5 closeout at 2026-12-08: branch campaign/m1-m5-20261207, commit c6087e97ab3e9063750556f667f082f877181ebd, 412 tests in 23.253 seconds. Revalidate before relying on this as the current code baseline.
- Prior M0–M5 status was mixed (M0 complete; M1 local; M2 qualified; M3 alignment pending; M4 partial; M5 controlled lifecycle accepted but production cancellation not claimed). Do not promote these to V2 phase completion.
- Google Cloud only; current cline-dev-vm; strict ₹0/month incremental target; no Oracle/OCI.
- Last VM audit showed legacy sudo/SSH identities and active Codex/tmux work; recheck and preserve before migration/cleanup.
- This documentation branch has not yet passed its exact-head manifest validation and is not yet merged. No application code, VM, database, billing, production service or model inference was changed in this documentation task.

## Next action

Complete exact-head PR validation and merge V2 documentation. Then start V2-01 with a fresh read-only VM/runtime/source audit. Update the handoff after every meaningful action batch before moving to the next distinct task.


## V2-00 closeout — 2026-12-16

- PR #39 was merged to main: https://github.com/ashini-x/owner-memory-hub/pull/39.
- Exact PR head \`1a8095786e70c8aa3f30b0490bee4bc2ceac8aca\` passed manifest validation in workflow run 49797142684.
- Merge commit: \`c32109611093b93bd5d4ec65e4b9064798c88408\`.
- Post-merge main validation passed in workflow run 49797234104.
- Post-merge readback verified the active roadmap, product vision, capability acquisition design, V2 test matrix, handoff, current-state and progress.
- GitHub issue #40 tracks V2-01.
- No application source, VM, database, production service, billing configuration or model inference changed.
- V2-01 is now the next phase and starts with read-only revalidation.


# V2-01 Read-Only VM Audit — Batch 1

**Observed:** 2026-12-16 12:40:14 UTC (18:10:14 Asia/Kolkata)  
**VM:** \`cline-dev-vm\`, Google Compute Engine  
**Linux operator:** \`brvin\` (UID/GID 1004)  
**Scope:** read-only inventory supplied from the VM by the Owner. This record contains only a redacted summary; no secret values or personal GECOS/contact fields are included.  
**Source evidence:** Owner-supplied terminal report \`/var/tmp/brvin-v2-01-readonly-20261216T124014Z.txt\`.

## 1. Confirmed VM and resource baseline

- Ubuntu 24.04.5 LTS, x86-64, Google Compute Engine; kernel \`7.0.0-1018-gcp\`.
- Transient hostname: \`cline-dev-vm\`; static hostname is unset.
- 2 vCPUs; RAM 953 MiB total, 384 MiB used and 568 MiB available at observation.
- zram: 572.1 MiB, 130.6 MiB used; swapfile: 10 GiB, 0 B used at observation.
- Root filesystem: 29 GiB, 23 GiB used, 5.3 GiB free (82%); inode use 5%.
- Treat disk capacity as constrained; do not add heavyweight builds, package caches or parallel agents before a measured resource plan.

## 2. Linux authority and SSH state

- \`brvin\` is UID/GID 1004, home \`/home/brvin\`, and \`sudo -n id -u\` returned \`0\`. \`sudo -l\` reported unrestricted \`NOPASSWD: ALL\`.
- The designated-solo-admin state is **not achieved**:
  - \`sudo\` group still includes \`ubuntu\` and \`thenewtongs\`.
  - \`google-sudoers\` still includes \`ashinigogoiofficial\` and \`brvin\`.
- SSH effective settings reported root login disabled, password authentication disabled and public-key authentication enabled. \`AllowUsers\` still includes \`thenewtongs\`, \`ashinigogoiofficial\` and \`brvin\`.
- Do not change any user, group, SSH key, sudoers file or cloud metadata in this phase until fresh brvin recovery access and every legacy dependency are understood.

## 3. Processes, sessions and services

- Running services were standard Google/Ubuntu services; no JARVIS-specific systemd service was found in the inspected inventory.
- The process inventory contained active Codex processes under both \`brvin\` and \`thenewtongs\`, including:
  - brvin Codex parent PID 128793 and active children;
  - a brvin tmux server PID 143272 with active Codex PID 143273 / code-mode child PID 143485;
  - thenewtongs Codex parent PID 92083 and active child PID 534856.
- The \`brvin-m0-m5\` tmux session exists. No thenewtongs tmux server was found, but the thenewtongs Codex processes remain alive independently.
- Preserve all these processes and sessions. Do not kill, restart, duplicate, or assume a dead tmux session means its child process is finished.
- The report's process listing intentionally omitted command-line arguments; no attempt was made to inspect potentially secret-bearing arguments.

## 4. Source workspace and Git state

### \`/home/brvin/jarvis\`

- Directory exists and is owned by \`brvin\`.
- Branch: \`campaign/m1-m5-20261207\`.
- HEAD: \`c6087e97ab3e9063750556f667f082f877181ebd\`, dated 2026-12-08.
- Worktree is **not clean**:
  - Modified: \`core/console.py\`, \`core/context_builder.py\`, \`core/orchestrator.py\`.
  - Untracked: \`bin/brvin-memory-writeback\`, \`core/owner_memory.py\`, \`core/owner_memory_writeback.py\`, and four Owner Memory writeback test files.
- \`origin\` points to a local bundle path \`/home/brvin/checkpoints/campaign-20261207/source-base.bundle\` for fetch and push, not a verified GitHub remote. Do not push or change remotes before the source/recovery plan is established.

### \`/home/thenewtongs/brvin-tmp\`

- The test \`[ -d ... ]\` under the current \`brvin\` shell reported it unavailable.
- A separate privileged inventory did find files beneath this path, including databases, application backups and project data.
- This is an access/visibility discrepancy, not proof of deletion. Determine path permissions and mount/ownership behavior with \`namei -l\`, privileged \`stat\` and carefully scoped read-only checks before any migration. Do not recursively copy or chmod it as an initial response.

## 5. Database and backup inventory — integrity not yet tested

- Active Codex SQLite databases and related WAL/SHM files exist under both \`/home/brvin/.codex\` and \`/home/thenewtongs/.codex\`.
- The brvin Codex \`logs_2.sqlite\` was 18,149,376 bytes; its WAL was 4,725,672 bytes and SHM 32,768 bytes at observation.
- The thenewtongs Codex \`logs_2.sqlite\` was 10,330,112 bytes; its WAL was 712,792 bytes and SHM 32,768 bytes.
- Older project/runtime databases and checkpoint databases exist under the former workspace.
- Two migration archives remain:
  - \`/var/backups/brvin-migration-20261215T055959Z/home-thenewtongs.tar\` — 2,995,630,080 bytes.
  - \`/var/backups/brvin-migration-20261215T060239Z/home-thenewtongs.tar\` — 2,995,691,520 bytes.
- This batch only inventoried files. It did not run SQLite integrity checks, supported online backups, archive extraction or WAL/SHM reconciliation. Do not delete, replace, checkpoint or independently remove any database/WAL/SHM/backup.

## 6. Integration and service state

- \`/etc/brvin/integrations.d\` was empty at observation.
- Protected credential file metadata exists for FreeModel and GitHub; values were not read or printed.
- Existence of a credential file is not proof of an active authenticated connector, an Integration Manager or working auto-discovery.
- No JARVIS systemd unit was identified. The persistent service milestone remains unaccepted.

## 7. Acceptance progress

| Test | Batch 1 assessment | Reason |
|---|---|---|
| AT-V2-01-01 VM identity/resources/process/service inventory | Partial | Core inventory captured; static hostname unset and live state must be reconciled with full source baseline. |
| AT-V2-01-02 exact source repository/remotes | Partial | Local branch/HEAD and dirty state captured; origin is a local bundle, not a verified application GitHub remote; second workspace access discrepancy unresolved. |
| AT-V2-01-03 process/session preservation | Partial | Active processes and tmux observed; task purpose/checkpoints and all dependencies still need reconciliation. |
| AT-V2-01-04 database integrity/backups | Not run | Metadata inventory only; no integrity or backup freshness checks. |
| AT-V2-01-05 current test baseline | Not run | No tests were executed. |
| AT-V2-01-06 sudo/SSH state | Partial | Current group and effective SSH settings captured; sole-admin transition incomplete. |
| AT-V2-01-07 provider and cost preflight | Not run | No catalogue, quota, multiplier, billing or no-auto-recharge check in this report. |
| AT-V2-01-08 unknowns and discrepancies | Partial | Several critical unknowns are recorded; component inventory and source reconciliation continue. |

## 8. Next read-only checks

1. Use \`namei -l\` and privileged \`stat\` on \`/home/thenewtongs\` and \`/home/thenewtongs/brvin-tmp\`; compare with \`sudo -u brvin test -r/-x\` without changing permissions.
2. Inspect the existing Git diff and exact contents of the modified/untracked Owner Memory modules in a redacted, local-only review. Do not include secret-bearing output in the report.
3. Identify active Codex process working directories/executables via \`/proc/<pid>/cwd\` and \`/proc/<pid>/exe\` (not \`cmdline\` or environment); correlate tmux panes and task/session IDs using supported Codex status commands only if non-mutating.
4. Inspect service-unit files, cron/timer definitions and runtime launch scripts without starting/stopping anything.
5. Use SQLite's supported backup/read-only mechanisms to assess database integrity while respecting live WAL/SHM; preserve originals and verify archive checksums/contents without extracting over live paths.
6. Run tests only after confirming the exact source and deciding how to protect/contain active processes and concurrent writes.
7. Perform a read-only provider/account/cost preflight before any model inference.

## 9. Phase status

**V2-01 remains IN PROGRESS.** This is audit batch 1 only. It is not a source-code closeout, complete application baseline, database-integrity acceptance, test acceptance, provider-cost acceptance or authorization to begin V2-02.

No source file, user, group, SSH key, process, service, database, credential or backup was modified by this audit batch.
