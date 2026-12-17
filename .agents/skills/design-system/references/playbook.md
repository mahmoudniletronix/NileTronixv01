# Design System Engineering — field playbook

## Decision table
- Same color used for error and decoration: split semantic roles rather than couple them.
- Component library already has theme API: prefer that to brittle internal CSS selectors.
- A one-off style need not become a token unless it represents an established design decision.
- Avoid hardcoded font or palette defaults; select Arabic coverage and fallbacks only within approved brand.

## Worked example (synthetic, not an executed test)
Synthetic app has three unrelated button styles. Inventory intended actions and existing token values, map primary/secondary/destructive roles, migrate one shared component while retaining disabled/loading/focus and label wrapping. Run visual regression on two affected screens. Do not globally replace every same-colored element.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
