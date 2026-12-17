# Multi-framework Frontend Engineering — field playbook

## Decision table
- Derived values belong in computed/render derivation rather than duplicated mutable state unless a genuine snapshot is needed.
- Server-only credentials must remain on the server. Avoid moving a server component to client solely for styling.
- Preserve framework-specific key identity and cleanup; do not mutate state in ways that bypass rendering.
- If the monorepo has several apps, never apply root-wide changes unless necessary.

## Worked example (synthetic, not an executed test)
A hypothetical Next.js results page loses filters on refresh. Inspect the router and existing query parsing, then encode shareable filter state in URL parameters and preserve defaults. Keep confidential data server-side; verify back/forward and invalid query handling. Do not add a global store just for filters. This is an illustrative design, not an executed implementation.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
