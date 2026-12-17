# Mobile UX and Responsive Engineering — field playbook

## Decision table
- Data table comparison: allow labeled, bounded horizontal scroll if required; never force cards for every table.
- Single record work: use priority fields plus accessible detail, no deletion of hidden information.
- Sticky action: ensure it doesn't cover content, focus, or mobile keyboard. Use safe-area inset only when relevant.
- Bottom nav only for few stable top-level destinations; otherwise contextual drawer/menu may fit better.

## Worked example (synthetic, not an executed test)
Synthetic edit form: footer submit is covered by keyboard at 375 px. Inspect fixed height and scroll container, let form body scroll, keep submit reachable with dynamic viewport and safe-area handling; test keyboard open, invalid field focus, landscape and RTL. Do not claim mobile keyboard testing from desktop emulation alone.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
