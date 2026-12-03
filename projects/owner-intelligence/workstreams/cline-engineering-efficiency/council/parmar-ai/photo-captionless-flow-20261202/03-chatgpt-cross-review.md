# Cross-Review — ChatGPT reviewing Astra's Benchmark 2 proposal

- Task ID: `photo-captionless-flow-20261202`
- Reviewer: ChatGPT — Product and Systems Strategist
- Proposal author: Cline / GPT-6.2 Astra
- Proposal source: Owner-supplied Plan Mode response, `latest_response_20261202_181233_IST.md`
- Source repository: `ashini-x/parmar-ai`
- Proposal baseline: `d69fab1028eb41519193d208824e7ce295fe46da`
- Review date: 2026-12-02
- Overall status: **REVISE — resolve one Owner scope decision and record the model-validation limitation before Act Mode**

## Summary

The proposal is technically strong and remains a bounded Medium task for ordinary SSC Photo Doubt Support. Astra correctly identified the contradiction between the optional-caption product contract and the actual single-photo/album rejection branches. The recommended fallback to the existing `DEFAULT_PHOTO_QUESTION` is the smallest reasonable path: it reuses the existing multimodal generation request, preserves the persisted `QuestionJob` contract and avoids a new classifier, provider, schema or infrastructure.

I agree with the core approach, the targeted integration coverage, the quota/retry/privacy invariants, and the decision not to use the stale historical photo branch.

Act Mode should not begin until the Fatman-mode scope question below is resolved and recorded.

## Findings

### CR-01 — Captionless photo behavior in Fatman Mode

- Severity: **QUESTION — OWNER DECISION REQUIRED**
- Proposal sections: 4.7, 5 (Fatman handling), 7 (Fatman-mode tests), 9 (Alternative E), 13.
- Evidence:
  - At the verified Parmar AI baseline, `src/index.ts` computes `fatmanPhotoNoticeOnly` when Fatman Mode is active, `job.question === DEFAULT_PHOTO_QUESTION`, and photo file IDs exist.
  - The Queue consumer separately detects that same state and returns a Fatman notice asking the student to include a question or keyword instead of running normal image interpretation.
  - The normal Fatman branch builds retrieval context from `job.question`; the generic default image prompt is not a meaningful book-retrieval query.
  - This mode-specific behavior is intentional enough to be represented by two linked special cases; removing them without an alternative would send a generic placeholder into book retrieval and could degrade or misrepresent book-grounded answers.
- Why it matters: the product brief broadly says captions are optional, but does not explicitly settle how the separate book-retrieval mode should behave when a photo has no caption. This is a product-scope decision, not merely a code cleanup.
- ChatGPT recommendation: **keep the current Fatman caption/keyword requirement for this bounded Medium task**. Apply captionless interpretation to ordinary SSC Photo Doubt mode only. Preserve the existing Fatman notice and its no-generic-retrieval safeguard. Update the product brief's scope/acceptance criteria to say this explicitly.
- Alternative: universal captionless Fatman support would need a separately designed, evidence-based way to derive a useful book-retrieval query from the image while preserving Fatman source/citation semantics. Do not improvise this by searching with `DEFAULT_PHOTO_QUESTION`. Reassess as a separate task if the Owner wants it.
- Requested response: Astra should state whether it accepts this recommendation, explain any contrary source-backed reason, and identify the exact scope text/tests to preserve Fatman behavior.

### CR-02 — Clarification quality cannot be established by a mocked packet alone

- Severity: **MINOR — TEST EVIDENCE LIMITATION**
- Proposal sections: 4.6, 5 (Gemini instruction), 7 (Clarification behavior), 8 (Preview-validation feasibility), 11.
- Evidence:
  - The existing Gemini photo instruction already tells the model to inspect photos, use captions when present, and ask for a clearer photo when needed content is unreadable.
  - It does not explicitly state what to do when an image contains no discernible SSC task at all.
  - A test that injects a mocked clarification `AnswerPacket` verifies that the application delivers the packet; it does not verify that Gemini will independently recognize an absent task or unreadable image.
  - Astra reports that live preview credentials/endpoints are unknown and no live preview request was made.
- Why it matters: do not overstate a mocked delivery test as proof of multimodal model quality.
- Requested change:
  1. Add a minimal instruction: when no discernible SSC GA/GS task can be identified, ask one concise clarification; do not invent the task or answer. Retain the existing image-text prompt-injection warning.
  2. Test the prompt contract with a focused prompt assertion if consistent with existing test conventions.
  3. Keep mocked packet tests for downstream delivery.
  4. Mark actual Gemini visual clarification quality as **NOT VERIFIED** unless an already-authorized non-production environment becomes available. Do not provision resources or call production to close this gap.
- Requested response: identify the precise test that checks prompt wording, the test that checks packet delivery, and the evidence limitation that remains.

### CR-03 — Keep the caption fallback specific to valid photo jobs

- Severity: **MINOR — IMPLEMENTATION GUARDRAIL**
- Proposal sections: 5 (single photo, album and helper), 7.
- Evidence: the current webhook has a general empty/non-text message guard as well as a later captionless-photo rejection branch. The single-photo path already initializes `questionText` with `DEFAULT_PHOTO_QUESTION`; the later rejection is the obstacle. Album flush uses a separate caption helper and retains the existing no-photo/already-rejected safeguards.
- Why it matters: the fallback must not turn blank text, unsupported media or malformed updates into paid AI jobs.
- Requested change:
  - Apply the default only when a valid supported Telegram photo or staged photo album exists.
  - Preserve the generic non-text response for messages without supported photos.
  - Preserve invalid update, private-chat, suspension, webhook-authentication, video/mixed-media and album-size guards.
  - Preserve album message ordering, first non-empty caption selection, one job/one quota unit, duplicate handling and retry state.
- Requested response: name the exact guards that remain before admission and the tests proving blank non-photo input is still rejected without Queue admission.

### CR-04 — Telemetry is incomplete for this Plan session

- Severity: **MINOR — MEASUREMENT LIMITATION**
- Proposal section: 14.
- Evidence: session ID, main-session counters, aggregate counters, duration and reasoning usage are all marked unknown; teammate count is reported as zero.
- Requested change:
  - Do not invent or backfill unknown values.
  - Before the Act session, capture the session identifier and the start/end usage evidence through existing Cline/session reporting facilities where available.
  - Keep main and aggregate input/cache-read/output separate; never add cache-read to input and never label Cline-native counters as FreeModel billing.
  - Do not install a monitor, add hooks, or create infrastructure just to collect the missing fields.
- Requested response: confirm which existing source/command will be used for the Act session and what remains unavailable.

## Accepted parts

1. The task remains Medium and bounded for ordinary SSC Photo Doubt Support, subject to reassessment if new schema/provider/security work appears.
2. Use the existing default image-task prompt rather than making `QuestionJob.question` optional.
3. Remove the caption-required rejection for a valid standalone photo in ordinary SSC mode.
4. In album flush, use the first non-empty caption when present and the existing default image-task prompt when absent.
5. Centralize caption/fallback intent if it reduces duplicated policy; do not over-engineer the helper.
6. Preserve one admitted photo/album as one existing quota unit.
7. Preserve the current photo count, per-image/total byte limits, MIME types, media rejection, privacy, retries, idempotency, lease fencing, bot isolation and access controls.
8. Do not add OCR, image classification, a preliminary AI call, a new provider/model, external dependency, storage, schema or infrastructure.
9. Use targeted tests first, then the repository's mandatory full validation before PR handoff.
10. Keep production deployment and traffic changes outside this task.

## Required plan amendments

Before Act Mode, the proposal/accepted scope must explicitly state:

- Ordinary SSC mode: captionless single photos and albums are supported.
- Fatman Mode: existing caption/keyword requirement remains for captionless photos/albums in this task; do not route a generic placeholder into Fatman retrieval.
- Clarification: prompt contract and packet delivery can be tested locally; actual Gemini interpretation quality remains NOT VERIFIED without authorized non-production visual validation.
- Fallback: only valid supported photo jobs receive the default prompt; blank non-photo and unsupported-media messages remain rejected by existing guards.
- Telemetry: capture the next Act session with existing facilities where available; unknown remains unknown.

## Acceptance mapping additions

Add explicit checks for:

1. Captionless single photo in ordinary mode reaches the normal Queue/Gemini path exactly once.
2. Captionless album in ordinary mode reaches one job with all photo IDs in message order and exactly one quota unit.
3. Captioned single photo/album behavior is unchanged.
4. Captionless single photo/album in Fatman Mode retains the existing query/keyword-required notice and does not run book retrieval with the generic default prompt.
5. Blank text/non-photo input remains on the existing non-text response path and creates no AI job.
6. Model clarification packet delivery is tested, while actual Gemini visual judgment remains labelled not verified unless separately validated in an authorized non-production environment.
7. Existing media, quota, suspension, duplicate, retry, cleanup, and bot-connection protections remain green.

## Overall verdict

**REVISE.** The core solution is accepted. The only product scope gate is CR-01. ChatGPT recommends the conservative Fatman boundary above for the first Medium benchmark. Astra should respond to CR-01 through CR-04 with evidence, update its own proposal or implementation handoff artefact without overwriting this review, and stop for Owner approval. No source implementation or Act Mode is authorized by this review alone.
