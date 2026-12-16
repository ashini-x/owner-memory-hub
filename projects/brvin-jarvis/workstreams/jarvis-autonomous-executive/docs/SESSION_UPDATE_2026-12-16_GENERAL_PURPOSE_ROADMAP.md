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
