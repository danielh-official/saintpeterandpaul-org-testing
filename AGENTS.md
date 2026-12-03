# Agent instructions

## Remediation log

After every test run, update `REMEDIATION.md` so it matches that run's failures. Organise it by page:

- **Layout** comes first: any failing element that shows up on more than one page belongs to the shared layout. List it once there, with the pages it appears on.
- Then one section per page (`/`, `/bulletin.html`, ...) holding only the failures unique to that page. Give a page with none a single "Only layout issues" line.
- Each item is a checkbox with the rule or audit id, the test that caught it (`a11y`, `lighthouse`, `redirects`) and the failing elements or files the output names.
- Tick (`- [x]`) items that now pass, and add new failures as unticked items.
- Note the date and site of the run at the top.

## Reported log

`REPORTED.md` holds issues the user has reported to OWS (native components they can't fix themselves). It uses the same Layout-then-pages structure as `REMEDIATION.md`, with the report date on each item.

- When the user says an issue is reported, move its item from `REMEDIATION.md` to the same section of `REPORTED.md`.
- On each run, a failure already in `REPORTED.md` stays there and is left out of `REMEDIATION.md`. Tick it in `REPORTED.md` once it passes.

The run is done when every failure in the output has a line in `REMEDIATION.md` or `REPORTED.md`.
