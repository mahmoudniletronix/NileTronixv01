# Agent Operations and Context Efficiency — field playbook

## Decision table
- Angular ticket: combine ticket criteria with Angular implementation; load API or mobile guidance only if needed.
- Visual-only task: prioritize UX/mobile; do not trigger unrelated architecture migration.
- Tool unavailable: use safe manual alternative or report blocked. No claimed connector usage without evidence.
- Delegation: give bounded read-only question and reconcile findings against actual source.

## Worked example (synthetic, not an executed test)
Synthetic task: implement a Jira issue to fix a responsive Angular list. Primary ticket skill maps acceptance; Angular/mobile expertise covers affected behavior. Read route, component, service and actual styles rather than all 16 skills. Run existing targeted checks; do not transition ticket without authorization and verification.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
