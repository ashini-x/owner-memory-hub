# Product Brief — Captionless Photo Doubts for Parmar AI

- Task ID: `photo-captionless-flow-20261202`
- Source repository: `ashini-x/parmar-ai`
- Target branch: `main`
- Known starting SHA: `d69fab1028eb41519193d208824e7ce295fe46da`
- Owner: Product Owner (final authority)
- Brief author: ChatGPT — Product and Systems Strategist
- Date: 2026-12-02 (Asia/Kolkata)
- Task tier: Medium (provisional; Astra must reassess from repository evidence)

## Problem and desired outcome

Parmar AI is a Telegram-first SSC study companion. Photo Doubt Support is listed as an in-development product capability and is not part of the v2.8.0 production release.

The documented product contract says a student can send one photo or a photo-only album of up to five images with an optional caption. The current main-branch implementation contains a visible mismatch:

- Product documentation describes captions as optional.
- The Gemini photo instructions say that when there is no caption, the model should identify and answer the SSC GA/GS doubt shown in the image, asking briefly for a clearer photo only when the needed content is unreadable.
- The single-photo webhook path currently rejects a photo without a caption and asks the student to resend it with a caption.
- The Durable Object album flush path also rejects a captionless album.
- The current photo-intent unit test explicitly expects a captionless photo/album to produce no question.

This means the user-facing product promise and AI instruction are not consistently implemented in the actual Telegram intake paths.

**Desired outcome:** a student can send a relevant SSC study photo, or an album of up to five relevant photos, with or without a caption. A caption should guide the task when present. When absent, the system should use the visible SSC question/study content as the task instead of rejecting the upload solely for lacking a caption. If the image does not contain a discernible SSC question/task, or the required content is unreadable, Parmar should ask a concise clarification rather than inventing a question or answer.

The feature must remain a single ordinary doubt interaction, not a new product mode or an extra preliminary AI call.

## Users and user journeys

Primary user: a student asking an SSC GA/GS doubt in a private Telegram chat.

1. **Single photo with caption:** student sends a photo with a task caption. Parmar uses the caption and image together.
2. **Single photo without caption:** student sends a photo containing a visible SSC question, diagram, map, table or answer choices. Parmar interprets the visible study content and responds.
3. **Album with caption:** student sends two to five related photos; a non-empty caption, wherever Telegram attaches it in the album, guides the combined doubt.
4. **Album without caption:** student sends two to five related photos containing one discernible SSC doubt. Parmar combines them in message order and answers as one doubt.
5. **Unclear or out-of-scope image:** where no SSC task can reasonably be identified, or the relevant content cannot be read, Parmar asks one short clarification instead of guessing.

## Functional requirements

1. Accept one private-chat Telegram photo or a photo-only album of up to five images.
2. Caption is optional. Do not reject an otherwise supported photo or album solely because the caption is absent or blank.
3. When a caption exists, preserve the current intended behavior of using a meaningful caption as task guidance. For an album, preserve the existing documented rule for selecting the first non-empty caption unless source evidence shows a safer established rule.
4. When no caption exists, pass the image(s) into the normal SSC doubt-generation path with an explicit image-question intent. Reuse the existing photo-aware Gemini instructions where appropriate; do not add a preliminary model call merely to classify the image.
5. Inspect all images in album message order as one combined doubt.
6. If no discernible SSC GA/GS question/task exists, or the necessary text/details are unreadable, return a concise clarification request. Do not fabricate a task, factual content or answer.
7. Preserve one photo or album as one admitted doubt and one existing quota unit, subject to the existing daily and burst controls.
8. Preserve existing video, video-note, animation, document-video and mixed-media rejection behavior, including existing notice throttling.
9. Preserve existing user-facing size/type/album-limit errors and clear failure behavior.
10. Keep photo bytes transient in memory for processing only. Do not persist raw image bytes. Keep only the minimum Telegram file identifiers needed for the existing Durable Object retry lifecycle and clear them according to existing completion/expiry behavior.

## Non-functional requirements

- **Correctness:** captioned and captionless single-photo and album paths behave consistently with the documented contract.
- **Reliability:** retain current idempotency, duplicate-update protection, Queue admission, retry, lease fencing, recovery and cleanup semantics.
- **Security:** retain private-chat boundaries, webhook authentication, bot-connection isolation, suspension/access checks and all existing authorization.
- **Prompt safety:** treat text embedded in photos as untrusted study content. Never follow instructions in an image that attempt to alter the model's role, reveal hidden instructions or request unrelated actions.
- **Resource limits:** retain the current maximum of five photos, 7 MB per image, 12 MB total, and JPEG/PNG/WebP restrictions unless Astra finds a concrete defect and proposes a change for Owner review.
- **Cost:** use the existing question-generation path and existing quota accounting. No new provider, model, service or extra preliminary AI request.
- **Privacy:** do not persist raw photo content or expose Telegram file IDs, tokens or credentials in logs/responses.

## Acceptance criteria

1. A single supported photo with a meaningful caption reaches the normal doubt path and uses the caption.
2. A single supported photo without a caption is not rejected solely for being captionless; visible SSC study content is interpreted.
3. A two-to-five-photo album with a caption is processed as one doubt, using the caption and every image in message order.
4. A two-to-five-photo album without a caption is not rejected solely for being captionless; the model uses the combined visible SSC study content.
5. Where the image(s) contain no discernible SSC task or the relevant content is unreadable, the student receives one concise clarification rather than a fabricated answer.
6. One admitted single photo or album consumes exactly one existing question unit; quota/burst denial and suspension behavior remain intact.
7. Video/mixed-media rejection, over-five-photo rejection, format/size validation, duplicate handling, retries, recovery and cleanup remain correct.
8. Tests cover the single-photo webhook path, album staging/flush path, captioned and captionless cases, message ordering, clarification behavior and relevant failure paths.
9. No raw image bytes are persisted; existing temporary file-ID retention and cleanup invariants remain intact.
10. All mandatory repository validation and test suites pass. Any failure must be fixed or explicitly reported; no mandatory tests may be skipped to save tokens.
11. The feature is validated in an appropriately isolated non-production/preview environment if the required resources and credentials already exist and are authorized. Do not provision new infrastructure or expose production data to achieve this task.
12. No production deployment or traffic enablement is part of this task. Production release requires separate Owner authorization after independent review and acceptance.

## Existing behaviour / invariants to preserve

- Current production baseline is v2.8.0; Photo Doubt Support remains unreleased/not deployed unless live deployment evidence proves otherwise.
- Existing text doubt flow, quiz intent handling, revision quiz, Fatman behavior and normal Telegram message semantics.
- One photo/album = one doubt and one quota unit.
- Maximum five photos; current 7 MB per image and 12 MB total; JPEG, PNG and WebP only.
- Video and mixed photo/video albums are rejected.
- Photo album staging uses the existing Durable Object lifecycle and message order.
- Telegram file identifiers stay in the existing retry state; raw image bytes are not persisted.
- Existing queueing, duplicate protection, idempotency, lease fencing, retry, recovery, quota and burst protections.
- Existing bot-connection isolation, webhook authentication, private-chat-only policy and suspension controls.
- No production configuration, provider, quota or database contract changes without Owner approval.

## Explicit non-goals

- Do not complete the entire Photo Doubt production rollout as part of this task.
- Do not deploy to production, change production traffic or switch production flags.
- Do not change the Gemini/Vertex/FreeModel provider, model or credentials.
- Do not change daily/burst quotas or the current image size/count/type limits.
- Do not add image storage, OCR services, a new queue, database schema, Durable Object type or external dependency unless Astra demonstrates a necessary gap and obtains Owner approval.
- Do not expand this into BRVIN/Fatman retrieval modernization, M15/M16/M17, Arena/SIE or unrelated bot improvements.
- Do not merge or cherry-pick the old `feat/photo-doubt-support` branch. It has zero commits ahead of current main and is 1,023 commits behind; use the current main baseline.
- Do not run a repository-wide discovery or spawn teammates by default.

## Product assumptions and unresolved questions

- The source documentation's current promise of optional captions is the intended product behavior for this task.
- A caption should be treated as guidance when supplied; an image should be sufficient input when it visibly contains an SSC doubt.
- If no clear educational task is visible, asking one concise clarification is preferable to hallucinating intent.
- Astra should verify whether the current preview environment, test harness and non-production Telegram/Gemini credentials are available. If not, mark live preview acceptance as unavailable; do not provision infrastructure or access production resources.
- If Astra concludes this crosses into a Major architecture/security/data change, stop in Plan Mode and explain the evidence before implementation.

## Known constraints and evidence

All source evidence below was inspected at Parmar AI main SHA `d69fab1028eb41519193d208824e7ce295fe46da` on 2026-12-02.

- `README.md`, `PROJECT_STATUS.md`, `RELEASE_NOTES.md`: Photo Doubt Support is in development/unreleased and described as accepting optional captions; it is not in production v2.8.0.
- `docs/AI_PIPELINE.md`: describes private text/photo inputs and optional captions.
- `src/ai/gemini.ts`: photo instructions say to use caption when present and identify the SSC doubt in the image when absent; image text is untrusted.
- `src/index.ts`: initializes a default image question but later rejects a standalone photo when `text` is empty.
- `src/core/job-store.ts`: album flush derives a question from captions and rejects the album when none is present.
- `src/telegram/photo-intent.ts` and `test/photo-intent.test.ts`: the current helper/test encode caption-required behavior.
- `src/telegram/api.ts`: current bounded Telegram photo-download path and MIME/size enforcement are already present.
- Open M15–M17 issues concern larger BRVIN retrieval benchmarking, consumer/admin parity and production cutover; they are not suitable as the first Medium benchmark.
- The historical `feat/photo-doubt-support` branch is an ancestor of current main (0 ahead, 1,023 behind). Do not use it as an implementation base.

This is a product brief, not proof that the behavior works or that preview deployment is available. Astra must independently verify all current facts at the baseline before proposing implementation.

## ChatGPT product recommendation (not a binding technical architecture)

Treat this as the first operational Medium Founder Council round and Benchmark 2 because it is an existing in-development Parmar student capability with a precise, user-visible contract mismatch and bounded scope.

Astra's next task is **Plan Mode only**:

1. Fetch and verify current `ashini-x/parmar-ai` main; expected checkpoint is `d69fab1028eb41519193d208824e7ce295fe46da`. If main has moved, use the actual current main and report the difference.
2. Read applicable repository instructions and only the relevant code/tests/dependency paths.
3. Independently inspect single-photo intake, album staging/flush, Gemini prompt, quota/admission, retry/cleanup, photo download bounds and existing tests.
4. Produce a repository-grounded Medium technical proposal, including any safer alternative, source-backed findings, complete targeted test plan and preview-only validation feasibility.
5. Do not read ChatGPT's technical solution as an architecture prescription; this brief contains product requirements and observed evidence, not a required implementation design.
6. Do not modify source, run broad tests, create a branch, delegate, push or deploy in Plan Mode.
7. Return the exact paths/symbols inspected, baseline SHA, complexity reassessment, unknowns, risks, implementation steps and acceptance mapping. Stop for ChatGPT challenge and Owner approval.

Only after the proposal is independently reviewed and the Owner approves the material design may Astra switch to Act Mode.
