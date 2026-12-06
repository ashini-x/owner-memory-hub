# B.R.V.I.N. Three-Tier Adaptive Model Routing

**Status:** Owner preferences recorded; candidate lists are proposed until current live catalogue, pricing and benchmarks are revalidated.  
**Owner decision date:** 2026-12-06 (Asia/Kolkata)

## 1. Purpose

B.R.V.I.N. must not use GPT-6.2 Astra as the one model for every task. It must use a live-catalogue, capability-driven three-tier router. The primary IDs below are explicit Owner preferences. Secondary candidates are ordered preferences based on the previously discussed candidate pool, not a claim that every model is currently available, healthy, sufficiently contextualized or benchmark-certified.

The tiers are routing capabilities, not three separately speaking personas:
- **Tier 1** is the routine front desk and first-pass task classifier.
- **Tier 2** is the deep reasoning and advanced engineering path.
- **Tier 3** is the visual-input path and is selected by capability, not by a simple “more expensive than Tier 2” ranking.

The three engineering competencies (Principal DevOps Engineer, Senior AI Scientist, Executive Systems Architect) operate as one integrated executive intelligence across all tiers.

## 2. Owner-preferred candidate order

### Tier 1 — Front Desk / Economy

**Owner-preferred primary:** `gpt-6-luna`

Secondary candidates, in preferred evaluation order:
1. `deepseek-v4.1-flash-1017`
2. `glm-5.3-flash`
3. `gpt-5.6-terra`
4. `glm-5.3`
5. `claude-haiku-5.5`
6. `gpt-5.5`
7. `grok-4.5`

Purpose:
- Everyday text conversation.
- Initial intent/task classification.
- Summaries, extraction and simple analysis.
- Routine tool selection and straightforward operation planning.
- Preliminary triage before Tier 2 escalation.

Tier 1 should rank cost/latency efficiently but must preserve minimum quality and the tools capability when a tool decision is required. Keep the request output budget bounded (the prior routing design used 4,096 output tokens or a lower Owner-configured cap).

### Tier 2 — Deep Reasoning / Advanced Engineering

**Owner-preferred primary:** `gpt-6.2-astra`

Secondary candidates, in preferred evaluation order:
1. `claude-opus-5-5`
2. `gpt-6-astra`
3. `claude-opus-5`
4. `deepseek-v4.1-flash-1017`
5. `kimi-k3`
6. `glm-5.3`
7. `gpt-5.6-terra`

Purpose:
- Complex debugging and incident analysis.
- System architecture and technical trade-offs.
- Multi-step plans and difficult decisions.
- Coding and engineering reasoning.
- High-consequence analysis where a stronger reasoning model is justified.

The exact ID `gpt-6.2-astra` is not interchangeable with `gpt-6-astra`. If the exact preferred primary is unavailable or ineligible, the router may evaluate the documented secondary candidates and must state the reason for the selected alternative in internal telemetry and user-facing status when material. It must never silently pretend a substitute is the preferred model.

### Tier 3 — Visual Intelligence

**Owner-preferred primary:** `gpt-6-luna`

Secondary candidates, in preferred evaluation order:
1. `gpt-6-astra`
2. `claude-opus-5-5`
3. `deepseek-v4.1-flash-1017`
4. `gpt-5.5`
5. `kimi-k3`
6. `claude-opus-5`

Purpose:
- User-supplied image and screenshot understanding.
- Diagram and visual evidence analysis.
- Visual extraction and image-grounded reasoning.

Tier 3 is a **vision-capability tier**, not a general escalation level. The exact live catalogue record must advertise `vision: true` (or the provider's equivalent validated capability) before an image is sent. Tier 3 may feed concise visual findings into a subsequent Tier 2 reasoning pass when the task genuinely requires deep engineering reasoning; this must be bounded, budgeted and non-recursive.

## 3. Eligibility gate — hard filters before ranking

For every route, refresh or use a sufficiently fresh authenticated `/v1/models` catalogue. A candidate is eligible only when all relevant conditions pass:

1. Exact model ID appears once in the current key-visible catalogue and is a chat model.
2. Exact ID is available to the current key/account/plan.
3. The model advertises the capabilities required by the task: `tools`, `reasoning`, `vision`, `streaming` or structured output as applicable.
4. `context_window` is known and sufficient for the estimated prompt, tool definitions/results, image cost and requested output.
5. Exact plan multiplier/pricing evidence is recorded as verified for the active plan.
6. Candidate is not in circuit-breaker cooldown and has not crossed quality/reliability exclusion thresholds.
7. Request and task budget gates allow the dispatch.

A context window of `0`, null, missing or unparseable is **unknown**, not unlimited. Exclude it from conservative production routing until independently verified. The earlier Codex setup reported `context_window: 0` for GPT-6.2 Astra; Codex smoke success does not resolve B.R.V.I.N.'s context gate.

## 4. Classification and dispatch flow

1. A normal text turn enters Tier 1.
2. Tier 1 handles simple requests and returns a structured task class/route decision with its answer when the work is routine.
3. A confident Tier 1 decision may request one Tier 2 pass for deep technical reasoning. Do not create recursive escalations.
4. Image/screenshot input routes to Tier 3 only after vision capability and image-policy checks.
5. If visual extraction requires deeper engineering reasoning, Tier 3 output can be summarized and passed to one Tier 2 reasoning pass.
6. One central B.R.V.I.N. orchestrator owns the conversation, task state and final response. Models do not run independent parallel conversations by default.
7. A missing/invalid/low-confidence tier classification stays in Tier 1 or uses a safe deterministic clarification/error path; do not use a brittle hardcoded keyword list as the only classifier.

## 5. Ranking and benchmark policy

Owner-preferred candidate order is the first ranking signal **after** hard eligibility. It does not override eligibility, verified price, context or a provider outage.

Then consider:
- B.R.V.I.N.-specific benchmark correctness and rubric scores.
- Tool-call schema correctness and successful tool choice.
- Failure rate and circuit-breaker state.
- Measured median and tail latency.
- Verified weighted token cost / multiplier.
- Exact model ID as deterministic final tie-breaker.

Do not preload benchmark scores or describe model quality as proven without task-specific data. Maintain separate benchmark categories:
- Routine/front-desk interaction.
- Classification and tool-selection.
- Complex reasoning/architecture/debugging/coding.
- Vision/image understanding.

Do not select “cheapest” if the quality failure rate makes total task cost or risk worse.

## 6. Safe failover

Bound sequential attempts; the previous adaptive routing design used a default maximum of eight attempts (configurable within its documented cap). Do not fan out to multiple models in parallel by default.

- Model-scoped temporary 503/capacity failures: cooldown that model and consider the next eligible candidate.
- Model-not-found/unavailable: refresh catalogue once and reassess exact ID.
- Context-too-long: try only another candidate with a larger verified context window.
- Account/key quota, spend/token exhaustion or account-wide rate limit: stop; cycling models does not solve shared limits.
- Authentication/scope/authorization errors: stop.
- Timeout after dispatch, partial response, interrupted stream or any ambiguous outcome: do not automatically replay a potentially charged request or side-effecting tool action. Keep the reservation unresolved and reconcile.

Follow the exact provider error code and `Retry-After` headers, not only HTTP status.

## 7. Mandatory live verification before activation

- Query `/v1/models` via the verified Cloudflare Worker.
- Record catalogue timestamp and raw, redacted metadata for each preferred candidate.
- Confirm current plan/profile and exact multipliers.
- Confirm `gpt-6-luna` Tier 1 general chat eligibility.
- Confirm `gpt-6-luna` Tier 3 vision eligibility separately.
- Confirm exact `gpt-6.2-astra` reasoning/tools eligibility.
- Confirm candidate context windows; reject unknown values.
- Run the benchmark protocol and attach result summaries.
- Freeze an explicit version of the ordered tier policy.
- Run offline route/eligibility/failover tests, then limited live inference acceptance.

## 8. Acceptance tests

1. Simple conversation uses eligible Tier 1 primary `gpt-6-luna`.
2. If Tier 1 primary is unavailable, next eligible Tier 1 candidate is chosen with reason recorded.
3. Complex engineering task selects Tier 2 and prefers exact `gpt-6.2-astra` when eligible.
4. Similar ID `gpt-6-astra` is never reported as `gpt-6.2-astra`.
5. Tier 2 primary unavailable: selects next eligible candidate and records fallback.
6. An image request routes only to a Tier 3 candidate with confirmed vision capability.
7. `gpt-6-luna` missing vision is rejected for Tier 3 even though it remains preferred.
8. Unknown/zero context is rejected by the conservative eligibility gate.
9. Unknown multiplier is rejected unless a separately approved, explicit test override is used.
10. An account quota/rate limit stops routing instead of evading the shared limit.
11. A partial stream/timeout is not blindly replayed.
12. The router does not start parallel multi-model requests by default.
13. Telemetry records tier, exact model ID, selection reason, latency, usage and outcome without logging credentials.
14. The final answer is produced by one B.R.V.I.N. executive identity, not three competing model personas.
