# Quality Engineering and Testing — field playbook

## Decision table
- Low risk: targeted review and relevant visual/keyboard checks, not mandatory full suite.
- High risk: build plus focused negative paths and broader regressions; report unavailable environment.
- Test command not present: mark NOT RUN, propose appropriate existing alternative.
- Never run destructive or production mutation as testing without specific authorization.

## Worked example (synthetic, not an executed test)
Synthetic filter feature: unit check parsing, integration check request/state, UI check no results and retry, keyboard check clear filter. Without access to actual repo, all execution remains NOT RUN. A matrix of planned checks is not a pass report.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
