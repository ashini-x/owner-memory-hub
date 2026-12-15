> **SUPERSEDED — NOT AN ACTIVE PLAN (Owner direction 2026-12-15):** The Owner explicitly directed B.R.V.I.N. to remain entirely within Google Cloud on the existing Compute Engine VM cline-dev-vm. Do not follow this Oracle runbook/handoff, provision OCI resources, transfer data or perform an Oracle cutover. This file is retained solely as a historical record. The active architecture and procedure are GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md and GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md.

# B.R.V.I.N. JARVIS — Oracle Cloud Ampere A1 Migration Runbook

**Decision date:** 2026-12-15 (Asia/Kolkata)  
**Status:** APPROVED PLAN — NOT STARTED; no Oracle VM was provisioned by this documentation task.  
**Target:** OCI Ampere A1 Always Free, Ubuntu 24.04 LTS ARM64  
**Identity rule:** `brvin` is the sole human Linux login and the sole sudo administrator on the Oracle VM.

> This document is an execution runbook, not evidence that provisioning or migration has happened. Do not mark any stage complete until the Owner supplies terminal/console evidence or an authorized tool verifies it.

## 1. Executive decision

Migrate the existing B.R.V.I.N. JARVIS runtime from Google Compute Engine to a clean Oracle Cloud Infrastructure (OCI) Ampere A1 VM, while preserving the Google VM unchanged as a temporary rollback environment.

The target is the strongest currently documented OCI Always Free Ampere configuration:

| Setting | Target |
|---|---|
| OCI shape | `VM.Standard.A1.Flex` |
| OCPU | 2 |
| Memory | 12 GB |
| Architecture | ARM64 / AArch64 |
| OS | Ubuntu Server 24.04 LTS, standard/full ARM64 image |
| Boot volume | Default 50 GB |
| Extra block volumes | None at initial launch |
| Public address | One ephemeral IPv4 only, if needed for SSH |
| Region | The tenancy's selected home region |
| Linux login | `brvin` only |
| Linux home | `/home/brvin` |
| Sudo | `brvin ALL=(ALL:ALL) NOPASSWD: ALL` |
| Root SSH login | Disabled |
| Password SSH login | Disabled; SSH key only |

Oracle's current Always Free documentation states that the first 1,500 OCPU-hours and 9,000 GB-hours per month are free for A1, equivalent to 2 OCPUs and 12 GB RAM for an Always Free tenancy. The account has 200 GB combined Always Free block-volume storage and five volume backups; a new instance receives a default 50 GB boot volume. Always Free compute must be created in the tenancy's home region. Confirm the Console labels each selected resource **Always Free eligible** at creation time.

Official source: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm

## 2. Non-negotiable identity decision

### 2.1 Final Oracle Linux identity

The Oracle VM will have exactly one human-operated Linux login:

- Username: `brvin`
- Home: `/home/brvin`
- Shell: `/bin/bash`
- Normal non-zero UID (never UID 0)
- Full passwordless sudo: `NOPASSWD: ALL`
- SSH public-key authentication only
- No password-based SSH
- No direct root SSH
- SSH allow-list: `brvin`

There will be **no Linux account named `thenewtongs`** on the Oracle VM. Do not create, rename, migrate or repurpose that account there.

### 2.2 OCI Ubuntu bootstrap account

Oracle documents that Ubuntu platform images initially use the `ubuntu` login. It is an image-provided bootstrap account, not the final Owner identity.

Safe transition:

1. Bootstrap using the image's documented `ubuntu` login and the instance SSH key.
2. Create `brvin`, install its SSH public key and configure its passwordless sudo rule.
3. Open a second, independent SSH connection as `brvin`.
4. Verify `sudo -n id -u` returns `0` from that new `brvin` session.
5. Only then remove `ubuntu` from the sudo group, lock its password, set its shell to nologin, and restrict SSH with `AllowUsers brvin`.
6. Verify `ubuntu` cannot SSH and is not authorized by sudoers. Retain the locked system account only if the image/cloud-init needs it; do not leave it as a human login or administrator.

Do not close the original bootstrap session until the independent `brvin` SSH connection and sudo test succeed. Do not delete root or OS service accounts; they are system identities, not additional human operators.

Oracle reference: https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/addingusers.htm

### 2.3 OCI tenancy identity is separate

The Oracle Cloud Console/tenancy Owner is a cloud-account identity. The Linux user `brvin` is the sole operating-system administrator inside the VM. A Linux sudo rule does not automatically grant OCI Console IAM/billing authority, and OCI tenancy ownership does not require a second Linux login.

## 3. Cost-safety gate — ₹0/month target

This migration must not silently convert the account to paid usage.

- Use one valid Oracle account per person. Oracle says creating or attempting to create multiple free accounts is prohibited.
- Do not click **Upgrade**, **Pay As You Go**, or any paid-plan conversion.
- Create the A1 shape only within the 2 OCPU / 12 GB Always Free tenancy allowance.
- Use only platform images marked **Always Free eligible**.
- Keep the boot volume at the default 50 GB. This is inside the combined 200 GB Always Free block-volume allowance.
- Do not create extra disks, snapshots/backups beyond the five included, NAT gateways, paid load balancers, paid databases, GPU resources, paid images or other optional resources during this migration.
- Do not consume Free Trial credits for a paid resource and assume it will remain free after the trial. Use only resources explicitly marked Always Free eligible.
- Do not continue if the Console shows a non-zero estimated cost or an item is not marked Always Free eligible. Capture the screen for review and stop.
- Review **Governance & Administration → Tenancy Management → Limits, Quotas and Usage** before provisioning and after launch.
- Keep the account's monthly usage within the published Always Free limits. Cost alerts are useful but are not a substitute for staying within the allowance.
- Never enter payment details into ChatGPT or this repository.

Oracle Free Tier account requirements: https://www.oracle.com/in/cloud/free/faq/  
Oracle says a credit card or a debit card that functions like a credit card may be required for identity verification; PIN-based debit cards, virtual, single-use and prepaid cards are not accepted. A temporary authorization hold may occur. One account per person only.

### Availability and reliability caveats

- A1 capacity may be unavailable in the home region; Oracle documents an `out of host capacity` error. Do not upgrade to paid to bypass it.
- Oracle can reclaim an Always Free A1 VM if, during a seven-day period, CPU utilization at the 95th percentile is below 20%, network utilization is below 20%, and (for A1) memory utilization is below 20%.
- Oracle Free Tier has no SLA and no Oracle Support entitlement once relying solely on Always Free resources.
- The account may be treated as abandoned after 30 days of inactivity.

Do not generate artificial CPU/RAM/network activity to evade reclamation. Run real workloads and keep tested offline backups. The Google VM remains the rollback until migration acceptance.

## 4. What will change, and what will remain the same

### Changes

- CPU architecture changes from Google VM x86-64 to Oracle A1 ARM64.
- Physical memory increases from the recorded approximately 953 MiB on Google to 12 GB on the target Oracle instance.
- VM hostname, public IP, VCN, security rules and SSH host fingerprint change.
- The only Oracle Linux login becomes `brvin`; home is `/home/brvin`.
- Architecture-specific binaries, Python virtual environments, Node modules and Codex installation must be installed natively for ARM64.
- Google-specific firewall, IPv6, service, systemd and network configuration must be recreated only where actually needed.
- Any external IP allow-lists, callbacks, DNS records or webhook endpoints that depend on the old VM address must be reviewed.

### Preserved

- B.R.V.I.N. product architecture, source code, Git history and milestone evidence.
- The exact FreeModel Worker endpoint and existing provider/account configuration, subject to credential verification.
- GitHub project memory and curated documentation in `ashini-x/owner-memory-hub`.
- Databases, task state, project files, backups, integration manifests and necessary credentials, transferred through verified methods.
- Existing M0–M5 acceptance boundaries. A migration does not turn incomplete milestones into accepted work.

The Owner Memory Hub is documentation/memory only. Do not copy application source into it. The VM-hosted JARVIS runtime's source remote is not assumed; verify it on the Google VM.

## 5. Phase 0 — account and home-region preflight

Do this before creating any resource.

1. Sign in to the existing OCI account, if one already exists. Do not create a second account for the same person.
2. Confirm the account remains a Free Tier account and has not been upgraded to Pay As You Go.
3. Confirm the displayed home region. Always Free A1 compute must be provisioned there. The home region is a durable tenancy choice, so choose it carefully at signup; do not choose a distant region just because capacity seems more likely.
4. In Limits, Quotas and Usage, confirm the tenancy's A1 allowance and block-volume allowance.
5. Check whether `VM.Standard.A1.Flex` is currently offered as **Always Free eligible** in that home region.
6. Check whether the tenancy is allowed to provision 2 OCPUs and 12 GB RAM. If not, stop and record the exact reason.
7. Do not upgrade, purchase credits or create a paid substitute. If official account signup requires payment verification, use only a legitimate accepted verification method; do not share payment details in ChatGPT and do not treat verification as permission to upgrade or consume paid resources.

**Gate 0:** proceed only when the user has a valid OCI Free Tier tenancy, home region is known, and the 2 OCPU / 12 GB A1 allocation is visibly Always Free eligible.

## 6. Phase 1 — prepare a dedicated SSH key on Windows

Run in Windows PowerShell. This does not require a heavy local IDE.

```powershell
$SshDir = Join-Path $env:USERPROFILE ".ssh"
New-Item -ItemType Directory -Force -Path $SshDir | Out-Null

$KeyPath = Join-Path $SshDir "brvin_oracle_a1"
ssh-keygen -t ed25519 -a 64 -f $KeyPath -C "brvin-oracle-a1"

Get-Content "$KeyPath.pub"
```

- Protect the private key with a strong passphrase.
- Copy only the public-key line ending in `.pub` into the OCI instance's SSH key field.
- Never paste the private key into ChatGPT, GitHub, a VM command, or a screenshot.
- Keep this key dedicated to the Oracle `brvin` login.

## 7. Phase 2 — create a minimal, cost-conscious VCN

Use the OCI Console in the chosen home region.

Recommended names:

- VCN: `brvin-vcn`
- Internet Gateway: `brvin-igw`
- Public subnet: `brvin-public-subnet`
- Route table: `brvin-public-rt`
- Network Security Group (if used): `brvin-ssh-nsg`

Use a simple VCN with an Internet Gateway and public subnet. Do not use a wizard option that silently creates paid NAT or other optional resources; inspect the resources the wizard proposes before accepting.

Network settings:

1. Create one VCN with a non-conflicting private IPv4 CIDR, for example `10.20.0.0/16`.
2. Create one Internet Gateway and attach it to the VCN.
3. Create a public route table with `0.0.0.0/0` routed to the Internet Gateway.
4. Create one public subnet, for example `10.20.10.0/24`, associated with that route table.
5. Permit inbound TCP 22 only from the Owner's current public IPv4 address in CIDR notation (`<CURRENT_PUBLIC_IPV4>/32`).
6. Permit the outbound traffic required for updates and provider/GitHub HTTPS access.
7. Do not permit SSH from `0.0.0.0/0` or `::/0`.
8. Do not open application ports (80/443/other) until a service is deployed and the exact need is documented.
9. Do not create a NAT Gateway, load balancer, VPN, reserved public IP, extra VNIC or extra VCN as part of this migration.
10. Assign only one ephemeral public IPv4 to the VM if needed for SSH. Do not reserve a second address.

If the home/ISP public IP changes, update the TCP 22 ingress source to the new `/32` before reconnecting.

## 8. Phase 3 — provision the Oracle A1 VM

In **Compute → Instances → Create instance**:

1. Name: `brvin-jarvis-a1`.
2. Compartment: use the default/root compartment unless a specific existing policy requires otherwise; do not create unrelated compartments.
3. Placement: the tenancy's home region.
4. Image: latest available **Ubuntu 24.04 LTS standard/full ARM64** image. Do not choose the Minimal Ubuntu ARM image; Oracle's image documentation says to use the Ubuntu image for ARM-based shapes.
5. Shape: `VM.Standard.A1.Flex`.
6. OCPUs: `2`.
7. Memory: `12 GB`.
8. Confirm the Console shows **Always Free eligible** for the shape and image.
9. Boot volume: leave the default `50 GB`; do not add an extra block volume.
10. Networking: select `brvin-vcn` and `brvin-public-subnet`; assign one ephemeral public IPv4 only if needed.
11. SSH key: paste the public-key line from `brvin_oracle_a1.pub`.
12. Review the full estimate and resources one more time. If any item is not Always Free eligible or shows an extra charge, cancel.
13. Launch.

Wait for the instance to reach Running. Record the instance OCID, public IP, private IP, image/build, shape and boot volume size in a local operational note (OCIDs and public IPs are not secrets, but do not publish authentication material).

Official Ubuntu ARM image guidance: https://ubuntu.com/docs/oracle/oracle-how-to/find-ubuntu-images/  
Official OCI image list: https://docs.oracle.com/en-us/iaas/Content/Compute/References/images.htm

## 9. Phase 4 — bootstrap the sole `brvin` login

### 9.1 First connection using the image bootstrap user

From Windows PowerShell:

```powershell
$KeyPath = Join-Path $env:USERPROFILE ".ssh\brvin_oracle_a1"
$OracleIp = "<ORACLE_EPHEMERAL_PUBLIC_IPV4>"
ssh -i $KeyPath ubuntu@$OracleIp
```

The Ubuntu platform image's documented initial login is `ubuntu`. This is only a bootstrap transition; do not create `thenewtongs`.

### 9.2 Create `brvin` and install the SSH public key

On the Oracle VM:

```bash
sudo adduser --disabled-password --gecos "" brvin
sudo install -d -o brvin -g brvin -m 0700 /home/brvin/.ssh
sudo nano /home/brvin/.ssh/authorized_keys
```

Paste the single public-key line from the Windows `.pub` file into `authorized_keys`, save, then run:

```bash
sudo chown brvin:brvin /home/brvin/.ssh/authorized_keys
sudo chmod 0600 /home/brvin/.ssh/authorized_keys
sudo usermod -aG sudo brvin

printf '%s\n' 'brvin ALL=(ALL:ALL) NOPASSWD: ALL' | sudo tee /etc/sudoers.d/90-brvin-admin >/dev/null
sudo chown root:root /etc/sudoers.d/90-brvin-admin
sudo chmod 0440 /etc/sudoers.d/90-brvin-admin
sudo visudo -cf /etc/sudoers.d/90-brvin-admin
sudo visudo -c
```

### 9.3 Prove `brvin` access before disabling bootstrap

Open a **new** Windows PowerShell window; keep the original `ubuntu` session open:

```powershell
ssh -i "$env:USERPROFILE\.ssh\brvin_oracle_a1" brvin@<ORACLE_EPHEMERAL_PUBLIC_IPV4>
```

On the new `brvin` session:

```bash
whoami
id
printf 'sudo uid: '
sudo -n id -u
sudo -n -l
```

Required results:
- `whoami` prints `brvin`.
- `id -u` is a normal non-zero UID.
- `sudo -n id -u` prints `0`.
- `sudo -n -l` shows unrestricted passwordless sudo.
- The session was opened using the private key, not a password.

Do not continue if any check fails.

### 9.4 Remove bootstrap user access and enforce one SSH identity

After the independent `brvin` connection and sudo checks pass, in the still-open bootstrap session run:

```bash
sudo gpasswd -d ubuntu sudo || true
sudo passwd -l ubuntu
sudo usermod -s /usr/sbin/nologin ubuntu

sudo tee /etc/ssh/sshd_config.d/00-brvin-only.conf >/dev/null <<'EOF'
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AllowUsers brvin
EOF

sudo sshd -t
sudo sshd -T | grep -E '^(permitrootlogin|passwordauthentication|kbdinteractiveauthentication|pubkeyauthentication|allowusers) '
sudo systemctl reload ssh
```

Keep the `brvin` session open and test a **third** new SSH connection as `brvin`. Verify the SSH effective configuration using `sshd -T`; do not assume that a file was applied merely because it exists.

Required final identity audit:

```bash
id brvin
getent group sudo
sudo -l -U brvin
sudo -l -U ubuntu
```

- The only human account permitted to SSH is `brvin`.
- `brvin` is the only human member of the `sudo` group and the only human account with unrestricted sudo.
- `ubuntu` must not have sudo authority or SSH access.
- Root SSH login and password-based SSH are disabled.
- Retain a locked, non-login `ubuntu` system/bootstrap account only if cloud-init/image operation requires it. Do not delete it blindly.
- Normal system users/services are not additional human owners.

## 10. Phase 5 — establish the BRVIN filesystem and credentials

Run as `brvin`:

```bash
sudo install -d -o root -g brvin -m 0750 /etc/brvin
sudo install -d -o root -g brvin -m 0750 /etc/brvin/credentials
sudo install -d -o root -g brvin -m 0750 /etc/brvin/integrations.d
install -d -o brvin -g brvin -m 0750 /home/brvin/jarvis
install -d -o brvin -g brvin -m 0700 /home/brvin/.ssh
install -d -o brvin -g brvin -m 0750 /home/brvin/checkpoints
```

For each secret, create a separate integration directory under `/etc/brvin/credentials/<integration-id>/`. The target file should normally be root-owned, group-readable by `brvin`, and mode `0440`; use the least permission required by the consumer. Manifests under `/etc/brvin/integrations.d/` contain metadata and credential references, never secret values.

Historical FreeModel credential path on Google was `/etc/brvin/credentials/freemodel/FREEMODEL_API_KEY`; re-verify source, file metadata and validity on the old host before transfer. Do not assume every old credential is still valid.

Never:
- print secrets or use shell tracing around credential operations;
- store secrets in GitHub, this documentation repo, ChatGPT, shell history, archive listings or normal logs;
- blindly copy machine-bound Codex auth tokens or x86 config paths;
- delete the only known-good credential source before new-host authentication succeeds.

Codex provider auth/config must be recreated or imported securely and tested. GitHub and Cloudflare connector access from ChatGPT does not automatically install VM-side credentials or MCP servers.

## 11. Phase 6 — read-only source VM inventory

Before transferring anything, perform a **read-only** audit on the existing Google VM. Do not kill tmux sessions, stop processes, restart services, change ownership, rewrite credentials or alter the application.

Capture:

```bash
hostnamectl
uname -a
id
getent passwd brvin
getent passwd thenewtongs || true
free -h
df -hT
lsblk -o NAME,SIZE,FSTYPE,MOUNTPOINTS
swapon --show
tmux ls 2>/dev/null || true
pgrep -a -f 'codex|brvin|jarvis' || true
```

Application workspace audit:

```bash
git -C /home/brvin/jarvis rev-parse --show-toplevel
git -C /home/brvin/jarvis rev-parse HEAD
git -C /home/brvin/jarvis status --short --branch
git -C /home/brvin/jarvis branch --all
git -C /home/brvin/jarvis remote
```

Inspect remote URLs only in redacted form; never let embedded credentials appear in output. Verify the actual source remote from the VM. Do not guess `ashini-x/parmar-ai` or use `owner-memory-hub` as the source.

Inventory paths and metadata (not contents) for:
- application directories and source files;
- Git bundles and checkpoints;
- SQLite databases, WAL/SHM files and database configuration;
- task journals, project memory, workspace manifests and user data;
- systemd units, launchers, cron jobs, tmux sessions and Codex processes;
- Codex, Cline, MCP, FreeModel, GitHub and Cloudflare config/credential sources;
- network dependencies, hostnames, firewall rules, IPv4/IPv6 and callbacks.

Keep the recorded historical M0–M5 application state as a reference, not an assumption:
- workspace: `/home/brvin/jarvis`
- branch: `campaign/m1-m5-20261207`
- recorded freeze SHA: `c6087e97ab3e9063750556f667f082f877181ebd`
- historical native regression: 412 tests passed in 23.253 seconds
- historical bundle: `/home/brvin/checkpoints/campaign-20261207/final-pre-closeout-20261208T023005Z.bundle`

Refresh every item live before packaging. The application source remote was not verified in the last recorded handoff.

## 12. Phase 7 — prepare verified migration packages

Package each category separately. First inspect available free disk space and the size of source paths. Do not create an archive that would fill the old VM disk.

### 12.1 Git history

For each verified Git working tree:

```bash
git -C <SOURCE_REPO_PATH> status --short --branch
git -C <SOURCE_REPO_PATH> bundle create <BACKUP_PATH>.bundle --all
git -C <SOURCE_REPO_PATH> bundle verify <BACKUP_PATH>.bundle
```

A Git bundle preserves committed Git objects/refs, not uncommitted or untracked files. Preserve those separately after inventorying them. Also export a redacted manifest containing repo path, origin name, branch, HEAD, refs, dirty status and checksums.

### 12.2 Working tree

Create a source archive only after:
- identifying tracked, untracked and ignored files;
- identifying secret-bearing files and directories;
- excluding machine-specific environments and caches;
- confirming whether ignored data contains real project state.

Do not blindly tar the entire home directory. Do not include private keys, `.env` secrets, Codex auth tokens, credential stores, SSH keys, cache contents or unrelated user-home files in the general source archive. Preserve needed configuration through a separate reviewed, protected transfer.

Recreate on ARM instead of copying:
- `node_modules`;
- Python `.venv` / `venv`;
- x86 executables, native wheels and compiled extensions;
- x86 Codex binaries and old architecture-specific global npm packages.

Use lockfiles and recorded runtime versions to reinstall natively.

### 12.3 SQLite / databases

Discover all live databases first. Do not copy a SQLite main database file while the application is writing to it.

For each SQLite DB:
1. Identify its owning process/service and whether writes are occurring.
2. Schedule a controlled consistency point; do not terminate an active Owner task.
3. Use the application's supported backup function or SQLite's online backup API/CLI `.backup` command.
4. Include/check WAL state using the supported method.
5. Verify the backup with `PRAGMA integrity_check;` and, where applicable, `PRAGMA foreign_key_check;`.
6. Record source path, schema version, DB size, timestamp and checksum.
7. Keep the old database unchanged until the target DB passes validation.

If no safe backup method is known, stop and research the application's storage layer before copying.

### 12.4 Checksums and transfer

Generate SHA-256 checksums for every archive and backup. Transfer via SSH/SCP between the old VM, the Owner's Windows machine and Oracle, or a separately tested direct SSH route. Do not transfer through GitHub or ChatGPT.

Verify the checksum on Oracle before extraction. Extract into a staging directory owned by `brvin`, inspect contents, then move into the final paths. Never overwrite a live Oracle configuration during initial restore.

## 13. Phase 8 — install native ARM64 runtime

On Oracle, first verify:

```bash
uname -m
dpkg --print-architecture
free -h
nproc
df -hT
```

Expected architecture: `aarch64` / `arm64`.

Install current supported ARM64 packages for:
- Git;
- Python 3 and venv/pip;
- Node.js/npm at the verified supported project version;
- tmux;
- SQLite tools;
- build essentials only if lockfiles/packages require native compilation;
- Codex CLI using its current official ARM64-compatible install method, verified by `codex --version` and `codex --help`.

Do not copy the Google VM's x86 Codex executable, Node installation tree, Python venv or compiled package cache. Reinstall from trusted sources and pin/test versions. Check each required native dependency supports AArch64 before deploying the application.

Recreate the runtime configuration for `/home/brvin`. Preserve the exact FreeModel Worker hostname and endpoint recorded by the project, but verify current auth, exact model availability, allowance and billing safety before any live inference.

## 14. Phase 9 — restore and test in isolation

Restore application source, project memory, checkpoints and verified DB backups into staging paths owned by `brvin`. Keep production services disabled during validation.

Required acceptance:

### Identity and security
- `whoami` returns `brvin`.
- `id -u` returns a non-zero UID.
- `sudo -n id -u` returns `0`.
- `sudo -l -U brvin` proves intended full passwordless sudo.
- `ubuntu` is locked/non-login and has no sudo; `AllowUsers brvin` effective.
- Root SSH and password authentication disabled.
- Only one human SSH identity exists.

### Infrastructure
- OCI Console shows `VM.Standard.A1.Flex`, 2 OCPUs, 12 GB, Ubuntu 24.04 ARM64 and 50 GB boot volume.
- All resources show Always Free eligible; no paid resource was created.
- `aarch64` / `arm64` verified.
- SSH ingress is restricted to the Owner's /32; no application port is exposed unnecessarily.
- No unexpected NAT gateway, load balancer, extra VNIC, reserved IP or paid volume.

### Application and recovery
- Git bundle verifies and all expected refs/commits exist.
- Application worktree content matches source inventory/checksums.
- All databases pass integrity checks; schema versions and data counts reconcile.
- Reinstall native dependencies from lockfiles.
- Run the complete existing native regression suite; compare against historical 412-pass baseline, investigate every difference.
- Run focused tests and Python/Node compilation/build validation.
- Recreate tmux session names only after inventory; do not resume two competing production schedulers.
- Test Codex CLI with bounded local/non-billable smoke operations first.
- Verify GitHub/Cloudflare/MCP network paths and permissions independently.
- Verify FreeModel only after authoritative no-auto-recharge/current-allowance checks pass; Codex smoke is not proof of native JARVIS inference.
- Test task persistence through SSH disconnect, service restart and a controlled reboot before cutover.
- Test emergency STOP and rollback with a disposable job.

M0–M5 remains PARTIAL until its existing open acceptance criteria are met. A passing migration checklist does not automatically close M0–M5 or authorize M6.

## 15. Phase 10 — cutover and rollback

### Cutover prerequisites

- Oracle identity/security gate passes.
- Source archive, Git bundles and database backups have verified checksums.
- ARM dependencies and full application regression pass.
- Required integrations authenticate under `brvin` without exposing secrets.
- Runtime startup, monitoring, logs, task recovery and STOP work.
- Current cost gate passes.
- One production writer/scheduler is designated; never run the old and new production schedulers simultaneously against the same external systems.

### Cutover

1. Announce/fix a controlled migration freeze.
2. Stop accepting new state-changing tasks on Google; allow or safely checkpoint active work.
3. Take final application-consistent DB backups and transfer the delta.
4. Restore and verify the final DB state on Oracle.
5. Start the Oracle runtime in production mode; validate health and a small bounded end-to-end task.
6. Redirect any external IP allow-list, DNS, callback or webhook that actually references the old VM only after proving the new target.
7. Mark Oracle primary only after post-cutover checks pass.
8. Keep Google VM and its disk unchanged as rollback for the agreed observation window. Do not delete the old VM, accounts, files, backups or credentials during migration.

### Rollback

If Oracle fails:
1. Stop new state-changing work on Oracle.
2. Record its last completed task and DB checkpoint.
3. Determine whether any external side effects occurred; reconcile before retry.
4. Restore production service on Google only after ensuring there is one active writer/scheduler.
5. Preserve Oracle logs, failed artifacts and DB snapshot for diagnosis.
6. Update this runbook, the handoff and current-state with exact failure and rollback evidence.

Do not blindly copy an Oracle database back over Google if both systems accepted writes.

The old Google VM may itself have billing constraints. Before leaving it running indefinitely or stopping/deleting any resource, separately verify its current Google Free Tier eligibility and costs. Do not assume keeping two VMs is free.

## 16. Operating view after migration

Expected Windows PowerShell connection:

```powershell
ssh -i "$env:USERPROFILE\.ssh\brvin_oracle_a1" brvin@<ORACLE_EPHEMERAL_PUBLIC_IPV4>
```

Expected prompt resembles:

```text
brvin@brvin-jarvis-a1:~$
```

The actual hostname may be configured to `brvin-jarvis-a1`; username/home remain `brvin` and `/home/brvin`.

Useful commands after acceptance:

```bash
whoami
id
sudo -n id -u
free -h
df -h
tmux ls
systemctl --type=service --state=running
```

B.R.V.I.N. and Codex run as `brvin`; privileged OS operations use its passwordless sudo. SSH/TUI remains an operator/debug entry point, not the long-term JARVIS interface.

## 17. Evidence ledger and stage status

Every stage must record:
- date/time Asia/Kolkata;
- OCI resource name and non-secret OCIDs;
- source/target OS, architecture and resource allocation;
- exact commands/procedures and exit status;
- Git SHA, branch, repo remote identity (redacted);
- archive/database checksums;
- test names, pass/fail counts and logs;
- cost/Always Free labels and current allowance evidence;
- secret presence/auth result only, never secret values;
- rollback checkpoint and any unresolved risk.

Initial status on 2026-12-15:

| Stage | Status |
|---|---|
| Owner decision: Oracle A1 target | Accepted |
| Sole `brvin` Linux login/sudo owner on Oracle | Accepted |
| OCI account / home region / A1 capacity | Not verified |
| VCN / network | Not created |
| Oracle A1 VM | Not created |
| `brvin` SSH and sudo setup | Not started |
| Google source VM audit | Requires fresh live inventory |
| Backup packages / checksums | Not created |
| Transfer / ARM reinstall | Not started |
| DB restore / tests | Not started |
| Integrations / cost preflight | Not verified |
| Production cutover | Not started |

## 18. Official references

- Always Free resources and limits: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- Free Tier lifecycle and home region: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm
- India Free Tier FAQ and accepted payment types: https://www.oracle.com/in/cloud/free/faq/
- OCI Ubuntu default user and adding accounts: https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/addingusers.htm
- OCI platform images: https://docs.oracle.com/en-us/iaas/Content/Compute/References/images.htm
- Ubuntu ARM64 image selection on OCI: https://ubuntu.com/docs/oracle/oracle-how-to/find-ubuntu-images/
- SSH from Windows: https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/connect-to-linux-instance.htm
- 10 TB Always Free outbound allowance: https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm

---

**Final invariant:** the Oracle VM's only human Linux login and only sudo super-administrator is `brvin`. No `thenewtongs` Linux account is to be created there. The Google VM remains unchanged until successful cutover and rollback-window closure.
