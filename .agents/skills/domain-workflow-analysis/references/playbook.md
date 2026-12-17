# Domain Workflow Analysis — field playbook

## Decision table
- Missing cancellation window: mark unknown instead of choosing a time limit.
- Two roles share an action: verify conditions per role and object scope; not just button visibility.
- Concurrent state changes: require server-authoritative validation and conflict recovery.
- Side effects not evidenced: label proposed rather than existing.

## Worked example (synthetic, not an executed test)
Synthetic reservation states Draft → Confirmed → Cancelled. A spec confirms owner may cancel Confirmed, but says nothing about administrator. Model owner transition, leave admin unknown, trace cancellation side effects only if evidenced, and test stale state conflict. Do not invent a refund policy.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
