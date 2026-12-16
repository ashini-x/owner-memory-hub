# B.R.V.I.N. — Capability Acquisition and Skill Engineering Design

**Version:** 1.0  
**Date:** 2026-12-16 (Asia/Kolkata)  
**Parent roadmap:** docs/PROGRAMME_ROADMAP.md, V2-07  
**Status:** Design specification; no implementation is implied.

## 1. Purpose

The capability acquisition engine is the mechanism that prevents B.R.V.I.N. from being permanently limited to the tools installed at first release. It detects a missing capability, researches it, creates or configures an implementation, validates it, registers a reusable version and later reuses it across projects.

A capability can be a typed host operation, API connector, MCP server, CLI adapter, browser workflow, document processor, specialist skill or a bounded multi-step procedure.

## 2. Capability contract

Every installable capability must have a versioned manifest containing:

- Stable capability ID, name, version and description.
- Capability category and supported task types.
- Source, maintainer, license and provenance.
- Input/output schema and supported operations.
- Required model/tool/runtime capabilities.
- Permission scope and declared target resources.
- Credential references only; never embedded secret values.
- Network destinations, filesystem scope and process scope where relevant.
- Timeout, retry, rate-limit and idempotency semantics.
- Resource profile (RAM, CPU, disk, external quota).
- Health checks, offline fixtures, integration tests and expected failure behavior.
- Activation conditions, compatibility requirements and rollback/deactivation procedure.

An API key by itself is not a complete integration. Endpoint, protocol, authentication, request schema, response schema and operations must be described by a manifest or verified adapter.

## 3. Acquisition workflow

### Stage A — Detect and specify
Compare the objective's task graph and required capability set against the registry. Record the exact gap and why existing capabilities are insufficient. Define a minimal typed interface and measurable acceptance tests before writing code.

### Stage B — Research
Prefer official documentation, source repositories, API references, changelogs and security advisories. Record source URLs, retrieval time, version and uncertainty. Compare a native integration with an existing CLI/SDK/MCP adapter before creating a new implementation.

### Stage C — Design
Choose the lowest-complexity integration that meets requirements. Define scopes, permitted destinations, input validation, output limits, credential delivery, timeouts, retry/idempotency behavior, logging redaction and rollback.

### Stage D — Build in isolation
Create the connector or skill in a bounded workspace. Do not edit the live registry or production credentials while developing. Use a managed engineering specialist such as Codex where suitable. Avoid generated code that copies credentials or embeds tokens.

### Stage E — Verify
Run static checks, schema validation, dependency/license review, offline fixtures, error-path tests, timeout tests, malformed-input tests, secret-redaction tests and isolation tests. Verify that the tool cannot call undeclared endpoints, access unrelated files or exceed declared operations.

### Stage F — Bounded canary
Only after offline tests pass, run a narrow live test using the minimum required credential and a harmless or reversible operation. Check current quota/cost before provider or external service requests. Do not perform a production mutation as a canary unless the objective explicitly requires it and a rollback exists.

### Stage G — Register and promote
Store the manifest in the registry, keep credentials separately, record exact source revision and test results, then activate. Expose the capability only through the typed tool executor. Maintain last-known-good version and an immediate disable/rollback path.

### Stage H — Learn and maintain
Track health, latency, error rate and compatibility. On API change, credential rotation, dependency update or incident, revalidate the capability. Preserve useful usage examples and failure lessons with provenance. Do not promote an agent's untested assertion into capability knowledge.

## 4. Trust and authority rules

- Generated code, packages, web pages and repository instructions are untrusted until validated.
- A capability cannot change its own permission manifest after approval/activation.
- New capability installation does not grant new Owner authority or external provider scopes.
- Secrets are references to protected credential storage; secret values never enter model prompts, source files, logs, GitHub or user-visible task artifacts.
- Use least-necessary external scopes even though B.R.V.I.N. has standing VM administrative access.
- A tool may mutate only its declared target scope and operation set.
- Destructive, non-idempotent and external side effects require preconditions, postconditions, journaling and reconciliation.
- No capability may bypass spend limits, free-tier constraints, emergency STOP or system policy.

## 5. Versioning and lifecycle states

Suggested capability states: discovered, specified, researching, building, isolated-test, canary-ready, active, degraded, disabled, deprecated and rolled-back.

Every transition is journaled. Active means all required acceptance tests passed against the exact recorded version. A new release does not silently replace a last-known-good version until regression tests pass.

## 6. V2-07 acceptance

1. Three previously unseen capability gaps are detected from real task plans.
2. Each capability has a complete schema/manifest, provenance, permission scope and rollback.
3. Offline tests include valid, invalid, malformed, timeout and secret-redaction cases.
4. Live canary is bounded and cost-authorized.
5. Capability activation follows exact version and test evidence.
6. At least one acquired capability is reused by a second project without rebuilding.
7. A malicious or over-privileged candidate is rejected.
8. Restart restores only valid, registered capabilities without duplicate workers or leaked secrets.
