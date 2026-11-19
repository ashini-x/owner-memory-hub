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
