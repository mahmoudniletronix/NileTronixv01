# Frontend Security and Permissions — field playbook

## Decision table
- Route guard / disabled button: defense in depth only, not server enforcement.
- Untrusted HTML: use text rendering by default; do not bypass framework sanitization without verified need and safe sanitization boundary.
- 403: do not retry with elevated role or invent token. Show authorized error state.
- File extension/MIME checks on client are UX hints, not security guarantees.

## Worked example (synthetic, not an executed test)
Synthetic multi-tenant records page hides other tenants in a UI filter. That is not isolation: confirm server queries enforce authenticated tenant scope; test with approved synthetic users if authorized. Do not request real records or bypass access. If server evidence missing, report risk and BLOCKED verification.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
