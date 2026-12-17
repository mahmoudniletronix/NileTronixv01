# Product UI/UX Design — field playbook

## Decision table
- Dense dashboard: prefer meaningful groups, compact rows and contextual disclosure over one card per value.
- Destructive actions need clear consequences and appropriate confirmation; common reversible actions may use undo when supported.
- Never remove essential actions because a mockup looks cleaner. Preserve a discoverable path.
- Use motion to communicate state and hierarchy, not decoration; support reduced motion.

## Worked example (synthetic, not an executed test)
Hypothetical appointment list: 12 repeated cards each with six fields and three buttons. Desktop: use a table with priority columns and a contextual detail panel; mobile: use concise rows with visible primary action and detail disclosure, retaining all fields. Preserve filters, selection, pagination and permission checks. Verify find-record → open → act → return. This is a design example, not a tested screenshot.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
