# Project Onboarding and Architecture Discovery — field playbook

## Decision table
- Monorepo: identify app and package boundary before running commands.
- README disagrees with package config: record discrepancy; verify installed toolchain if available.
- Unknown API: distinguish observed client calls from authoritative backend contracts.
- No filesystem access: ask for minimum relevant manifests/excerpts, do not pretend inspection.

## Worked example (synthetic, not an executed test)
Hypothetical repo has Angular and React workspaces. Root README says Angular but requested page is under React app. Identify app route and package manifests, use React conventions for that task, preserve the other workspace. No repository was inspected for this example.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
