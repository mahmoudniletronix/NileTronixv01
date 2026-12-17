# Frontend Performance and Scalability — field playbook

## Decision table
- Slow initial route vs slow interaction need different measurements.
- Cache data only with defined invalidation and tenant/user separation.
- Avoid memoization when no expensive repeated work is proven.
- Lighthouse synthetic scores are not field metrics; distinguish them from real user data.

## Worked example (synthetic, not an executed test)
Synthetic 5,000-row list feels slow. First measure rendering and request duration using same data. If DOM creation dominates, evaluate existing pagination or accessible virtualization; if network dominates, address verified API/query constraints. Compare baseline and post-change under identical conditions. No performance numbers are asserted.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
