# Jira Feature Delivery — field playbook

## Decision table
- Frontend-only request: do not edit backend or close criteria needing unverified server behavior.
- Conflicting acceptance/comment: show the conflict and ask only if material; do not silently choose.
- Missing Jira access: produce a local report, never fabricate a ticket ID or status.
- Done requires user-authorized action and evidence for all applicable gates; if review pending, leave status unchanged.

## Worked example (synthetic, not an executed test)
Synthetic FE-42: search by name, show empty result, preserve role restrictions. Matrix: search path + targeted test; empty state + UI test; role restriction + existing server evidence. If role enforcement cannot be tested, mark that criterion BLOCKED or NOT RUN; do not move FE-42 to Done. This ticket is fictional.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
