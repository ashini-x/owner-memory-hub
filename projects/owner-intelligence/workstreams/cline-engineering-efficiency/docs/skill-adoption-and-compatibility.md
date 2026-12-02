# Skill Adoption and Compatibility Register

Last updated: 2026-12-02 (Asia/Kolkata)
Status: Research shortlist only. No third-party skill has been installed or authorised by this document.

## 1. Policy

Use skills to provide focused, reusable expertise—not to accumulate prompt packages. A skill is an instruction bundle and may include scripts, dependencies, hooks or external calls. Treat it like a third-party dependency:

- Inspect upstream repository, exact version/commit, licence, files, scripts and installation instructions.
- Check support for the exact installed agent/version and classify support as full, partial or instruction-only.
- Inspect shell commands, Python/Node code, network access, environment-variable access, telemetry, file writes and secret handling.
- Compare against existing Cline global rules/references; avoid duplicate or contradictory instructions.
- Pin the reviewed version, create a backup and verify rollback before installation.
- Test with a bounded non-production task and record context overhead, behaviour, quality and regressions.
- Do not auto-update skills without review.
- Do not install anything during the active Phase 1 cproj task.
- No skill overrides Owner decisions, project security instructions, mandatory tests or release controls.

Cline 3.0.76 is the preserved baseline. Newer Cline documentation describes native Agent Skills, but this workstream has not yet verified the exact feature set of the pinned 3.0.76 build. Do not assume newer UI/CLI instructions apply. Verify local skill discovery/invocation first. A changelog/version check alone does not prove activation.

## 2. Recommended shortlist

### A. Ponytail — high-priority engineering-principles review

Upstream: https://github.com/DietrichGebert/ponytail
Licence: upstream README identifies MIT.
Purpose: pragmatic senior-engineer approach—inspect existing code/platform features, avoid unnecessary abstractions/dependencies, make the smallest complete change, retain security/error handling/accessibility, and leave tests for risky logic.

Compatibility note: current upstream describes Cline as an instruction-only adapter. It loads an always-on ruleset but does not provide the richer skill commands supported in some other hosts. Its benchmark numbers are the author's own results, not a guaranteed outcome in this environment.

Recommendation:
- Study `skills/ponytail/SKILL.md` and the Cline adapter.
- Consider adopting only non-conflicting principles into the existing context-efficient rule after Phase 1 and a full diff review.
- Do not blindly copy a large always-on `AGENTS.md`/ruleset; measure startup/context overhead and check for duplication.
- Do not assume `/ponytail-review`, `/ponytail-audit` or other host-specific commands work in Cline 3.0.76.

### B. Superpowers — selected software-development practices

Upstream: https://github.com/obra/superpowers
Skills source after the upstream v2.0 separation announcement: https://github.com/obra/superpowers-skills
Purpose: structured brainstorming, design documents, implementation planning, systematic debugging, test-driven development, verification before completion and safe branch finishing.

Recommendation:
- Treat it as a source of practices, not a mandatory end-to-end framework.
- Candidate practices: brainstorming/product clarification; writing plans; systematic debugging; test-driven development; verification before completion; code review and finishing a branch.
- Prefer inline execution and one final review for normal tasks. Subagent-driven development is not the default because it can add context, latency and duplicate work.
- Verify the exact current upstream structure and Cline 3.0.76 compatibility before installation. Latest upstream release notes describe a skills-repository separation; do not copy old paths from older tutorials.

### C. Founder Skill — business/product strategy only

Upstream: https://github.com/Jakeschincariol/founder-skill
Licence: upstream README identifies MIT.
The upstream currently lists eleven skills, including founder-board, founder-competitors, founder-consumer, founder-pricing, founder-CFO, founder-marketing, founder-brand, founder-ops, founder-launch, founder-offer and founder-plan.

Useful lenses:
- founder-board: challenge a business idea using several strategy frameworks.
- founder-competitors: competitor landscape.
- founder-consumer: simulated buyer scenarios.
- founder-pricing/founder-CFO: pricing, margins and unit economics.
- founder-plan/launch/marketing: go-to-market planning.

Recommendation:
- Use only when evaluating a business, new product, pricing, market or launch decision.
- Do not load for ordinary engineering tasks.
- Treat simulated consumers and board outputs as hypotheses, not actual customer research or endorsements by public figures whose frameworks are referenced.
- Upstream README describes Python 3.8+ for its tools; inspect scripts and runtime needs before use.
- Validate Cline compatibility; upstream installation instructions are primarily Claude-oriented.

### D. Cline Skills — optional specialised review

Upstream: https://github.com/cline/skills
Candidate: `review-team`.
Purpose: separate perspectives such as correctness, security, architecture, simplicity, UX, reliability, telemetry, testing and compatibility.

Recommendation:
- Keep disabled/uninstalled until compatible with Cline 3.0.76.
- Consider only for genuinely major/high-risk changes or when ChatGPT cannot independently cover a necessary review dimension.
- Do not run a reviewer fleet for small/medium tasks. Main-vs-aggregate usage differences were observed in the earlier benchmark; any benefit must be measured.
- Specialist output is advisory and must be checked against source/tests.

## 3. First-party council skills to develop later

After Phase 1, build a small first-party prompt/skill set from the council protocol rather than installing overlapping frameworks:

1. Product-brief preparation.
2. Independent architecture investigation (Astra Plan Mode).
3. Architecture challenge/review (ChatGPT).
4. Evidence-based response to challenge (Astra Plan Mode).
5. Approved-plan implementation handoff (Astra Act Mode).
6. Verification-before-completion and exact-SHA PR handoff.
7. Independent PR review and release verification (ChatGPT).

Keep these as documented prompts first. Convert to native skill files only after Cline 3.0.76 compatibility is verified and actual context/behaviour is tested.

## 4. Installation gate

No skill is installed until:
1. Upstream source and exact commit/version are recorded.
2. Licence is checked.
3. Agent/version compatibility is tested.
4. Contents, scripts, network and environment access are inspected.
5. Duplication/conflict with four current global Cline rules and three specialist references is reviewed.
6. Backup and rollback are prepared.
7. Scope is selected (project-local before global where practical).
8. A bounded test verifies activation and output.
9. Context overhead, quality and regressions are recorded.
10. Owner approves enabling for normal use.

No hooks, auto-updaters, telemetry or dependency installs are implicit in a skill recommendation.

## 5. Research references checked 2026-12-02

- Ponytail: https://github.com/DietrichGebert/ponytail
- Superpowers: https://github.com/obra/superpowers
- Superpowers skills: https://github.com/obra/superpowers-skills
- Founder Skill: https://github.com/Jakeschincariol/founder-skill
- Cline Skills: https://github.com/cline/skills
- Cline skills documentation: https://docs.cline.bot/customization/skills
- Cline CLI 3.0.76 release notes: https://github.com/cline/cline/blob/main/apps/cli/CHANGELOG.md

Re-check upstream before installation; this register is not a frozen compatibility certification.
