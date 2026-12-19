# Saints Peter and Paul Testing

## Test environment

As of Dec 5, 2026, the baseline is Chrome on macOS 27.2.1. Browser and rendering behavior can differ on Windows, Linux, iOS, and Android, so those platforms may reveal additional issues.

Firefox and Webkit (Safari) automated testing is set up but may not cover all scenarios. Results on these browsers should be considered supplementary to the primary Chrome baseline.

Majority of manual testing is being done on the baseline (Chrome on macOS 27.2.1).

## Pages under test

Automated tests run against the dev site (`https://dev.saintpeterandpaul.org`), not production. The page list lives in `tests/pages.ts` and is shared by the a11y (axe, WCAG A/AA through 2.2 AA) and Lighthouse (all categories, score of 90 or higher; the `is-crawlable` audit is skipped because dev is noindexed) suites. Chromium runs both; Firefox, WebKit and the local mirror run a11y only.

As of Dec 18, 2026, 15 pages are covered:

- `/`
- `/bulletin.html`
- `/calendar.html`
- `/contact.html`
- `/donate.html`
- `/visit.html`
- `/virtual_tour.html` (redirects to the third-party Orthodox 360 tour)
- `/news/`
- `/about`
- `/history`
- `/podcasts`
- `/youtube`
- `/readings`
- `/search/`
- `/2026` (one news archive year, standing in for all of them)

The only production check is `redirects.spec.ts`, which verifies that `/news_170308_1` redirects to `/bulletin` on `https://saintpeterandpaul.org`.

### What may be missing

Pages found on dev but not tested (all return 200 or redirect to a live page):

- Navigation: `/orthodoxy`, `/orthodoxy-links`, `/historical`, `/administration`, `/volunteer`, `/news.html`, `/news-heading`, `/get-in-touch`
- Church and parish: `/church-architecture`, `/churchexterior`, `/churchinterior`, `/cemetary`, `/holyweek`, `/kitchen-refurbishment`, `/parti`, `/partii`
- Media: `/dailylivesofthesaints`
- News archives: `/2007-archive`, `/2016`, `/2018` to `/2025`
- Shop account pages: `/cart/account_login.php`, `/cart/account_create.php`

Other gaps:

- The untested pages are assumed to behave like their tested siblings, which is not guaranteed. Image-heavy pages (the church exterior and interior pages, the archives) may have the same missing alt text found on `/history`.
- Only the page as first loaded is tested. Open menus, dialogs, form validation and error states, the calendar's other views, and logged-in or cart flows are not.
- Pages that exist only on production are not covered, and the page list was taken from links on the home page and the sitemap, so unlinked pages are missed.
- a11y runs at Playwright's default desktop viewport and Lighthouse at its default mobile emulation, so tablet sizes and mobile-only a11y states (such as the open mobile menu) are not checked by axe.
- Automated tools find only a portion of accessibility issues. Keyboard operation, screen reader behavior, focus order, and reading order need manual testing, and only G201 (new-tab warnings) is tracked manually so far.

## Documentation

The documentation for this testing setup includes the following key files:

- `REMEDIATION.md`: Lists known issues and their remediation status.
- `REPORTED.md`: Contains issues that have been reported to Orthodox Web Solutions.
- `ALTERNATIVES.md`: Discusses potential alternatives or additions to the current testing approach involving this repository.

### Local

- `LOCAL.md`: Lists unresolved issues from remediation and reported, separated by Fixed and Not Fixed. The local instance can be activated via the "preview:local" command (e.g., `pnpm preview local`).
    - Fixed: Issues that have been resolved in the local instance.
    - Not Fixed: Issues that remain unresolved in the local instance.
