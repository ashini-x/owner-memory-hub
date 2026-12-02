# Founder Council — Artifact Templates

These templates standardise the GitHub-based exchange between ChatGPT and Cline. Use only the artefacts required for the task tier. Keep one author per file and never let the two agents overwrite each other's records.

## 00 — Product brief

~~~markdown
# Product Brief — <Task title>

- Task ID:
- Source repository:
- Target branch:
- Known starting SHA:
- Owner:
- Date:
- Task tier: Small / Medium / Major

## Problem and desired outcome

## Users and user journeys

## Functional requirements

## Non-functional requirements

## Acceptance criteria

## Existing behaviour/invariants to preserve

## Explicit non-goals

## Product assumptions and unresolved questions

## Known constraints and evidence

## ChatGPT product recommendation (not a binding technical architecture)
~~~

## 01 / 02 — Independent proposal

~~~markdown
# Independent Proposal — <ChatGPT or Cline/Astra>

- Task ID:
- Role:
- Source repository:
- Baseline branch and exact SHA:
- Date:
- Proposal version:
- Files and evidence inspected:

## Executive recommendation

## Current-state findings
For each claim label VERIFIED IN SOURCE, TESTED, PLATFORM-VERIFIED, INFERRED or UNKNOWN.

## Proposed architecture

## Alternatives considered
For each: benefits, drawbacks, complexity, migration, operational risk.

## Existing contracts and components to preserve

## Data/API/provider/schema implications

## Security, privacy and trust boundaries

## Reliability, retries, idempotency, concurrency and failure recovery

## Performance, latency and cost considerations

## Test and verification plan

## Rollout, migration and rollback

## Unresolved questions / experiments

## Confidence and limitations
~~~

## 03 — Cross-review

~~~markdown
# Cross-Review — <Reviewer> reviewing <Proposal author>

- Proposal version and commit SHA:
- Reviewer:
- Date:

## Summary

## Findings
For each finding include:
- Severity: BLOCKING / MAJOR / MINOR / QUESTION
- Claim or proposal section
- Evidence and exact source path/contract
- Why it matters
- Requested response or test

## Accepted parts

## Disagreed parts and reasons

## Missing evidence

## Overall status: ACCEPT / REVISE / NEEDS EXPERIMENT / NOT VERIFIED
~~~

## 04 — Response and resolution

~~~markdown
# Response and Resolution

- Author:
- Review version:
- Date:

For each finding:
- Finding ID:
- Response: ACCEPTED / DISAGREED / NEEDS EXPERIMENT / UNKNOWN
- Source/test evidence:
- Change to proposal:
- Remaining risk:

## Unresolved disagreements

## Recommended next action
~~~

## 05 — Accepted architecture

~~~markdown
# Accepted Architecture Decision

- Task:
- Source repository:
- Baseline commit SHA:
- Proposal/review artefacts:
- Status: Draft / Owner approved / Superseded
- Owner approval and date:

## Decision

## Context and requirements

## Alternatives considered

## Reasons for the decision

## Components/contracts affected

## Data/API/provider/schema impact

## Security and reliability controls

## Failure/recovery behaviour

## Validation and acceptance plan

## Rollout and rollback

## Unresolved risks

## Changes requiring renewed approval
~~~

## 06 — Owner approval

~~~markdown
# Owner Approval

- Task:
- Architecture artefact and commit:
- Approved scope:
- Explicitly rejected/deferred scope:
- Approval date:
- Conditions:
- Release authority:
~~~

## 07 — Implementation handoff

~~~markdown
# Cline Implementation Handoff

- Task:
- Repository:
- Branch:
- Starting base SHA:
- PR URL and number:
- Exact current PR head SHA:
- Cline version/model/provider/reasoning:
- Cline session ID:

## Summary and changed paths

## Mapping to accepted architecture and acceptance criteria

## Tests and commands
Include exact pass/fail/skip counts, exit codes, stderr and warnings.

## TypeScript/build/bundle/CI evidence

## Self-review findings and corrections

## Security/data/API/provider/schema/quota/binding impact

## Known limitations and unresolved issues

## Deployment/rollback notes

## Main-session and aggregate usage (separate fields)
Do not label Cline-native counters as provider billing.
~~~

## 08 — Independent implementation review

~~~markdown
# Independent PR Review

- Repository:
- PR:
- Base SHA:
- Exact reviewed head SHA:
- Changed-file inventory and patch references:
- Reviewer:
- Review date:

## Product brief and architecture conformance

## Correctness and regression findings

## Security, privacy and data-integrity findings

## Failure/retry/idempotency/concurrency findings

## Test-quality and coverage assessment

## CI/review/check evidence for this exact SHA

## Findings by severity and required correction

## Verdict: PASS / FIX REQUIRED / NOT VERIFIED
~~~

## 09 — Closure

~~~markdown
# Council Closure

- Task:
- PR and final head SHA:
- Merge commit SHA:
- Deployment workflow and deployed revision:
- Owner acceptance:
- Date:

## Delivered outcome

## Deviations from accepted architecture

## Tests and production verification

## Defects/corrections and lessons

## Telemetry and measurement limitations

## Follow-up work

## Links to all council artefacts
~~~

Templates are starting formats, not mandatory fields for every small task. Never fill an unknown field with an invented value. Use "unknown / not verified" explicitly.
