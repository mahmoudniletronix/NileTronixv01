# Angular Engineering — field playbook

## Decision table
- Existing feature uses NgModules: follow that style unless migration is requested. Do not convert a whole app to standalone to fix one screen.
- Search GET: cancel or ignore stale responses; mutation POST: do not use cancellation as proof the server stopped. Prevent duplicate submissions and reconcile server state.
- OnPush or signals: update state predictably; check child input identity and actual rendering before changing change detection.
- Guard hides route: verify server enforcement separately. Unknown API or Angular version: block the affected implementation decision.

## Worked example (synthetic, not an executed test)
A hypothetical Angular list uses an existing typed search service. Typing A then AB can render A's late response. Inspect the GET stream and cancellation behavior; if the repo uses RxJS, compose debounce/distinct and switchMap for the read, keep errors inside the inner stream, and use the established teardown pattern. Test a late A result and a failed AB followed by a successful search. Do not change the service endpoint or migrate unrelated components. No build was run for this example.

## Practical failure recovery
If the expected evidence is unavailable, isolate the missing decision, continue safe independent work, and report the affected item as BLOCKED or NOT RUN. Do not treat a successful build as proof of all user journeys.
