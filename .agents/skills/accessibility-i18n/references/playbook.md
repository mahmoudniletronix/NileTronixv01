# Accessibility and Internationalization — field playbook

## Decision table
- Icon-only button needs an accessible name tied to its action; tooltip alone is insufficient.
- Dynamic errors should be associated with inputs and announced appropriately; avoid excessive live messages.
- Use logical start/end spacing; don't blindly mirror brand logos, media controls or all symbols.
- Do not hardcode dates, number formats or translated strings in a multilingual project.

## Worked example (synthetic, not an executed test)
Synthetic Arabic/English form: visually labeled fields use placeholder only, error appears after submit and dialog loses focus. Add native label association and error description, ensure focus returns to trigger, check RTL logical spacing and long translations. Report screen-reader testing NOT RUN if unavailable.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
