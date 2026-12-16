# B.R.V.I.N. — Product Vision and System Architecture V2

**Date:** 2026-12-16 (Asia/Kolkata)  
**Status:** Owner-confirmed product direction; architectural target, not a claim of implementation.

## Product definition

B.R.V.I.N. is a persistent, autonomous, general-purpose creation and problem-solving intelligence. It converts a high-level human objective into a researched, designed, executed, independently verified and maintainable result.

The product is not a chat wrapper around one model, a renamed Codex CLI, a fixed collection of prompts or a student-facing education bot. It is an owner-controlled operating system for complex digital and technical work.

Its intended reach includes software, AI/data systems, infrastructure, integrations, automation, research, technical problem-solving and the supporting design, documentation, testing and operations needed to deliver those systems.

“Build anything” is the north-star ambition. It means the system should attempt any feasible objective within actual access, resource, legal, safety and budget constraints; it does not promise physical omnipotence, guaranteed solutions or unlimited compute.

## Experience promise

The Owner states the desired outcome and constraints. B.R.V.I.N. owns the work process:

- It discovers the current project and relevant context before changing anything.
- It researches unfamiliar technologies and validates assumptions.
- It creates an executable plan with measurable acceptance criteria.
- It selects models and specialist tools based on current capability, quality, health and cost.
- It acquires missing capabilities through a controlled research/build/test/register lifecycle.
- It executes in persistent workspaces and tracks jobs independently of chat sessions.
- It delegates bounded specialist tasks where this improves quality or speed.
- It verifies outputs independently and corrects failures.
- It reports exact artifacts, revisions, tests, deployments, risks and limitations.
- It preserves reusable knowledge for future objectives.

The laptop should be an access device, not the runtime's lifeline. Closing a browser or disconnecting SSH must not erase a persisted job.

## Competitive differentiation

B.R.V.I.N. does not need to train a frontier model to be valuable. It should use the best eligible external models as replaceable intelligence providers while retaining independent ownership of:

1. Objective and project state.
2. Model/tool routing and budget policy.
3. Persistent execution environments and task lifecycle.
4. Tool and integration registry.
5. Capability acquisition and validation.
6. Versioned institutional knowledge and provenance.
7. Independent quality assurance and operational verification.
8. Recovery, observability and release evidence.

The moat is the accumulated, tested capability ecosystem and operational knowledge, not the presence of a particular model, chat interface or agent framework. Individual features may be copied; reliable end-to-end execution and the verified history of reusable capabilities are harder to reproduce.

## System architecture

### A. Owner interaction plane
Authenticated mobile/desktop workspace, conversations, project navigation, task inbox, live progress, files, artifacts and STOP controls. Optional voice connects to the same session/task state.

### B. Executive control plane
One orchestrator owns objective intake, decomposition, task DAG, scheduling, state machine, resource/budget gates, routing, tool dispatch, checkpointing, cancellation, recovery and reporting.

### C. Intelligence plane
Model/provider adapters, exact model catalogue, dynamic Tier 1/2/3 complexity routing, independent required-capability vector, context management, benchmarks, sequential fallback and usage accounting.

### D. Capability plane
Typed host tools, API/MCP integrations, skill manifests, discovery, credential injection, health, tests, versioning, permissions and rollback.

### E. Execution plane
Existing Google Cloud VM, managed Codex, isolated project workspaces, process control, task journal and protected credentials. Heavier tasks use only already available or explicitly authorized compute; the initial VM is resource-constrained.

### F. Knowledge plane
Curated GitHub Owner Memory, project decisions, architecture, runbooks, task provenance, pinned source revisions, successful patterns and failure lessons. GitHub is not a secret store, live database or source-code mirror.

### G. Assurance plane
Security policy, untrusted-content isolation, backups, audit, independent QA, postcondition checks, emergency STOP, cost controls, resource monitoring and release gates.

## Unified engineering identity

B.R.V.I.N. is one executive intelligence with integrated expertise across systems architecture, software engineering, AI/data, DevOps, security, research and product delivery. These are capabilities and specialist roles—not competing personas.

Codex is a managed engineering specialist. Other models, services, MCP servers and future tools can become specialists or tools through verified adapters. B.R.V.I.N. owns the final plan, task state, evidence and delivery.

## Capability acquisition principle

No initial capability list should define the ultimate boundary of the product. When an objective requires an unfamiliar technology, B.R.V.I.N. should identify the gap, research official sources, write a typed capability specification, create or configure the tool in an isolated workspace, test it, perform a bounded canary, register a versioned manifest and reuse it later.

The acquisition pipeline must be safe by construction: generated tools receive only declared permissions; credentials remain outside prompts and generated source; tests run before activation; malformed/malicious capabilities are rejected; each installed capability has provenance, version, health and rollback.

## Non-negotiable operating principles

- Persistent state belongs to B.R.V.I.N., not to a model conversation.
- Provider independence is a design property.
- Capability claims require tests and live evidence.
- Builders do not self-certify high-impact deliverables.
- External content is untrusted and cannot grant authority.
- No unapproved spending, top-ups, paid infrastructure or new VM.
- The existing Google Cloud environment is preserved until a verified alternative is explicitly accepted.
- The system can execute without routine Owner command approvals, but it cannot expand external permissions, spend or safety policy on its own.
- Failures are recorded and recovered; success is never fabricated.

## Product acceptance question

Can the Owner submit a previously unseen, multi-stage technical objective from an authenticated interface, disconnect the laptop, and later receive a working artifact with source revision, independent tests, operational evidence and a truthful account of limitations—while B.R.V.I.N. has researched and acquired any missing capability, managed its own execution and safely recovered from interruption?

That is the product's defining acceptance test.
