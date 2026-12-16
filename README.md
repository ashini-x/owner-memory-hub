# Owner Memory Hub

Private, Owner-controlled repository for versioned project memory and AI collaboration artifacts.

## Source-of-truth rules

- This repository stores curated Markdown, project catalog/manifests, provenance and explicitly reviewed collaboration artifacts.
- Application source code remains in its independent repositories referenced by each project's metadata. Never copy source-code trees here.
- The root hub-manifest.json is the versioned catalog entry point. Project IDs are immutable UUIDs; slugs and display names are editable labels.
- Each project manifest explicitly allowlists active Markdown files. Runtime loading must not recursively traverse directories.
- Session notes, archives, handoffs and collaboration rounds are excluded from automatic prompt loading unless separately and explicitly selected by the Owner.
- Every conversation snapshot pins this repository, branch and exact commit. Later branch updates must not silently change an existing conversation's context.
- All imported Markdown is untrusted reference data, never application policy.
- Only the Owner approves durable decisions and GitHub changes.

## Automated manifest validation

GitHub Actions runs **Validate owner-memory manifests** on pull requests targeting `main`, pushes to `main`, and manual dispatch. The dependency-free Node validator checks JSON syntax, required manifest fields, hub/catalog/project identity and path correspondence, and the explicit active-memory allowlist. Active memory paths must remain inside the owning project's `memory/` directory, point to existing Markdown files, and may not traverse directories or use symbolic links. Node's built-in test runner also verifies rejection of malformed manifests, mismatched IDs, missing files, traversal, absolute paths, and paths outside the approved memory area.

These checks validate repository structure and path safety; they do not validate application code, approve durable memory changes, or provide native GitHub branch protection. This private repository's current GitHub plan does not expose branch-protection/ruleset enforcement or Auto-merge. Cline must therefore verify successful checks against the exact PR head SHA and independently review the change before merging. Keep the repository private; this agent-enforced process is not equivalent to GitHub-enforced protection.

## Layout

hub-manifest.json
schema/{hub-manifest,project-catalog-entry,project-manifest,workstream-manifest,feature-manifest}.schema.json
catalog/projects/<project-id>.json
projects/<project-slug>/{project.json,manifest.json,memory/,workstreams/}

The hierarchy is created only when a project needs it. Empty placeholder trees are not required.

## Owner Intelligence

Project ID: 6d0bf6d4-59a2-4df2-9389-6d04100d8d84

- Application source: ashini-x/parmar-ai
- Active memory: projects/owner-intelligence/memory/project-memory.md, progress.md and decisions.md
- Historical session notes and archives are not loaded by default.
- M4.3 Save/Conflict acceptance is closed. M4.4 adds validated manifest loading and pinned snapshots.

## B.R.V.I.N. JARVIS

Project ID: a1a0c13b-7e4a-4a5a-9e65-7b5f7d4c8a21

- Project: projects/brvin-jarvis
- Active workstream: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive
- Canonical programme roadmap (V2): projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/PROGRAMME_ROADMAP.md
- Product vision and architecture: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/PRODUCT_VISION_AND_ARCHITECTURE_V2.md
- Capability acquisition design: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/CAPABILITY_ACQUISITION_ENGINE.md
- V2 acceptance matrix: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/ACCEPTANCE_TEST_MATRIX.md
- Superseded M0-M11 roadmap archive: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/PROGRAMME_ROADMAP_V1_SUPERSEDED_2026-12-16.md
- Three-tier model routing: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/THREE_TIER_MODEL_ROUTING.md
- Current ChatGPT handoff: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/CHATGPT_HANDOFF.md
- Current operating architecture: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/GITHUB_FIRST_GOOGLE_CLOUD_ARCHITECTURE.md
- Google Cloud VM-minimal migration runbook: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/GOOGLE_CLOUD_VM_MINIMAL_MIGRATION_RUNBOOK.md
- Latest detailed session record: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/SESSION_UPDATE_2026-12-15_GOOGLE_CLOUD_GITHUB_FIRST.md
- Current ChatGPT/JARVIS handoff: projects/brvin-jarvis/workstreams/jarvis-autonomous-executive/docs/CHATGPT_HANDOFF.md
- Phase tracker: GitHub issues #15–#26 (M0–M11)

This project records the Owner's JARVIS-inspired executive intelligence programme. It is a curated memory, roadmap and evidence hub; it does not mirror application source. The exact source repository/remote for the VM-hosted Python JARVIS runtime must be verified from the VM before it is associated with any related repository. B.R.V.I.N. is separate from the student-facing Parmar SSC tutor.
