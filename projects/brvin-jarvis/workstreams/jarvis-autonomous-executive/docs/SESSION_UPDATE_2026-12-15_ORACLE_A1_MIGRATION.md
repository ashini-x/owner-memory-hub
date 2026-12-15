> **SUPERSEDED — NOT AN ACTIVE PLAN (Owner direction 2026-12-15):** The Owner explicitly directed B.R.V.I.N. to remain entirely within Google Cloud on the existing Compute Engine VM cline-dev-vm. Do not follow this Oracle runbook/handoff, provision OCI resources, transfer data or perform an Oracle cutover. This file is retained solely as a historical record. The active architecture and procedure are GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md and GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md.

# B.R.V.I.N. JARVIS — Session Update: Oracle A1 Migration Decision

**Date:** 2026-12-15 (Asia/Kolkata)  
**Repository baseline before this update:** `3c6d607398db60248e1b08ff19b7fee51aa00409`  
**Decision:** migrate the B.R.V.I.N. JARVIS runtime to OCI Ampere A1 Always Free, subject to account/resource eligibility and zero-cost gates.  
**Implementation status:** plan and documentation only. No OCI account operation, VM creation, Google VM mutation, file transfer, credential change or production cutover was performed in this session.

## 1. Accepted target architecture

- OCI `VM.Standard.A1.Flex`.
- 2 OCPUs and 12 GB RAM under the current documented Always Free allowance.
- Ubuntu 24.04 LTS standard/full ARM64.
- Default 50 GB boot volume.
- Home region only; one instance.
- Simple public VCN/Internet Gateway; SSH ingress restricted to the Owner's current public IPv4 /32.
- No additional paid resources, extra disks, NAT gateway or paid networking component.

Oracle source: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm

## 2. Accepted sole Linux owner/admin decision

The Owner repeated and confirmed that the Oracle VM must have exactly one human Linux login and one sudo super-administrator:

- `brvin`
- `/home/brvin`
- normal non-zero UID;
- unrestricted passwordless sudo `NOPASSWD: ALL`;
- SSH key only; root SSH and password SSH disabled;
- no `thenewtongs` Linux account on Oracle;
- no second Owner/service/admin Linux login.

Oracle's Ubuntu image documents an initial `ubuntu` bootstrap login. The runbook creates and verifies `brvin` first, then removes the bootstrap user's sudo and SSH access. The locked bootstrap account can remain only if required by cloud-init/image operation. The OCI tenancy Owner identity is distinct from the VM Linux user.

This decision applies to the Oracle target only. Do not modify or rename accounts on the existing Google VM.

## 3. Source environment and migration boundaries

The existing Google VM remains untouched and is the rollback environment. Its recorded historical facts (not a live audit): `cline-dev-vm`, Ubuntu 24.04.5, e2-micro, approximately 953 MiB RAM, `/home/brvin/jarvis` app path, historical freeze SHA `c6087e97ab3e9063750556f667f082f877181ebd`, historical 412-test pass, and a checkpoint bundle under `/home/brvin/checkpoints/campaign-20261207/`.

The actual active process state, current worktree, branch, source remote, databases, credentials, and tmux sessions must be freshly inventoried. Do not interrupt active processes. Do not guess the application source remote or use owner-memory-hub as an application-source mirror.

## 4. ARM migration implications

OCI A1 is ARM64/AArch64. Reinstall architecture-specific runtimes and packages. Do not copy the old x86-64 Node binary tree, `node_modules`, Python venvs, Codex binary or compiled extensions. Migrate Git history/source and data; rebuild binaries/dependencies from lockfiles.

## 5. Important Always Free limitations

- 1,500 OCPU-hours and 9,000 GB-hours per month, equivalent to 2 OCPUs and 12 GB on an Always Free tenancy.
- Combined 200 GB block-volume allowance, including default 50 GB boot volume.
- Five volume backups total.
- Compute in home region.
- A1 capacity may be temporarily unavailable.
- Reclamation criteria: CPU p95 below 20%, network below 20%, and A1 memory below 20% throughout a seven-day period.
- Free Tier has no SLA and no support entitlement in Always Free-only mode.
- Account idle 30 days or more may be treated as abandoned.
- One Free Tier account per person; eligible card verification may be required.

The target is not a promise of zero billing until account status, resource labels and actual usage are observed. Do not upgrade to Pay As You Go or create a non-Always-Free resource.

## 6. GitHub documents created for this decision

- `docs/ORACLE_A1_MIGRATION_RUNBOOK.md` — detailed execution procedure.
- `docs/ORACLE_A1_MIGRATION_CHATGPT_HANDOFF.md` — full prompt to continue migration in a new ChatGPT session.
- This session update — decision and evidence boundary.

## 7. Current stage status

| Stage | Status |
|---|---|
| Oracle A1 architecture choice | Accepted |
| Sole `brvin` identity on Oracle | Accepted |
| OCI account/home region/A1 capacity | Not verified |
| VCN and security rules | Not created |
| Oracle VM | Not created |
| `brvin` sudo/SSH | Not started |
| Google VM fresh inventory | Pending |
| Source/DB/credential backup | Pending |
| Transfer and ARM reinstall | Pending |
| Acceptance/cutover | Pending |

## 8. Next action

Start with OCI account preflight only:
1. Determine whether an OCI Free Tier account already exists (do not create a second account).
2. Record the home region.
3. Confirm no paid upgrade.
4. Check A1 2 OCPU / 12 GB Always Free eligibility in Limits, Quotas and Usage.
5. Proceed to network/VM provisioning only if the cost and capacity checks pass.

The complete runbook and ChatGPT continuation prompt are the primary execution sources.
