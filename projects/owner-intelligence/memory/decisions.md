# Accepted decisions

Only record decisions explicitly accepted by the Owner. This draft requires Owner review before saving.

## Decisions Accepted by Owner (Message `4e2ab427-1214-4241-85f6-f5aa6c75cbe3`)

1. **Private Workspace:** Owner Intelligence is a private, Owner-only Gemini workspace.
2. **Owner Authority:** The Owner is the director and final decision-maker.
3. **Gemini Scope:** Gemini handles architecture, planning, critique, review, and project documentation.
4. **Implementation Scope:** ChatGPT Software Engineer handles source-code implementation, testing, pull requests, merging, and deployment after the Owner approves an implementation brief.
5. **Repository Separation:** One private `owner-memory-hub` repository stores curated memory and AI collaboration documents; actual source code remains in independent repositories.
6. **Per-Project Structure (Future Target):** Each project will eventually have separate workstreams, features, and memory paths *(accepted architectural direction; not yet implemented)*.
7. **Conversation Budget:** The existing 200,000-token cumulative budget per conversation must remain unchanged.
8. **M4.6 Scaling Requirement (Planned Work):** M4.6 must solve quadratic prompt growth using the Cloudflare Owner Context Replicator and a fixed per-request budget `B`, targeting `O(N)` aggregate prompt input *(accepted milestone requirement; not yet implemented)*.