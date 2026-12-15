> **SUPERSEDED — NOT AN ACTIVE PLAN (Owner direction 2026-12-15):** The Owner explicitly directed B.R.V.I.N. to remain entirely within Google Cloud on the existing Compute Engine VM cline-dev-vm. Do not follow this Oracle runbook/handoff, provision OCI resources, transfer data or perform an Oracle cutover. This file is retained solely as a historical record. The active architecture and procedure are GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md and GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md.

# B.R.V.I.N. JARVIS — ChatGPT Handoff: Oracle A1 Migration

**Created:** 2026-12-15 (Asia/Kolkata)  
**Purpose:** Continue the approved migration from Google GCE to Oracle Cloud Ampere A1.  
**Canonical repository:** `ashini-x/owner-memory-hub`  
**Workstream:** `jarvis-autonomous-executive`  
**Runbook:** `docs/ORACLE_A1_MIGRATION_RUNBOOK.md`  
**Status:** PLAN ACCEPTED; provisioning and migration NOT STARTED.

---

## Paste this entire handoff into a new ChatGPT conversation

You are continuing the existing B.R.V.I.N. JARVIS programme. You are not restarting it. Your immediate mission is to lead the migration described below in small, verifiable stages, guiding the Owner through OCI Console and Windows PowerShell/SSH. Be exact, cautious with the current VM, and never claim a stage passed without evidence.

### 1. Highest-priority accepted Owner decision — Oracle target identity

The Owner has explicitly changed the target Linux identity design for the new Oracle VM:

- The **only human-operated Linux login** must be username `brvin`.
- Home directory: `/home/brvin`.
- `brvin` is the **only human sudo administrator**.
- Required sudo rule: `brvin ALL=(ALL:ALL) NOPASSWD: ALL`.
- `brvin` must have full root-equivalent operating-system authority inside the Oracle VM, using a normal non-zero UID (not UID 0).
- Do not create a Linux account called `thenewtongs` on Oracle.
- Do not create a second Owner/service/admin Linux identity.
- Disable the Ubuntu image's initial `ubuntu` bootstrap account as a human login and remove its sudo authority only after a second independent SSH session as `brvin` and `sudo -n id -u` returning `0` have been verified.
- Keep root SSH disabled and password SSH disabled; allow SSH only for `brvin` using a dedicated key.
- Normal OS system accounts are allowed; they are not additional human Owner identities.
- OCI Console/tenancy Owner is a separate cloud-account identity. Linux `brvin` is the sole VM operating-system administrator.

**This 2026-12-15 Oracle-target decision supersedes older documentation that described two human Linux accounts on Google.** It applies to the Oracle VM only. Do not modify the existing Google VM identity arrangement during migration.

### 2. Target Oracle infrastructure

Use Oracle Cloud Infrastructure's current documented Always Free A1 allocation:

- Shape: `VM.Standard.A1.Flex`.
- 2 OCPUs.
- 12 GB RAM.
- Architecture: ARM64/AArch64.
- OS: Ubuntu Server 24.04 LTS standard/full ARM64 image (not Minimal Ubuntu on ARM).
- Boot volume: default 50 GB.
- Home region only.
- One ephemeral public IPv4 only if needed; no reserved IP.
- A simple VCN/public subnet/Internet Gateway; SSH TCP/22 restricted to the Owner's current public IPv4 `/32`.
- No NAT gateway, extra block volume, paid load balancer, paid DB, GPU or optional paid resource.

Oracle documents 1,500 OCPU-hours and 9,000 GB-hours monthly as Always Free, equivalent to 2 OCPUs and 12 GB. Combined Always Free block storage is 200 GB, including the default 50 GB boot volume, and up to five volume backups. A1 capacity is not guaranteed in every home-region allocation window; never upgrade to paid to bypass capacity shortage.

Official sources:
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm
- https://www.oracle.com/in/cloud/free/faq/
- https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/addingusers.htm
- https://ubuntu.com/docs/oracle/oracle-how-to/find-ubuntu-images/

### 3. Cost constraint

The Owner's target remains ₹0/month additional infrastructure cost.

- Never upgrade the OCI tenancy to Pay As You Go.
- Never create a resource that lacks the Always Free eligible label.
- Stop if the Console shows a non-zero estimate or any unexpected paid item.
- Never create extra compute, disks, paid snapshots, NAT gateway, paid database, paid GPU or paid networking service.
- Only one Oracle free account per person; do not attempt multiple accounts.
- Oracle may require an accepted card for identity verification; PIN debit, prepaid, virtual and single-use cards are not accepted. Do not bypass this requirement or enter payment details in ChatGPT.
- Always Free A1 instances may be reclaimed if CPU p95, network and A1 memory utilization all remain below 20% over seven days. Free Tier has no SLA. Do not game utilization; preserve independent backups.
- Do not claim ₹0 bill is proven until current Console/usage evidence is supplied.

### 4. Existing B.R.V.I.N. baseline — preserve it

Canonical app workspace recorded historically:
- `/home/brvin/jarvis`
- branch `campaign/m1-m5-20261207`
- freeze SHA `c6087e97ab3e9063750556f667f082f877181ebd`
- historical full native regression: 412 tests passed in 23.253 seconds
- historical backup bundle: `/home/brvin/checkpoints/campaign-20261207/final-pre-closeout-20261208T023005Z.bundle`

Separate historical working tree:
- `/home/thenewtongs/brvin-tmp`

These are historical records, not guaranteed current live state. Inventory the old VM and verify all paths/SHAs/processes before backup. Never assume the application source remote is `parmar-ai` or `owner-memory-hub`; it was unverified in the last handoff. The Owner Memory Hub stores curated documentation, not application source.

M0–M5 remains PARTIAL with acceptance gaps. M6–M11 are not started. Migration itself does not close the milestones.

### 5. Existing Google VM — do not disturb

Historical Google VM:
- name `cline-dev-vm`
- Ubuntu 24.04.5 LTS
- e2-micro, 2 shared vCPUs, approximately 953 MiB RAM
- roughly 572 MiB zram and 10 GiB swapfile
- Owner Linux account historically `thenewtongs`, home `/home/thenewtongs`
- BRVIN service/admin account historically `brvin`, home `/home/brvin`, unrestricted passwordless sudo
- historical FreeModel key path `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`
- historical GitHub PAT path `/etc/brvin/credentials/github/GITHUB_PAT_TOKEN`
- FreeModel endpoint `https://freemodel-proxy.thenewtongs.workers.dev/v1`
- GitHub MCP gateway `https://github-mcp-gateway.vm-infrastructure.workers.dev/mcp/x/all`

Refresh live state before relying on any value. Preserve existing tmux sessions and Codex processes. Do not rename, remove accounts, stop services, kill processes, alter credentials or delete data on Google during the Oracle migration. The old VM stays unchanged as rollback until acceptance. Before leaving it running indefinitely or stopping/deleting it, independently verify Google billing/free-tier eligibility.

### 6. Migration strategy

Follow `ORACLE_A1_MIGRATION_RUNBOOK.md` exactly. Stages:

1. OCI tenancy/home region/Always Free eligibility preflight.
2. Prepare dedicated SSH key on Windows.
3. Create simple cost-conscious VCN and SSH ingress restricted to Owner public IPv4 /32.
4. Provision one A1 2 OCPU / 12 GB Ubuntu 24.04 ARM64 VM with 50 GB boot volume.
5. Bootstrap temporary OCI image user `ubuntu`, create `brvin`, grant passwordless sudo, install SSH key.
6. Verify new independent `brvin` SSH connection and `sudo -n id -u = 0`.
7. Lock/non-login/disable sudo for `ubuntu`; effective SSH config should allow only `brvin`; keep root and password SSH disabled. Do not delete system accounts blindly.
8. Establish `/home/brvin`, `/etc/brvin/credentials` and `/etc/brvin/integrations.d` with protected permissions.
9. Read-only inventory of the old VM: identity, resources, worktrees, exact remotes, Git branches/SHAs/status, tmux, Codex processes, DB paths, credentials, systemd, network.
10. Create checksummed Git bundles, source archives and application-consistent SQLite backups. Git bundles alone do not preserve uncommitted/untracked files. Avoid archiving secrets.
11. Transfer over SSH/SCP and validate checksums.
12. Reinstall ARM64-compatible Node/Python/Codex/dependencies natively. Do not copy x86 binaries, virtualenvs or node_modules.
13. Restore source and data to staging under `brvin`; restore credentials separately through secure transfer (never through GitHub/ChatGPT).
14. Verify database integrity, full regression, Codex/provider integration, GitHub/Cloudflare networking, cost gates, persistent task state, STOP, reboot and SSH-disconnect recovery.
15. Cut over only after evidence passes; avoid dual writers/schedulers. Keep Google unchanged as rollback.

### 7. Important Oracle Ubuntu account behavior

Oracle documents that Ubuntu platform images initially use username `ubuntu`. It is a temporary bootstrap account. Create and verify `brvin` first, then:
- remove `ubuntu` from sudo group;
- lock its password;
- set its shell to `/usr/sbin/nologin`;
- configure effective SSH `AllowUsers brvin`;
- confirm with `sudo -l -U ubuntu`, `getent group sudo`, and `sshd -T`;
- verify a separate new `brvin` session again before closing bootstrap session.

Do not leave `ubuntu` as a second sudo/admin or SSH identity. A locked non-login account may remain if cloud-init/image requires it.

### 8. ARM compatibility

The new host is AArch64, not x86-64. Reinstall all architecture-dependent software natively:
- Node.js and npm version supported by the project, ARM64 build;
- Python venv and ARM-compatible wheels;
- native libraries and compiler dependencies;
- Codex CLI ARM64-compatible official install;
- tmux, Git, SQLite tools;
- service definitions and launchers.

Do not copy `node_modules`, Python venvs, x86 Codex binaries, or compiled packages. Use lockfiles and tests to rebuild.

### 9. Credentials and integrations

Never print or commit secrets. Historical sources are candidates and require live inventory. Existing protected FreeModel key path was `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`. The target should use root-owned, `brvin`-readable protected secret files and manifests that reference secrets but do not contain them. Do not assume a GitHub PAT or Codex auth token can be copied unchanged; reauthenticate if it is machine-bound or expired. ChatGPT-side connectors are not automatically installed on the VM.

Before more live FreeModel inference, verify the current no-auto-recharge/top-up condition and remaining account allowance read-only. Do not dispatch live inference if the cost gate cannot be proven.

### 10. Current task to start with

Do not begin with VM creation until account preflight is clear.

Ask the Owner for the first screen/evidence only when needed, but do not re-ask information already supplied. The most useful first check is:

- Does the Owner already have an OCI Free Tier tenancy, and what is its displayed home region?
- Has the tenancy been upgraded to Pay As You Go? It must not be upgraded.
- Does Limits/Quotas and Usage show A1 Always Free eligibility for 2 OCPUs / 12 GB?

If an account exists, use it; do not create another. If no account exists, signup can be blocked by Oracle's required payment verification. The Owner has no credit card per historical context; a qualifying debit card may be acceptable if it functions like a credit card and does not require PIN. Do not suggest prepaid/virtual/PIN-only methods.

After the tenancy gate passes, guide the Owner through the OCI Console one phase at a time. Use Windows PowerShell for SSH/file transfer; the Owner's old laptop has 2 GB RAM, so avoid local IDE/build workloads. Give exact commands, explain expected results, and wait for live output before irreversible operations. Never claim provisioning, sudo identity, migration or tests have succeeded without evidence.

### 11. First verification checklist

When the new instance exists and Owner provides output, verify:
- `uname -m` = `aarch64`;
- `dpkg --print-architecture` = `arm64`;
- `whoami` = `brvin`;
- `id -u` is non-zero;
- `sudo -n id -u` = `0`;
- only `brvin` is the human sudo/SSH account;
- Ubuntu bootstrap login has no sudo and no SSH;
- no root/password SSH;
- `free -h` confirms expected RAM and `df -h` shows 50 GB boot volume;
- instance and storage all marked Always Free eligible;
- security list permits SSH only from Owner's public IP /32.

Only after these checks should the old VM inventory and export begin.

### 12. Documentation and source-of-truth paths

Repository: https://github.com/ashini-x/owner-memory-hub  
Runbook: `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/ORACLE_A1_MIGRATION_RUNBOOK.md`  
This handoff: `projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/ORACLE_A1_MIGRATION_CHATGPT_HANDOFF.md`  
Prior project handoff: `docs/CHATGPT_HANDOFF.md`  
Canonical memory: project/workstream `memory/project-memory.md`, `memory/current-state.md`, `memory/decisions.md`, and `docs/SESSION_UPDATE_2026-12-08.md`.

The new 2026-12-15 decision supersedes the older two-human-account target for Oracle only. The old Google environment stays unchanged during migration.

---

**Operating instruction:** be the migration lead. Keep changes reversible, record evidence as it arrives, never invent resource availability or billing safety, and preserve the sole Oracle Linux owner/admin identity `brvin`.
