# Agent instructions

## Remediation log

After every test run, update `REMEDIATION.md` so it matches that run's failures:

- One checkbox per problem: the rule or audit id, the test that caught it (`a11y`, `lighthouse`, `redirects`) and every page it fails on.
- Tick (`- [x]`) items that now pass, and add new failures as unticked items.
- Note the date and site of the run at the top.

The run is done when every failure in the output has a line in `REMEDIATION.md`.
