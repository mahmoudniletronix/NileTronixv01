# Code Review and Safe Refactoring — field playbook

## Decision table
- Read-only review: do not patch even an obvious defect.
- Duplication: extract only when responsibilities genuinely match; don't couple independent business rules.
- Breaking DTO changes and authorization failures outrank style preferences.
- Missing line number: cite symbol and file, not an invented line.

## Worked example (synthetic, not an executed test)
Synthetic PR changes list tracking from stable id to index. When rows reorder, input state may attach to the wrong record. Cite the actual changed expression in a real review and recommend stable identity; verify reordering with active edits. If no source is provided, label this hypothetical and do not invent a file path.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
