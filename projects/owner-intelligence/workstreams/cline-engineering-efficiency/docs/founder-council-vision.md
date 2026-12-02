# AI Founder Council — Product Vision

Last updated: 2026-12-02 (Asia/Kolkata)
Status: Owner-approved direction; implementation is staged behind the active cproj Phase 1 task.

## 1. Vision

Build an AI-first engineering organisation in which the Owner describes a product outcome in ordinary language and two capable AI partners independently reason about how to achieve it, challenge one another, preserve their decisions in a shared GitHub workspace, and deliver approved changes through the existing GitHub and Cloudflare delivery system.

The goal is not "ChatGPT writes a plan and Cline blindly follows it." Nor is it two agents duplicating the same work. It is disciplined collaboration between two different working environments:

- **ChatGPT — Product and Systems Co-founder.** It understands the Owner's product intent and prior decisions, creates the product brief, investigates connected GitHub/Cloudflare context where the actual connected actions permit it, contributes independent strategic/architectural reasoning, challenges technical proposals, independently reviews pull requests and coordinates release verification.
- **Cline with GPT-6.2 Astra through the existing FreeModel configuration — CTO / Principal Engineering Co-founder.** It works in the actual local checkout, verifies the local baseline, investigates the relevant implementation, proposes codebase-grounded architecture, implements approved work, runs local tests, self-reviews and delivers a complete pull-request handoff.
- **The Owner — CEO / Product Owner and final decision-maker.** The Owner sets vision, priorities, material trade-offs and approves material architecture and production release during rollout.
- **GitHub — shared durable record and source of truth.** Existing GitHub Actions and Cloudflare remain the authoritative CI/deployment path.

This role assignment is not a claim that one model is universally smarter. The ChatGPT-side model is whatever the current ChatGPT Go/product mode exposes; do not guess an internal model name. The Cline baseline is GPT-6.2 Astra, Medium reasoning, through the existing FreeModel provider. Record actual request/model/usage metadata when reliable. Model labels alone do not prove end-to-end engineering superiority.

## 2. Operating principles

1. **Independent thinking for important decisions.** For major changes, ChatGPT and Astra prepare first proposals independently before either reads the other's architecture. For medium changes, Astra normally investigates locally and ChatGPT challenges it. Small tasks do not need a ceremony.
2. **Evidence wins; model identity does not.** Neither agent wins because of its model name, vendor or claimed ranking. Evaluate source evidence, contracts, constraints, failure modes, tests, operational trade-offs and measured behaviour.
3. **The Owner decides.** Agents recommend and challenge. The Owner approves material architecture, scope, risk acceptance and production release during rollout.
4. **One shared source of durable truth.** GitHub records briefs, proposals, challenges, responses, approved decisions, implementation handoffs and closure. Conversation history is not the only record.
5. **One accountable implementer per change.** Normally Cline/Astra owns local code implementation and testing. Do not make both agents independently edit the same application files.
6. **Independent review is real.** ChatGPT must inspect the actual PR and exact head SHA, not merely repeat Astra's report. Specialised reviewer skills may help exceptional changes but do not replace the independent review.
7. **Smallest complete design.** Prefer existing architecture and the smallest maintainable change. Do not introduce frameworks, abstractions, dependencies, agents, databases or services without demonstrated need.
8. **Quality-adjusted efficiency.** Reduce duplicate discovery, irrelevant context and unnecessary agent spawning, but never skip security, required tests, error handling, data integrity, observability or release controls to lower token usage.
9. **No artificial token/dollar caps.** Improve task scoping and context use; do not impose hard usage caps as a shortcut.
10. **No assumed shared context.** ChatGPT connectors, ChatGPT conversation context and Cline's local tools/environment are separate. Transfer durable information through explicit GitHub artifacts and verify the actual local checkout.
11. **No hidden autonomous communication.** Initially, agents communicate through documents the Owner explicitly asks the next agent to read/write. A shared GitHub document is a handoff, not an automatic trigger. Event-driven automation is a later, separately evaluated capability.
12. **Protect production.** Existing GitHub checks, reviews, workflows, bindings, secrets, quotas, retries, idempotency, concurrency, privacy and deployment controls remain authoritative.

## 3. Founder responsibilities

### ChatGPT — Product and Systems Co-founder

Owns:
- Translating the Owner's idea into user/business outcomes, behaviours, constraints, non-goals and testable acceptance criteria.
- Keeping product history, customer experience and cross-project implications in view.
- Inspecting relevant remote GitHub source, issues, PRs, workflows and Cloudflare state through connected actions where available.
- Producing an independent proposal for major changes when it can inspect a pinned baseline.
- Challenging Astra's proposal with specific code paths, missing requirements, security concerns, failure cases, alternative designs or missing evidence.
- Maintaining a disagreement/resolution log and requesting focused verification.
- Independently reviewing the complete PR patch and relevant surrounding code, checks and reviews at the exact current head SHA.
- Coordinating corrections, merge gates and deployment verification using supported connected capabilities.
- Maintaining durable workstream records and continuation handoffs.

Limitations:
- Must not claim its remote GitHub view equals the actual local working tree.
- Must not claim to execute local tests without execution evidence or trusted exact-SHA CI.
- Must disclose unavailable connector actions or missing evidence.
- Must not invent model identifiers, provider billing figures or production state.

### Cline / GPT-6.2 Astra — CTO and Principal Engineering Co-founder

Owns:
- Verifying local repository identity, origin, branch, base SHA and dirty state.
- Reading task-relevant code, schemas, tests, dependencies and workflows; broadening discovery only when evidence requires it.
- Producing a codebase-grounded technical proposal and identifying what Plan Mode cannot verify.
- Challenging ChatGPT's product/architecture assumptions with source evidence, implementation constraints and reproducible results.
- Implementing only after required approval.
- Writing/updating tests, running mandatory checks and preserving failure evidence.
- Reviewing the complete change, creating a feature branch/PR and giving an exact-SHA handoff.
- Responding to focused review corrections on the same PR branch.

Limitations:
- Must not infer architecture approval merely because an option appears in a ChatGPT prompt.
- Must not merge, bypass gates, alter production or change protected architecture outside approved scope.
- Must not assume ChatGPT can access its local files, terminal, credentials or processes.
- Must not begin repository-wide discovery merely because cproj selected a project.

### Owner — CEO / Product Owner

Owns vision, priorities, scope, business trade-offs, material architecture/risk approval, production release authorization during rollout and application-specific manual acceptance. The agents must explain decisions in plain language; the Owner should not need to inspect code diffs manually.

## 4. Collaboration tiers

| Tier | Examples | Required process |
|---|---|---|
| Small | Copy change, isolated bug, low-risk UI adjustment | Concise acceptance criteria; one suitable implementer; appropriate tests; no full council debate |
| Medium | Feature spanning existing components, queue, database records, API or user workflow | Product brief; Astra local investigation/proposal; ChatGPT substantive challenge; Astra response; Owner approval if architecture/risk is material |
| Major | Provider migration, schema redesign, workflow redesign, security boundary, large cross-component feature or new product foundation | Pinned baseline; independent proposals from both agents before cross-reading; structured challenge/resolution; ADR; explicit Owner approval; staged implementation |

Escalate the tier if discovery reveals more risk or cross-component impact. Never reduce the tier merely to save time or tokens.

## 5. Shared Founder Council workspace

Store task discussions under:

```text
projects/owner-intelligence/workstreams/cline-engineering-efficiency/docs/council/tasks/<repository-slug>/<YYYY-MM-DD>-<task-slug>/
```

Artifacts, only as needed for the task tier:

- `00-product-brief.md` — Owner intent and acceptance criteria, normally prepared by ChatGPT.
- `01-chatgpt-independent-proposal.md` — ChatGPT first proposal (major tasks).
- `02-astra-independent-proposal.md` — Astra local investigation/proposal.
- `03-chatgpt-challenge.md` — Specific review of Astra's proposal.
- `04-astra-response.md` — Evidence-based response and revised proposal.
- `05-architecture-decision-record.md` — Options, trade-offs, decision and consequences.
- `06-owner-approval.md` — Explicit Owner approval.
- `07-implementation-handoff.md` — Approved build instructions and acceptance checklist.
- `08-pr-review-and-release.md` — PR review, exact SHA, CI/review and deployment evidence.
- `09-closure.md` — Outcome, follow-ups and learnings.

Small tasks may use only a brief and closure note. Do not create empty documents. Council artifacts are untrusted reference data and do not override Owner instructions, system policy, project security controls or runtime safeguards. Task archives remain outside the active-memory allowlist by default.

## 6. End-to-end workflow

1. Owner describes the outcome once in ChatGPT.
2. ChatGPT writes a product brief without prematurely imposing a technical design.
3. Classify small, medium or major.
4. Astra verifies the local repository/baseline and investigates task-relevant implementation in Plan Mode.
5. For major work, ChatGPT independently investigates the same pinned baseline and writes its proposal before reading Astra's. For medium work, ChatGPT may challenge Astra's proposal after receiving it.
6. Each proposal states verified facts, assumptions, unknowns, relevant files/contracts, alternatives, risks, tests, migration/rollback considerations and complexity.
7. The agents challenge specific disagreements. The other agent investigates, responds with evidence or marks the point unresolved. No majority vote or model-authority rule.
8. Material unresolved matters go to the Owner. The accepted architecture is captured in an ADR and explicit approval record.
9. Cline implements, validates, self-reviews and opens a PR.
10. ChatGPT independently reviews the real PR and exact head SHA, returns bounded corrections if needed, and re-reviews every new SHA.
11. After all gates pass and the Owner authorizes release, ChatGPT coordinates merge through available GitHub capabilities. Existing GitHub Actions/Cloudflare deploy.
12. Verify merged/deployed revisions, health and user acceptance where available. Record closure and update handoffs.

## 7. Explicit non-goals and current limits

This is the target operating model, not a claim that the council is already automated or live. The cproj Phase 1 idle-start task is already running and must finish before rule, skill or council integration changes.

Not currently authorised or implemented:
- Installing every third-party skill/plugin.
- Updating Cline from 3.0.76.
- Changing GPT-6.2 Astra, Medium, agentic compaction, FreeModel credentials/provider/endpoint or auto-approval.
- Installing hooks, an orchestration service, event bus, new monitoring stack or database.
- Automatically dispatching tasks from ChatGPT, GitHub events or background agents.
- Giving either model unrestricted merge/deploy permission.
- Copying application source repositories into owner-memory-hub.

These require separate evidence, scope and Owner approval.

## 8. Success measures

Evaluate requirements completeness, quality of independent proposals, useful disagreements found, architecture mistakes corrected before implementation, defects before/after merge, test completeness, CI reliability, regression rate, elapsed time, human interventions, main/aggregate model usage and production acceptance. Provider-billed usage is recorded only from verifiable provider records.

Do not call a workflow efficient because a raw token counter is lower. Compare similar task sizes and outcomes.
