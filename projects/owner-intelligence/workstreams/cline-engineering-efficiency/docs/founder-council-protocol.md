# Founder Council Protocol — Planning, Debate and Decisions

Last updated: 2026-12-02 (Asia/Kolkata)
Status: Owner-approved direction; live pilot pending.

## 1. Purpose

This protocol defines how ChatGPT and Cline/GPT-6.2 Astra exchange independent reasoning through GitHub documents without duplicating work or allowing one proposal to anchor the other.

The protocol is human-orchestrated first. A shared document is a handoff, not an automatic message or trigger. The Owner explicitly asks the next agent to read the previous artifact and produce its own output.

## 2. Pin the source baseline

Before a proposal:
- Record repository full name, target branch and exact base commit SHA.
- ChatGPT verifies the remote GitHub baseline through its connected integration.
- Cline verifies local repository identity, origin, branch, HEAD and dirty/untracked work.
- If local and remote SHAs differ, stop comparison until drift is explained.
- Record intentional local changes; never overwrite user work or mistake it for the shared baseline.
- Record date/time and model/mode only when the actual product/provider metadata exposes them.
- Never include credentials, secret values, private customer data or unnecessary logs.

## 3. Task tier and minimum process

### Small
Examples: wording, isolated styling, straightforward single-path correction.
- Concise acceptance criteria.
- One suitable agent makes a brief plan and executes.
- Run appropriate validation.
- No independent full proposals, committee debate or reviewer fleet.

### Medium
Examples: feature spanning several components, database path, queue, API, Telegram delivery or authentication behaviour.
- ChatGPT authors §00-product-brief.md§.
- Astra reads it, verifies local baseline and authors its own investigation/technical proposal.
- ChatGPT reads Astra's proposal and challenges material gaps against the brief and remote evidence.
- Astra responds with source/test evidence and revises where justified.
- Protected architecture/security/data/provider/quota/schema/operational guarantees require explicit Owner approval before implementation.
- Record accepted design and implementation handoff. Separate ChatGPT architecture proposal is optional.

### Major
Examples: provider migration, database/schema change, queue/workflow redesign, new application foundation, security boundary, high-blast-radius or multi-phase change.
- Pin repository and base SHA.
- ChatGPT and Astra each prepare first proposals independently without reading the other's proposal.
- ChatGPT states what remote evidence it could/could not access; Astra cites local paths/symbols/tests where possible.
- Exchange proposals only after both are complete.
- Each challenge identifies a specific disagreement, evidence, impact, severity and proposed verification.
- The challenged agent responds with evidence, revised design or an explicit unresolved question.
- One additional challenge round is the default. Further rounds require material unresolved risk or new evidence, not stylistic disagreement.
- ChatGPT consolidates an ADR while preserving unresolved dissent.
- Owner explicitly approves the selected approach, non-goals and risk acceptance before Cline enters Act Mode.

## 4. Required contents of a technical proposal

1. Task and intended user/business outcome.
2. Repository, branch and exact baseline SHA.
3. Investigation performed and limitations.
4. Current architecture/data flow relevant to the task.
5. Relevant paths, symbols, schemas, tests and workflows.
6. Options considered, including retaining current design or doing nothing.
7. Recommended minimum complete design and reasons.
8. Interface/data contract changes and backward compatibility.
9. Failure modes, retries, idempotency, concurrency, rate limits and quotas where relevant.
10. Security, authentication/authorization, privacy and data handling.
11. Migration, rollout, observability and rollback.
12. Unit/integration/regression/staging/manual test plan.
13. Risks, assumptions, unknowns and evidence needed.
14. Expected changed files/components and items that must remain untouched.
15. Implementation sequence and acceptance gates.

Never invent file paths, tests, runtime behaviour or provider features. Label assumptions explicitly.

## 5. Challenge format

A useful challenge is precise, not adversarial theatre:

- **Finding:** disputed claim or missing requirement.
- **Evidence:** exact file/path/symbol/test/commit or source.
- **Impact:** what may fail or become more expensive/unsafe.
- **Severity:** blocker, major, minor or informational.
- **Question:** what must be verified.
- **Suggested verification:** test, reproduction, query or source inspection.

The responding agent chooses:
- Agree and update the proposal.
- Disagree and provide evidence.
- Partially agree and narrow the concern.
- Mark unresolved because evidence/tools are unavailable.

Do not impersonate real founders, scientists or public figures. Role names describe responsibilities, not actual people.

## 6. Decision rule

There is no automatic model vote, majority vote or authority based on model name/vendor. Evaluate in this order:
1. Owner's explicit objective and non-negotiable constraints.
2. Correctness and compatibility with verified code.
3. Security, privacy, data integrity and operational safety.
4. Maintainability and simplicity.
5. Testability, deployability and rollback.
6. Cost, latency, context use and implementation effort.

If important evidence is missing or a material disagreement remains, present the choice to the Owner with trade-offs. Do not conceal dissent in the ADR.

## 7. Shared GitHub document handling

Canonical task path:

§§§text
projects/owner-intelligence/workstreams/cline-engineering-efficiency/docs/council/tasks/<repository-slug>/<YYYY-MM-DD>-<task-slug>/
§§§

Document ownership:
- ChatGPT: product brief and its independent proposal/review.
- Astra: technical investigation/proposal and response to challenges.
- ChatGPT: consolidated ADR, preserving dissent.
- Owner: approval record.
- Cline: implementation handoff and technical completion report.
- ChatGPT: independent PR/release review and closure.

Never silently overwrite another agent's artifact. Prefer separate author-named files, append-only dated addenda or a new version. If separate branches are used, merge serially and reconcile base/head. Verify branch head before each write. Never have both agents update the same path concurrently.

For the initial pilot, a task folder can be committed through a documentation branch/PR. The Owner manually triggers each reader. Later automation may create issue/branch/PR scaffolding but is not part of the first implementation.

All task discussion remains outside the active-memory allowlist unless Owner approves a concise durable summary. Do not recursively load task archives into every conversation.

## 8. Approval gates

- **Gate A — Product brief:** Owner confirms the written requirement represents the desired outcome.
- **Gate B — Architecture:** Owner approves major design, interfaces, schema/provider/security/operational changes and non-goals.
- **Gate C — Implementation:** Cline acts against the accepted plan.
- **Gate D — PR:** independent review, exact-head CI, required approvals/comments and project gates pass.
- **Gate E — Release:** Owner authorizes merge during rollout; existing workflow deploys; production evidence is recorded.

Small low-risk changes do not need every ceremonial gate, but all repository/CI/release safeguards still apply.

## 9. Handoff and correction rules

Each handoff names:
- Task folder and document paths.
- Repository/base SHA and current feature branch/PR head where applicable.
- What the receiving agent must read and produce.
- Explicit constraints and prohibited actions.
- Verified facts, inferences and unknowns.
- Whether the next step is Plan Mode, Act Mode, review or Owner decision.

Cline's implementation handoff includes exact PR head SHA, changed paths, tests/exit codes, CI evidence, limitations, session ID and main/aggregate usage when available. ChatGPT's review refers to the same SHA. Any new commit invalidates the prior code review and requires a fresh review.

## 10. Disagreement closure

A disagreement closes only when:
- The disputed fact is verified;
- A test, source inspection or operational experiment resolves it; or
- The Owner explicitly chooses a trade-off while understanding the unresolved risk.

Do not keep debating subjective preferences after the Owner has decided. Do not change protected architecture merely to save tokens.
