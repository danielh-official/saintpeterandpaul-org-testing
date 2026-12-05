# Remediation

Last run: 2026-12-05 8:07 AM. Dev site (dev.saintpeterandpaul.org): a11y fails on `/`, `/calendar.html`, and `/virtual_tour.html`; Lighthouse fails on all 8 pages.

Local CSS candidate: 2026-12-05 10:10 AM. `http://127.0.0.1:4173/` mirrors the dev site on each request and injects `.smdc .smdc-feast .calendar-popover-trigger { display: inline-flex; align-items: center; min-height: 24px; }`; the `/` a11y test passes. The dev site is unchanged.

Elements are CSS selectors from axe (a11y) or Lighthouse. Anything failing on more than one page is under Layout. Issues reported to OWS (native components) are tracked in `REPORTED.md`.

## Layout (shared across all pages)

- [x] `link-name`: empty link `#SM_mirror_related_div > a[href="https://Facebook.com"]`, from the "Facebook.com" entry in Administration → Configuration → Mirror/Related Sites. a11y, lighthouse. All pages except `/virtual_tour.html`
- [x] `link-name`: mobile logo `a#T19_menu_title_mobile` has no text. lighthouse. All pages except `/virtual_tour.html`. Passes as of 2026-12-05 8:07 AM run
- [x] `link-name`: breadcrumb home link `#SM_breadcrumbs_div > a[href="/"]` has no text. a11y, lighthouse. `/bulletin.html`, `/calendar.html`, `/contact.html`, `/donate.html`, `/visit.html`, `/news/`. Passes as of 2026-12-05 8:07 AM run
- [ ] `deprecations`: jQuery 1.12.4 `https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js`. lighthouse. All pages except `/virtual_tour.html`
- [ ] `third-party-cookies`, `errors-in-console`, `inspector-issues`: Google reCAPTCHA (`google.com/recaptcha/api2/anchor`) and console errors. lighthouse. `/`, `/contact.html`
- [ ] `first-contentful-paint`, `largest-contentful-paint`: slow paint (performance 30–81). lighthouse. All 8 pages. `speed-index` also fails on every page except `/virtual_tour.html`; `total-blocking-time` additionally fails on `/`. Page-level timings; see the attached Lighthouse HTML report.
- [x] `agent-accessibility-tree`: clears once the `link-name`, `label`, `select-name`, `aria-*` and `button-name` items are fixed. lighthouse. All pages except `/virtual_tour.html`. Passes as of 2026-12-05 8:07 AM run

## Components (shared across some pages)

- [ ] `target-size`: calendar popover links `a.calendar-popover-trigger` (`a[data-popover-id="tt_*"]`) are under 24px. a11y. `/`, `/calendar.html`

## `/`

- [x] `color-contrast`: button `.btn-769-12` (`#ROW_0_769_1_18 button.btn`). a11y, lighthouse. Fixed 2026-12-03: per-button Custom style #A35A00, white text

## `/bulletin.html`

Only layout issues.

## `/calendar.html`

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

- [ ] `html-has-lang`: `html` has no `lang`. a11y, lighthouse
- [ ] `meta-viewport`: `meta[name="viewport"]` disables zoom. a11y, lighthouse
- [x] `is-on-https`: loads `http://orthodox360.com/tours/ocasrnj/` over http. lighthouse. Passes as of 2026-12-05 8:07 AM run
- [ ] `deprecations`: `orthodox360.com/.../KolorTools.min.js` (third-party tour). lighthouse

## `/news/`

Only layout issues.
