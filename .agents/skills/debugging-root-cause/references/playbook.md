# Debugging and Root Cause — field playbook

## Decision table
- Build failure: use exact first relevant error and installed versions; do not reinstall everything as first step.
- CSS overflow: inspect actual offending element and min-content constraints; don't hide body overflow as a default.
- Intermittent network failure: distinguish server, auth, transport and client race; don't retry non-idempotent writes blindly.
- If evidence conflicts, keep hypotheses open rather than announce a root cause.

## Worked example (synthetic, not an executed test)
Hypothetical flex row overflows only when a label is long. Inspect child computed min-width and intrinsic width; reproduce with long string. If confirmed, permit the content child to shrink and wrap, then test short/long text and RTL. No real browser evidence was collected for this example.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
