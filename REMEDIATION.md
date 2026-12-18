# Remediation

Last run: 2026-12-18 6:53 PM (`/history` only); earlier 2026-12-18 5:48 PM (`/calendar.html` only), 2026-12-18 5:10 PM (original 8 pages) and 2026-12-18 5:31 PM (7 pages added: `/about`, `/history`, `/podcasts`, `/youtube`, `/readings`, `/search/`, `/2026`). Dev site (dev.saintpeterandpaul.org): a11y fails on `/virtual_tour.html`, `/podcasts` and `/youtube`; Lighthouse fails on all 15 pages (performance everywhere).

Elements are CSS selectors from axe (a11y) or Lighthouse. Anything failing on more than one page is under Layout. Issues reported to OWS (native components) are tracked in `REPORTED.md`.

## Layout (shared across all pages)

- [x] `link-name`: empty link `#SM_mirror_related_div > a[href="https://Facebook.com"]`, from the "Facebook.com" entry in Administration → Configuration → Mirror/Related Sites. a11y, lighthouse. All pages except `/virtual_tour.html`
- [x] `link-name`: mobile logo `a#T19_menu_title_mobile` has no text. lighthouse. All pages except `/virtual_tour.html`. Passes as of 2026-12-05 8:07 AM run
- [x] `link-name`: breadcrumb home link `#SM_breadcrumbs_div > a[href="/"]` has no text. a11y, lighthouse. `/bulletin.html`, `/calendar.html`, `/contact.html`, `/donate.html`, `/visit.html`, `/news/`. Passes as of 2026-12-05 8:07 AM run
- [ ] `third-party-cookies`, `errors-in-console`, `inspector-issues`: Google reCAPTCHA (`google.com/recaptcha/api2/anchor`) and console errors. lighthouse. `/`, `/contact.html`
- [ ] `first-contentful-paint`, `largest-contentful-paint`: slow paint (performance 30–81). lighthouse. All 15 pages (performance 43–79). `speed-index` also fails on every page except `/virtual_tour.html`. `total-blocking-time` also fails on `/youtube` (performance 43, from the YouTube embeds). `total-blocking-time` passes on `/` as of the 2026-12-11 1:34 PM run. Page-level timings; see the attached Lighthouse HTML report.
- [x] `agent-accessibility-tree`: clears once the `link-name`, `label`, `select-name`, `aria-*` and `button-name` items are fixed. lighthouse. All pages except `/virtual_tour.html`. Passes as of 2026-12-05 8:07 AM run

## `/`

- [x] `color-contrast`: button `.btn-769-12` (`#ROW_0_769_1_18 button.btn`). a11y, lighthouse. Fixed 2026-12-03: per-button Custom style #A35A00, white text

## `/bulletin.html`

Only layout issues.

## `/calendar.html`

- [x] `color-contrast`: today's date link `a[aria-current="date"]` in the calendar. a11y. New in the 2026-12-11 1:34 PM run. Fixed 2026-12-18: `.ec-day-number` background darkened to #0062cc (white text, about 5.9:1). Passes as of 2026-12-18 5:48 PM run
- [x] `aria-allowed-attr`: `nav.ec-view-selector > a` (incl. `.active`, `a[data-ec-view="day"]`) uses unsupported ARIA attributes. a11y, lighthouse. Passes as of 2026-12-05 8:07 AM run
- [x] `aria-required-children`: `nav.ec-view-selector` is missing required children. a11y, lighthouse. Passes as of 2026-12-05 8:07 AM run
- [x] `button-name`: search button `.input-group-append > button.btn-outline-secondary` has no name. a11y, lighthouse. Passes as of 2026-12-05 8:07 AM run
- [x] `target-size`: nav controls `.ec-nav-controls > a.btn` are under 24px. lighthouse. Passes as of 2026-12-05 8:07 AM run

## `/contact.html`

Only layout issues.

## `/donate.html`

- [x] `color-contrast`: `.tithely-give-btn`. a11y. Passes as of 2026-12-03 3:49 PM run

## `/visit.html`

- [x] `link-name`: map link `a[href$="#map_26"]` has no text. a11y. Passes as of 2026-12-05 8:07 AM run
- [x] `image-alt`: `a[href$="#map_26"] > img` has no alt text. a11y, lighthouse (SEO). Passes as of 2026-12-05 8:07 AM run

## `/virtual_tour.html`

- [ ] `meta-viewport`: `meta[name="viewport"]` disables zoom. a11y, lighthouse
- [x] `is-on-https`: loads `http://orthodox360.com/tours/ocasrnj/` over http. lighthouse. Passes as of 2026-12-05 8:07 AM run
- [ ] `deprecations`: `orthodox360.com/.../KolorTools.min.js` (third-party tour). lighthouse

## `/news/`

Only layout issues.

## `/about`

Only layout issues.

## `/history`

- [x] `image-alt`: 25 images in the history Paragraph section (`#COL_14_1 .PARAGRAPH_TEXT img`, e.g. `img[width="193"]`, `p:nth-child(4) > img:nth-child(2)`, `center > img`) have no alt text. a11y, lighthouse (SEO 89). New in the 2026-12-18 5:31 PM run. Passes as of 2026-12-18 6:53 PM run (descriptive alt text added in Site Manager)

## `/podcasts`

- [x] `link-name`: link `p:nth-child(2) > a[rel="noopener"][target="_blank"]` (`#SM_paragraph_l1_txt .PARAGRAPH_TEXT > p > a`) has no text. a11y, lighthouse (`agent-accessibility-tree`, agentic-browsing 50). New in the 2026-12-18 5:31 PM run. Fixed 2026-12-18: alt text added to the linked image. Passes as of 2026-12-18 5:40 PM run

## `/youtube`

- [ ] `aria-allowed-attr`, `aria-prohibited-attr`, `button-name`: inside the YouTube embed iframes (`.embed-container > iframe`: `.ytmVideoInfoVideoTitle`, `#movie_player`, `.ytmVideoInfoChannelAvatar`), 10 videos. a11y. Third-party YouTube player markup. New in the 2026-12-18 5:31 PM run

## `/readings`

Only layout issues.

## `/search/`

Only layout issues.

## `/2026`

Only layout issues.
