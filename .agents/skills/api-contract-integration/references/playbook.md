# Contract-first API Integration — field playbook

## Decision table
- 403: distinguish authenticated but forbidden from unauthenticated; do not bypass permissions or add a fake success fallback.
- 409: use confirmed domain semantics; refresh conflict state and let user retry or resolve when supported.
- Timeout on write is ambiguous: query authoritative status before retrying a non-idempotent mutation.
- Optimistic UI requires rollback/reconciliation and appropriate server contract; avoid for high-risk irreversible actions.

## Worked example (synthetic, not an executed test)
Hypothetical API: GET /records?q=... is documented; POST /records is documented with only name and categoryId. Use typed fields only, ignore an unverified client-only label, disable repeated submission while pending, refresh from successful server response. A timeout after POST remains unknown, not failed with automatic retry. Paths here are synthetic, not endpoints to use in a real repo.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
