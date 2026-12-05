# Agent instructions

## Remediation log

After every test run, update `REMEDIATION.md` so it matches that run's failures. Organise it by page:

- **Layout** comes first: any failing element that shows up on more than one page belongs to the shared layout. List it once there, with the pages it appears on.
- Then one section per page (`/`, `/bulletin.html`, ...) holding only the failures unique to that page. Give a page with none a single "Only layout issues" line.
- Each item is a checkbox with the rule or audit id, the test that caught it (`a11y`, `lighthouse`, `redirects`) and the failing elements or files the output names.
- Tick (`- [x]`) items that now pass, and add new failures as unticked items.
- Note the date, time (12-hour, e.g. `2026-12-03 3:48 PM`) and site of the run at the top. Every timestamp in `REMEDIATION.md` and `REPORTED.md` uses that format.

## Reported log

`REPORTED.md` holds issues the user has reported to OWS (native components they can't fix themselves). It uses the same Layout-then-pages structure as `REMEDIATION.md`, with the report date and 12-hour time on each item.

- When the user says an issue is reported, move its item from `REMEDIATION.md` to the same section of `REPORTED.md`.
- On each run, a failure already in `REPORTED.md` stays there and is left out of `REMEDIATION.md`. Tick it in `REPORTED.md` once it passes.

Chromium is the default production browser and its global findings stay in `REMEDIATION.md` or `REPORTED.md`. Firefox and WebKit runs use the matching `browsers/<browser>/` documents and list only browser-specific findings; never duplicate global Chromium findings there. Local-mirror runs use `local/LOCAL.md` instead; never add local-only results to the production logs.

## Running tests

- Chromium production, one page: `npm test -- -g " /contact.html (has|Lighthouse)"` (home page: `" / (has|Lighthouse)"`). Firefox and WebKit a11y suites: `npm run test:firefox` and `npm run test:webkit`. Local CSS mirror: `npm run preview:local` keeps it available at `http://127.0.0.1:4173`; `npm run test:local -- -g " /contact.html has"` tests one a11y page. A filter starting with `^/` matches nothing, because Playwright matches against the full title, file path included.
- The GitHub Actions workflow is disabled on GitHub (`gh workflow disable playwright.yml`, 2026-12-03); the file is unchanged. Run tests locally. Re-enable with `gh workflow enable playwright.yml` when the user asks.

## Working through remediation

The dev site runs on Orthodox Web Solutions (OWS) Site Manager. Work one todo at a time: present one item, say where it lives in Site Manager, wait for the user to change it, re-run that page's tests, tick it, then offer the next.

- Look things up in the OWS knowledgebase (https://accounts.orthodoxws.com/knowledgebase) and the Site Manager at `https://dev.saintpeterandpaul.org/admin/`. Navigate and read only; the user makes the changes.
- Many failures come from native OWS components with no setting to fix them. The user reports those through the dev site's Design notes widget; draft the note (rule id, WCAG reference, current markup, requested markup), then move the item to `REPORTED.md` once they confirm it's posted.
- OWS resizes images to exactly their display size (1× only), so `image-size-responsive` can't be fixed by changing an image's size or percentage. Already reported.
