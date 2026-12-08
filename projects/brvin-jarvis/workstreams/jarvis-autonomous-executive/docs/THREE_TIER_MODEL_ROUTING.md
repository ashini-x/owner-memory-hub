# B.R.V.I.N. Adaptive Three-Tier Task Routing

**Status:** Owner-directed policy revision recorded 2026-12-08; application code alignment and live acceptance remain pending.  
**Owner:** thenewtongs  
**Purpose:** Use a dynamic, evidence-driven model selector. Never hardcode one model as the only permanent choice for a tier.

## 1. Routing dimensions

The three tiers represent **task complexity**, not model brand, price class, modality, or three separate personas:

- **Tier 1 — Small / Routine:** everyday conversation, short summaries, extraction, basic analysis, simple operations and initial triage.
- **Tier 2 — Medium:** multi-step reasoning, ordinary software engineering, bounded coding/debugging, implementation plans, architecture comparison and non-trivial decisions.
- **Tier 3 — Major / Hard:** complex architecture, difficult engineering problems, multi-stage incidents, critical recovery, high-complexity planning and tasks requiring the strongest available reasoning.

Vision is a separate capability requirement. A task at any complexity tier may require image understanding. The request classifier must produce both a complexity tier (1, 2 or 3) and a required-capabilities set. Image/screenshot input adds the vision requirement; it does not automatically turn every image request into Tier 3.

One central B.R.V.I.N. orchestrator owns conversation, task state, execution and final response. The three engineering competencies (Principal DevOps Engineer, Senior AI Scientist and Executive Systems Architect) remain integrated capabilities of one intelligence, not independent agents.

This policy supersedes the earlier design in which Tier 3 was defined exclusively as a visual-input route.

## 2. Owner-confirmed Astra evidence and preference

The Owner confirmed on 2026-12-08 that the submitted implementation campaign was performed with exact FreeModel model ID **gpt-6.2-astra**, and that Astra works well and produces better results in actual use.

Supporting historical setup evidence also records:
- A successful authenticated Responses API request using exact model ID gpt-6.2-astra.
- A successful Codex task returning the expected Astra smoke marker.
- The most recent M0–M5 implementation campaign was reported by the Owner as executed using Astra.

The final M4 probe batch used DeepSeek V4.1 Flash for the small probe and Claude Opus 5.5 for medium/major probes. The latter two requests returned HTTP 503 overloaded. The candidate selector excluded Astra from that specific batch because the catalogue exposed context metadata as zero/invalid. Astra was not attempted and did not fail in that batch. These separate evidence streams must not be conflated.

Astra is a strong preferred candidate for major/hard tasks and may also be selected for medium tasks when current evidence supports it. This is a preference, not a fixed model binding. The router may choose another suitable model for a medium task if it gives better task-specific quality, reliability, latency, tool correctness or verified token cost.

## 3. Dynamic candidate pools — not a frozen ranking

The following model IDs are examples already present in the programme's candidate lists or final catalogue evidence. They are candidate pools only. Their presence here does not assert that they are currently available, healthy, account-authorized, capable, priced, or benchmark-certified.

### Tier 1 — Small / Routine

Candidate pool examples:
- gpt-6-luna
- deepseek-v4.1-flash-1017
- glm-5.3-flash
- gpt-5.6-terra
- glm-5.3
- claude-haiku-5.5
- gpt-5.5
- grok-4.5

Choose the lowest-cost/latency model that meets the measured minimum quality and tool-use requirements for the task.

### Tier 2 — Medium

Candidate pool examples:
- gpt-6.2-astra
- gpt-5.6-terra
- deepseek-v4.1-flash-1017
- glm-5.3
- kimi-k3
- claude-opus-5-5
- gpt-6-astra

The router must benchmark medium-task performance and select dynamically. Do not force Astra on every medium task. If another eligible candidate consistently completes medium tasks more accurately, reliably or economically, it may be selected. Astra remains eligible for consideration when its actual capabilities, safe request bound and account conditions permit.

### Tier 3 — Major / Hard

Candidate pool examples:
- gpt-6.2-astra
- deepseek-v4-pro-0813
- claude-opus-4.8
- claude-opus-5-5
- kimi-k3
- glm-5.3
- gpt-6-astra

Prefer a strong reasoning candidate with measured task quality and reliability. Astra is the Owner-confirmed preferred candidate to try for demanding reasoning when it is available and safe. If Astra is down, overloaded, fails quality requirements or exceeds its safe request bound, use the best currently eligible alternative. No fixed substitute or static fallback order is required.

### Independent vision requirement

For any task containing an image, screenshot or visual evidence, add a vision capability requirement. Select only a candidate whose current authenticated catalogue record or separately validated provider capability proves vision support. Do not assume Astra or any other model is vision-capable because it is good at text reasoning. After visual extraction, a bounded Tier 2 or Tier 3 reasoning pass may be used when the same task also requires deeper engineering analysis.

## 4. Eligibility and unknown context

Refresh the authenticated FreeModel /v1/models catalogue, or use a snapshot whose freshness is explicitly within policy. For each candidate verify:

1. Exact model ID appears once and is available to the active key/account/plan.
2. Required capabilities are supported (reasoning, tools, vision, streaming, structured output, etc.).
3. Current model health and provider availability permit the request.
4. Context information is sufficient for the request or a conservative empirical request bound has been established.
5. Exact active-plan multiplier/pricing evidence is current and verified.
6. Account allowance, request quota and no-top-up/no-auto-recharge condition are verified.
7. Circuit-breaker state, task budget and output-token cap permit dispatch.

A context_window value of zero, null, missing or unparseable is **unknown**, not zero usable tokens and not unlimited context. Do not globally discard Astra solely because of this metadata field: successful Owner-reported campaign use and prior Astra API/Codex smoke evidence demonstrate actual operation. Until the maximum context is measured, use Astra only within a conservative empirically demonstrated prompt/output envelope. Record the largest successful safe envelope and test boundary deliberately under an approved cost budget. For requests exceeding that proven bound, use a model with a sufficiently known context or split the task safely. Never invent Astra's maximum context.

An unknown multiplier, unknown account charging behavior or unverified no-top-up guarantee is a cost blocker. Do not make live requests until the Owner's strict no-spend preflight is met.

## 5. Dynamic ranking

Apply hard eligibility filters first, then rank candidates using:
- Correctness on the relevant B.R.V.I.N. benchmark class.
- Reasoning-plan quality and completeness.
- Tool-call selection and schema correctness.
- Reliability, success/failure rate and current circuit-breaker state.
- Measured median and tail latency.
- Verified weighted token cost / active-plan multiplier.
- Available context safety margin and output limit.
- Exact model ID as a deterministic tie-breaker only.

Keep separate benchmark categories for routine work, medium engineering, major/hard reasoning, tool selection, and vision. Do not preload scores or claim that a model is best without task-specific measurements. Record why a model was selected, skipped, cooled down or replaced.

## 6. Bounded failover and error handling

- Temporary model-scoped HTTP 503 / overloaded: mark that exact model as temporarily unavailable, apply a bounded cooldown, then try the next eligible candidate once within the attempt budget.
- Model not found or unavailable: refresh the catalogue once, re-evaluate the exact ID and choose a supported alternative.
- Context overflow: use a candidate with a sufficiently verified context or split/compact the work safely.
- Account/key quota, spend exhaustion, account-wide rate limit, or unverified no-top-up: stop. Do not evade a shared account limit by cycling model IDs.
- Authentication/scope errors: stop.
- Timeout after dispatch, interrupted stream, partial response or uncertain provider outcome: reconcile before replay; do not risk an accidental duplicate charge or side effect.
- No parallel multi-model fanout by default. Keep the attempt count bounded and avoid repeated attempts against a cooling model.
- Respect provider error codes and Retry-After when available; HTTP status alone may not identify the scope.

Claude Opus 5.5 returned HTTP 503 overloaded for both medium and major probes in the 2026-12-08 closeout batch. Treat this as a temporary, time-scoped failure observation, not permanent model rejection.

## 7. Implementation requirements

The current application implementation must be inspected and updated; this document alone does not implement the new policy.

- Executive classification must represent task complexity 1/2/3.
- Parser/schema validation must accept exactly 1, 2 or 3, reject invalid values and avoid truthiness/coercion bugs.
- Vision must be represented independently as a required capability or modality attribute.
- The orchestrator must pass both complexity and capability requirements to candidate selection.
- Candidate selection must be dynamic, exact-ID based, budget-aware and health-aware.
- Astra must not be globally excluded solely because context_window is zero. Apply configured conservative bounds until its actual context capacity is measured.
- Model-scoped failures must update cooldown/circuit-breaker state and permit bounded fallback.
- Account-wide errors and uncertain dispatches must stop/reconcile rather than cycle models.
- Telemetry must capture complexity tier, required capabilities, exact model ID, selection reason, context estimate/bound, cost reservation, latency, response status and safe usage metadata without secrets.
- Preserve one executive voice and one orchestration/task journal.

## 8. Acceptance tests

1. Routine/simple text work selects an eligible Tier 1 candidate.
2. Medium coding/reasoning work is classified Tier 2 and dynamically selects the best eligible candidate.
3. Hard/major reasoning work is classified Tier 3; Astra is considered and used when available, safe and benchmark-supported.
4. Astra can be used for medium and major tasks; it is not forced for every task.
5. If Astra is down/overloaded for Tier 2 or Tier 3, one bounded fallback chooses another currently eligible candidate and records why.
6. An HTTP 503 for one model does not mark every model or the entire account unavailable.
7. Account-wide quota/auth/spend failures stop routing instead of cycling models.
8. The exact ID gpt-6.2-astra is never conflated with gpt-6-astra.
9. Unknown/zero context does not globally exclude Astra from bounded tasks, but unbounded/oversized requests require measured context or a different route.
10. Image input at any complexity tier adds the vision requirement and selects only a verified vision-capable candidate.
11. A model without verified vision capability is rejected for image requests regardless of reasoning quality.
12. Timeout, partial stream or ambiguous provider outcome is reconciled before any replay.
13. The router does not parallel-fanout by default.
14. Telemetry records the tier, capabilities, exact model, reason, latency, safe usage and result without logging credentials.
15. One B.R.V.I.N. executive identity owns the user conversation and final response.
