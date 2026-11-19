# BRɅIN Owner Intelligence

## Overview
BRɅIN Owner Intelligence (topic: Owner Intelligence) is a private, Owner-only Gemini workspace. This file captures durable goals, architecture, roles, and constraints based on the reviewed Owner transcript and requires Owner review before saving.

## Roles and Governance
- **Owner:** Director and final decision-maker.
- **Gemini:** Handles architecture, planning, critique, review, and project documentation.
- **ChatGPT Software Engineer:** Handles source-code implementation, testing, pull requests, merging, and deployment after the Owner approves an implementation brief.

## Repository and Memory Architecture
- **Memory Hub:** One private `owner-memory-hub` repository stores curated memory and AI collaboration documents.
- **Source Code Separation:** Actual source code remains in independent repositories outside `owner-memory-hub`.
- **Multi-Project Separation (Planned):** Each project is planned to eventually have separate workstreams, features, and memory paths (not yet implemented).

## Constraints and Scaling Targets
- **Conversation Token Budget:** The existing 200,000-token cumulative budget per conversation must remain unchanged.
- **M4.6 Scaling Requirement (Planned):** Milestone M4.6 must solve quadratic prompt growth using the Cloudflare Owner Context Replicator and a fixed per-request budget `B`, targeting `O(N)` aggregate prompt input (not yet implemented).

## Known Scope Gaps
- Specific technical details of completed milestones M0–M4.2 and planned milestones M4.4, M4.5, M4.7, and M4.8 are not included in the available transcript excerpt.