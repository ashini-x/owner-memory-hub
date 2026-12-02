# Owner Scope Decision — Fatman Mode Is Permanently Out of Scope

- Task ID: `photo-captionless-flow-20261202`
- Decision owner: Product Owner
- Decision date: 2026-12-02 (Asia/Kolkata)
- Applies to: this task and all future work in this project unless the Owner explicitly reverses this decision in a new, direct instruction.

## Binding decision

**Do not touch Fatman Mode — now or in the future.** This is a permanent product-scope boundary, not a temporary deferral and not a suggestion to create a later Fatman task.

For the current Captionless Photo Doubt Benchmark 2, optional-caption support applies to the ordinary SSC doubt flow only.

## What this means

1. Do not implement, modify, refactor, optimize, redesign, specifically test/validate, document, or otherwise work on Fatman Mode.
2. Do not inspect or alter Fatman-specific source code, tests, prompts, retrieval/query construction, citations, configuration, storage, runtime behavior, or release procedures as part of this work.
3. Do not create or run Fatman-specific tests, acceptance criteria, follow-up tasks, backlog items, proposals, or roadmap recommendations.
4. Do not route the generic `DEFAULT_PHOTO_QUESTION` (or any equivalent placeholder) into Fatman retrieval.
5. Keep this benchmark strictly within the ordinary SSC photo-doubt path. Captionless single photos and photo-only albums may be supported there, subject to the approved ordinary-SSC requirements.
6. Do not change Fatman behavior indirectly through a shared helper, shared admission path, shared prompt, or refactor. A change is out of scope if it changes Fatman behavior, even when the changed code is shared.
7. If the ordinary SSC implementation cannot be isolated without touching Fatman code or changing Fatman behavior, **stop and report the exact blocker**. Do not improvise a workaround, edit shared code, add a Fatman regression test, or proceed to Act implementation without a new explicit Owner decision.
8. Do not interpret this decision as permission to preserve, repair, or characterize Fatman through code changes or targeted tests. Leave it entirely alone. A mandatory full-repository CI/test run may incidentally execute existing Fatman tests unchanged; do not inspect or edit those tests or investigate/fix a Fatman-specific failure under this task. Report such a failure as out of scope.

## Relationship to the product brief and cross-review

This decision is authoritative and supersedes any broader wording in `00-product-brief.md` that could be read as applying optional-caption behavior to Fatman Mode, as well as CR-01's proposed Fatman-specific acceptance-test additions in `03-chatgpt-cross-review.md`.

CR-01 is resolved by product scope: Fatman Mode is excluded entirely. Do not perform the proposed Fatman code inspection or add the proposed Fatman tests.

The remaining cross-review findings CR-02, CR-03, and CR-04 still require Astra's evidence-backed Plan Mode response. For CR-03, apply guards and fallback rules only within the ordinary SSC scope; do not inspect or modify Fatman-specific paths to establish them.

## Required next gate

Astra must remain in **Plan Mode** and:

- acknowledge this binding scope decision;
- confirm the ordinary SSC-only implementation can be isolated without touching Fatman code or changing Fatman behavior;
- respond to CR-02, CR-03 and CR-04 with evidence, tests and known limitations;
- identify any shared code boundary that could affect Fatman without editing or testing it;
- provide a revised implementation plan and acceptance mapping for ordinary SSC only;
- stop for Owner review.

No Parmar AI source changes, implementation branch, commit, push, merge, preview deployment, production deployment, or traffic change is authorized by this decision.