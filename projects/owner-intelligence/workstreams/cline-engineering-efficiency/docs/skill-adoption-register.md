# Skill Adoption Register — Founder Council

Last reviewed: 2026-12-02 (Asia/Kolkata)

## Purpose

Evaluate specialist AI skills for the Owner's two-agent engineering workflow without installing large, overlapping or unsafe instruction bundles.

This is a review register, not an installation record. None of the external candidates below is recorded as installed or Owner-approved for global use.

## Decision principles

- A skill is a reusable, on-demand specialist procedure, not another AI model or an automatic agent.
- Prefer progressive/on-demand loading over another always-on global rule.
- First inspect the skill's actual contents, scripts, hooks, dependencies, permissions, update behavior and licence.
- Keep the existing Cline global rules and references intact. Merge only non-duplicative improvements after testing.
- Avoid skills that create broad subagent swarms or duplicate the other model's review by default.
- Confirm compatibility with the actual installed Cline 3.0.76 CLI and Cloud Shell environment. Current documentation for a newer editor/extension is not proof of the CLI's exact behaviour.
- Pin a reviewed version/commit when adopting third-party content; do not blindly auto-update executable or instruction content.
- No secrets, credentials or production access should be added by a skill.
- No candidate is installed during the already-running Phase 1 task.

## Candidate register

| Candidate | Main value | Compatibility / limitations | Recommendation | Status |
|---|---|---|---|---|
| Cline native Agent Skills | On-demand reusable task procedures with progressive loading | Current Cline documentation describes global ~/.cline/skills and workspace .cline/skills. Verify actual CLI 3.0.76 discovery, trigger and tool support before use. | Use as the preferred mechanism for small, curated custom skills once verified. | Research complete; no custom skills installed by this workstream yet |
| Ponytail — DietrichGebert/ponytail | Pragmatic simplicity, reuse existing components/platform capability, minimal necessary code, retain security/tests; includes Cline-specific .clinerules adapter | Upstream README reports its benchmark results in Claude Code with a particular model/task set; not independently validated for this FreeModel/Cline setup. Its full package contains multiple modes/commands and a band/telemetry feature tied to Claude Code. Avoid importing its entire rule pack. | High-priority source of principles. Review the exact Cline adapter and selectively adapt into one on-demand skill or a minimal existing-rule edit. | Reviewed candidate; not installed |
| Superpowers — obra/superpowers | Brainstorming, design approval, implementation planning, TDD, debugging, review and verification methods | Current upstream installation list names multiple harnesses but does not list Cline. Some files are generic skills; full workflow also promotes subagent-driven development. Do not assume native Cline integration or install the full bootstrap. | Adapt selected methods into native Cline skills only after individual file review; one-agent default remains. | Reviewed candidate; not installed |
| Founder Skill — Jakeschincariol/founder-skill | Business/venture lenses: founder-board, competitors, consumer hypotheses, pricing, CFO/unit economics, offer, marketing, brand, operations and launch | Upstream calls these Claude skills. Several workflows use subagents and local Python scripts; verify each dependency and adapt individual methods. Its simulated consumer panel is not real market research. | Use selected business-analysis methods for venture/product decisions only. Do not load into ordinary coding tasks or run 100 simulated buyers by default. | Reviewed candidate; not installed |
| Cline review-team — cline/skills | Specialist subagents for correctness, security, architecture, conventions, simplicity, UX, reliability, telemetry, testing, compatibility and docs | It deliberately runs a fleet of reviewers; overlaps with ChatGPT's planned independent review and can increase aggregate usage. | Reserve for major/high-risk changes or when a truly independent specialist review adds value. | Reviewed candidate; not installed |
| Cline frontend-design skill — cline/skills | UI direction and production-grade frontend design | Useful only for frontend/UI tasks; not an architecture or backend skill. Verify bundled files and Cline CLI compatibility. | Optional task-triggered skill for UI projects after review. | Candidate; not installed |
| Cline SDK skill — cline/skills | Building agents and software using Cline SDK | Relevant only if the Owner later builds on Cline SDK; not a general application-engineering skill. | Do not install for current Parmar AI/AskMoina/BRVIN work unless building Cline-based agent infrastructure. | Candidate; not installed |

## Source repositories

- Ponytail: https://github.com/DietrichGebert/ponytail
- Superpowers: https://github.com/obra/superpowers
- Founder Skill: https://github.com/Jakeschincariol/founder-skill
- Cline skills: https://github.com/cline/skills
- Cline skills documentation: https://github.com/cline/cline/blob/main/docs/customization/skills.mdx

Review sources on 2026-12-02. Upstream contents and compatibility may change; repeat the review before installation.

## Recommended adoption sequence

### First — verify Cline skills support in the installed CLI

Read the official Cline skills documentation and inspect the installed CLI 3.0.76's actual skill discovery behaviour. Use a harmless temporary test skill in an isolated directory or a documented read-only help/list command if available. Verify:
- Which global and workspace paths are read by this exact CLI.
- Whether metadata is discovered without manually prompting.
- Whether the SKILL.md body is loaded only when relevant.
- Whether explicit slash invocation is supported.
- Whether scripts/resources are executed and under which permissions.
- Whether the provider/model setup supports the needed skills tool calls.

Do not modify Cline's current global rules, start-up launcher or provider configuration during this verification.

### Second — build the Council's own minimal skills

Prefer purpose-built, small skills rather than copying whole external frameworks:
1. founder-council: task tiering, independent proposal and challenge workflow.
2. architecture-review: alternatives, constraints, coupling, failure modes and evidence.
3. systematic-debugging: root-cause workflow and hypothesis validation.
4. verification-before-handoff: complete tests, exact SHAs and honest report.
5. security-review: trust boundaries, authentication/authorization, privacy and data integrity.
6. product-discovery: user problem, workflows and acceptance criteria for product work.

These should be separate, selectively triggered skills. They must not repeat or weaken the four existing global rules or three specialist references.

### Third — selective upstream adoption

- Review and possibly adapt Ponytail's Cline-specific adapter.
- Review Superpowers brainstorming, writing-plans, test-driven-development, systematic-debugging and verification practices individually. Do not copy its complete subagent-driven workflow.
- Review Founder Skill's board, competitor, pricing, CFO and launch lenses individually for business tasks. Treat all simulated buyer feedback as generated hypotheses.
- Use Cline review-team only when the task's risk/complexity warrants it.

### Fourth — controlled validation

Adopt one skill at a time:
- Record upstream repository and pinned commit/tag.
- Record exact files copied/adapted and local modifications.
- Run a small non-production task.
- Verify triggering, context overhead, instruction conflicts and resulting quality.
- Compare main and aggregate Cline usage when reliable data exists.
- Keep a rollback copy and documented uninstall steps.
- Obtain explicit Owner approval before global installation or changing active rules.

## Not recommended

- Installing every candidate together.
- Enabling a large multi-agent review team for small/medium tasks.
- Running 100 synthetic consumer agents as a substitute for real interviews or experiments.
- Enabling auto-updating third-party instructions/hooks in the global Cline environment.
- Installing unreviewed hooks, scripts, dependencies or network integrations.
- Adding more always-on rules that repeat existing guidance.
- Claiming author-reported benchmark savings will occur with GPT-6.2 Astra through FreeModel.

## Adoption decision record

As of 2026-12-02:
- The candidate repositories have been identified and reviewed at the README/documentation level.
- No external package has been installed by this workstream.
- No Cline configuration, global rule, local project rule, model, provider, key, launcher, hook or monitoring system has been changed for skill adoption.
- Detailed source/script review and CLI compatibility verification remain implementation tasks.
