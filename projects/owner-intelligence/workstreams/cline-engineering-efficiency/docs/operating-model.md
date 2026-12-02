# Operating Model — ChatGPT, Cline and the AI Founder Council

## 1. Purpose

ChatGPT and Cline are two complementary, independent AI co-founders. They should exchange evidence, challenge one another and help the Owner make better product and engineering decisions. The Owner remains the CEO/Product Owner and final authority.

This is not a direct live connection between the model sessions. The initial communication bus is the Owner Memory Hub on GitHub, with explicit prompts, file paths and exact commit SHAs. Do not assume shared credentials, tools or conversation history.

## 2. Responsibility boundaries

### Owner — CEO / Product Owner
- Describes the product/business outcome and desired user experience.
- Sets priorities, scope and acceptable trade-offs.
- Approves material product/architecture decisions and scope changes.
- Retains release authorization during rollout.
- Performs real-world manual acceptance where necessary.

### ChatGPT — Product and Systems Strategist
- Uses the normal ChatGPT app/web interface and currently available connected GitHub/Cloudflare actions.
- Uses prior product discussions and curated project memory to preserve intent.
- Creates product briefs, acceptance criteria and scope boundaries.
- For Medium tasks, reviews Astra's repository-grounded proposal and challenges assumptions.
- For Major tasks, creates an independent proposal before seeing Astra's architecture.
- Reviews evidence and unresolved disagreements.
- Independently reviews the actual PR and exact head SHA.
- Checks required GitHub Actions and review evidence.
- Returns focused correction requests to Cline.
- Coordinates merge/release only after all gates and Owner authorization.
- Verifies deployment evidence and maintains the workstream docs.

ChatGPT must not assume Codex capabilities, local terminal access or any connector action that is not actually available.

### Cline / GPT-6.2 Astra — Technical Co-Founder / CTO
- Works in the selected local checkout and verifies repository identity, branch, base SHA and worktree state.
- Reads applicable project instructions and task-relevant source/dependency paths.
- Produces a concrete technical proposal in Plan Mode.
- Challenges ChatGPT's product/system assumptions when source evidence indicates a problem.
- Responds to cross-review with code/test evidence.
- Implements the approved design in Act Mode.
- Runs complete relevant tests/validation and self-reviews.
- Commits/pushes a feature branch, creates the PR and provides full handoff.
- Stops routine PR polling, merge and deployment work after complete handoff.
- Resumes for specific corrections.

Cline must not assume ChatGPT's connected services or session context exist locally.

### GitHub, GitHub Actions and Cloudflare
- Application repositories remain the source of truth for source, tests and project instructions.
- GitHub is authoritative for branches, PRs, commits, reviews, checks and merge state.
- Existing GitHub Actions and Cloudflare workflows remain authoritative for CI and production deployment.
- Owner Memory Hub stores curated discussion and decisions, not application source copies.

## 3. Task-tiered planning

### Small / isolated
- Short product/task brief.
- Cline makes a concise local plan and implements.
- No full independent architecture debate.
- Use one main agent.
- ChatGPT still independently checks the PR/release evidence where applicable.

### Medium feature
1. ChatGPT writes product brief and acceptance criteria without dictating the code architecture.
2. Cline Plan Mode verifies local baseline and investigates affected code/dependencies.
3. Cline writes an independent technical proposal.
4. ChatGPT reads the exact proposal and writes a focused challenge/review.
5. Astra responds with accepted changes, source-backed disagreement, bounded experiment or unknown.
6. ChatGPT confirms whether material findings are resolved.
7. Owner approves material design/scope.
8. Cline switches to Act Mode and implements.

### Major architecture/security/data/provider change
1. Establish one common repository baseline SHA and one product brief.
2. ChatGPT prepares an independent systems proposal without seeing Astra's architecture.
3. Astra investigates local code and prepares an independent technical proposal without seeing ChatGPT's architecture.
4. Each proposal cites what was inspected and identifies facts, inferences and unknowns.
5. Each model cross-reviews the other proposal.
6. Material disagreements are investigated with source code, tests, platform evidence or bounded experiments.
7. Produce an accepted architecture record comparing options and trade-offs.
8. Owner approves the design before Act Mode.
9. Any material deviation discovered during implementation returns to the Council/Owner before proceeding.

Do not run the major process for ordinary small changes.

## 4. GitHub discussion room and document ownership

Task artefacts live under:

projects/owner-intelligence/workstreams/cline-engineering-efficiency/council/<repository-slug>/<task-id>/

Common artefacts:
- 00-product-brief.md
- 01-chatgpt-independent-proposal.md
- 02-cline-independent-proposal.md
- 03-cross-review.md
- 04-response-and-resolution.md
- 05-accepted-architecture.md
- 06-owner-approval.md
- 07-implementation-handoff.md
- 08-independent-implementation-review.md
- 09-closure.md

Use only the files needed for the task tier.

Rules:
- One author per artefact; no concurrent editing of the same file.
- Preserve each original proposal and review; corrections go in a new response/revision record.
- At every handoff, identify repository, branch, commit SHA and exact paths.
- A document commit being written does not prove the other model read it; the recipient must confirm the commit and contents.
- Do not rely on unmerged changes being present in main.
- Do not put secrets or unnecessary sensitive logs in Council records.
- Do not add every task file to the active memory manifest. Council task records are loaded only when relevant.

Initial workflow is serial and semi-manual. Later orchestration may automate safe transitions only after the process works repeatedly.

## 5. Standard task lifecycle

### A. Product brief
ChatGPT records problem, users, expected behaviour, functional/non-functional requirements, acceptance criteria, non-goals, constraints, invariants, unresolved product questions and target repository/base SHA.

### B. Astra investigation and proposal
Cline verifies local state, reads instructions and task-relevant source, maps dependency edges and tests, compares viable options, identifies failure/security/performance/data risks, proposes implementation and validation sequence, and marks unknowns. Plan Mode is not runtime proof.

### C. Cross-review and resolution
Each challenge identifies:
- Claim/assumption.
- Evidence/path/contract.
- Severity: BLOCKING, MAJOR, MINOR or QUESTION.
- Impact.
- Concrete question, correction or verification experiment.

Astra responses: ACCEPTED, DISAGREED with evidence, NEEDS EXPERIMENT or UNKNOWN. ChatGPT confirms whether the response resolves the issue. Do not manufacture agreement; unresolved trade-offs go to the Owner.

### D. Owner-approved architecture
Record accepted approach, alternatives rejected, reasons, baseline SHA, components/contracts affected, schema/API/provider effects, security/reliability controls, failure/recovery, tests, rollout, rollback and unresolved risks.

### E. Cline implementation
Cline:
1. Implements only the accepted/authorized scope.
2. Adds/updates relevant tests.
3. Runs all required local validation.
4. Preserves exit codes, stderr, failure counts and warnings.
5. Self-reviews complete diff and fixes defects.
6. Commits on feature branch, pushes and creates PR.
7. Gives complete handoff with exact SHAs, test evidence, CI, review findings, risks, deployment notes, session ID and main/aggregate usage when available.
8. Stops routine PR polling/merge/deployment after handoff.

### F. ChatGPT independent PR review
1. Verify exact PR state/base/head.
2. Fetch full changed-file list and patches.
3. Inspect neighbouring code and relevant contracts.
4. Check product brief and accepted architecture conformance.
5. Review correctness, security, privacy, data integrity, retries/idempotency/concurrency and scope as applicable.
6. Assess tests and failure paths.
7. Verify CI for exact current head SHA.
8. Inspect reviews, comments and unresolved threads.

Verdicts:
- PASS — no blocking issue found and required evidence complete.
- FIX REQUIRED — precise corrections return to Cline.
- NOT VERIFIED — required evidence is unavailable or stale.

Every new head SHA triggers another review. Never approve/merge a stale SHA.

### G. Merge and production
- Recheck latest head SHA and mergeability.
- Confirm required CI, approvals and resolved review discussions.
- Obtain Owner authorization during rollout.
- Use expected-head-SHA merge guard where available.
- Record merge commit SHA.
- Let existing GitHub Actions/Cloudflare workflow deploy.
- Verify intended revision, environment, rollout/traffic and health checks.
- Report evidence and gaps honestly.

## 6. Skill policy

Read docs/skill-adoption-register.md before installing any candidate.

- Prefer native on-demand skills after confirming Cline 3.0.76 CLI support.
- Adapt only useful Ponytail/Superpowers/Founder Skill practices after inspecting actual files.
- Use Cline review-team only when major/high-risk scope justifies multiple independent reviewers.
- Create custom skills only for recurring, distinct procedures.
- Keep skills selective and avoid duplicating global rules.
- No hooks, scripts, dependencies, external update mechanisms or global configuration changes without explicit approval and rollback evidence.

## 7. Team/delegation policy

One main Cline agent is the default for small and medium tasks.

Delegate only when:
- Work is genuinely independent and bounded; or
- A major task materially benefits from separate codebase investigation or focused review.

Avoid duplicate repository discovery, redundant reviewer fleets, unbounded spawning and hidden aggregate usage. Use actual evidence to report agent counts.

## 8. Context and quality policy

- Project selection is not a task; Cline should wait after cproj.
- Task-scoped discovery is preferred over a blanket repository scan.
- Applicable mandatory instructions remain required.
- Summarize successful output, never suppress failures/stderr/warnings/exit status.
- Do not skip tests or repeat unchanged tests without reason.
- Do not optimize raw token counts at the cost of correctness/security.
- Keep main-session and aggregate usage separate.
- Cline-native counters are not confirmed provider-billed usage.
- A task with fewer tokens but a shipped defect is not efficient.

## 9. Closeout and memory

At each meaningful phase:
- Update memory/current-state.md and docs/roadmap.md.
- Record only Owner-approved decisions in memory/decisions.md.
- Update relevant benchmark evidence.
- Refresh docs/chatgpt-continuation-prompt.md and docs/cline-founder-council-handoff.md.
- Submit documentation through PR and verify manifest checks on exact head.
- After merge, record exact main/merge SHA and check run.

A new ChatGPT conversation must read the current workstream files before proposing next steps. It must not restart completed phases or assume an unmerged record is on main.
