# Agent instructions

## Remediation log

After every test run, update `REMEDIATION.md` so it matches that run's failures. Organise it by page:

- **Layout** comes first: any failing element that shows up on more than one page belongs to the shared layout. List it once there, with the pages it appears on.
- Then one section per page (`/`, `/bulletin.html`, ...) holding only the failures unique to that page. Give a page with none a single "Only layout issues" line.
- Each item is a checkbox with the rule or audit id, the test that caught it (`a11y`, `lighthouse`, `redirects`) and the failing elements or files the output names.
- Tick (`- [x]`) items that now pass, and add new failures as unticked items.
- Keep status notes such as **Reported to OWS ..., awaiting fix** on items that still fail; they mean the fix is with the vendor.
- Note the date and site of the run at the top.

The run is done when every failure in the output has a line in `REMEDIATION.md`.
