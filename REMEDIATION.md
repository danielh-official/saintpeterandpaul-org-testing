# Remediation

Last run: 2026-12-03. Live site (saintpeterandpaul.org): redirects pass. Dev site (dev.saintpeterandpaul.org): a11y and Lighthouse fail on all 8 pages.

Elements are CSS selectors from axe (a11y) or Lighthouse. Anything failing on more than one page is under Layout.

## Layout (shared across pages)

- [ ] `link-name`: Facebook icon `a[href$="Facebook.com"]` has no text. a11y, lighthouse. All pages except `/virtual_tour.html`
- [ ] `link-name`: social icon `a[href$="saintpeterandpaulorthodox"]` has no text. a11y, lighthouse. All pages except `/virtual_tour.html`
- [ ] `link-name`: footer icon `#COL_72_792_0_1 a.no-style-icon` has no text. a11y, lighthouse. All pages except `/virtual_tour.html`
- [ ] `link-name`: mobile logo `a#T19_menu_title_mobile` has no text. lighthouse. All pages except `/virtual_tour.html`
- [ ] `link-name`: related link `#SM_mirror_related_div > a` has no text. lighthouse. `/`, `/calendar.html`, `/contact.html`
- [ ] `link-name`: breadcrumb home link `#SM_breadcrumbs_div > a[href="/"]` has no text. a11y, lighthouse. `/bulletin.html`, `/calendar.html`, `/contact.html`, `/donate.html`, `/visit.html`, `/news/`
- [ ] `color-contrast` + `target-size`: calendar popover links `a.calendar-popover-trigger` (`a[data-popover-id="tt_*"]`) are low contrast and under 24px. a11y, lighthouse. `/` (contrast and size), `/calendar.html` (size)
- [ ] `deprecations`: jQuery 1.12.4 `https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js`. lighthouse. All pages except `/virtual_tour.html`
- [ ] `third-party-cookies`, `errors-in-console`, `inspector-issues`: Google reCAPTCHA (`google.com/recaptcha/api2/anchor`) and console errors. lighthouse. `/`, `/contact.html`
- [ ] `first-contentful-paint`, `largest-contentful-paint`, `speed-index`: slow paint (performance 57–76). lighthouse. All 8 pages. Page-level timings; see the attached Lighthouse HTML report.
- [ ] `agent-accessibility-tree`: clears once the `link-name`, `label`, `select-name`, `aria-*` and `button-name` items are fixed. lighthouse. All pages except `/virtual_tour.html`

## `/`

- [ ] `link-name`: slideshow icons `.mSIcon.mSLink` (slides 1–5) have no text. a11y, lighthouse. **Reported to OWS 2026-12-03, awaiting fix** (native component; anchor can't hold descriptive text)
- [ ] `label`: newsletter fields `input[name="name"]`, `input[name="email"]` have no label. a11y, lighthouse. **Reported to OWS 2026-12-03, awaiting fix** (native form: no `<label for>`, table layout)
- [ ] `color-contrast`: button `.btn-769-12` (`#ROW_0_769_1_18 button.btn`). a11y, lighthouse
- [ ] `frame-title`: `#COL_1_401 > iframe` has no title. a11y, lighthouse
- [ ] `heading-order`: slideshow `li.slide h3.SM_h` skips a level. lighthouse. **Reported to OWS 2026-12-03, awaiting fix** (same component)
- [ ] `image-size-responsive`: `img#SM_paragraph_l2_i1` served too small. lighthouse
- [ ] `crawlable-anchors`: `#simple-sm-739 > a.mSButtons` can't be followed by search engines. lighthouse

## `/bulletin.html`

Only layout issues.

## `/calendar.html`

- [ ] `aria-allowed-attr`: `nav.ec-view-selector > a` (incl. `.active`, `a[data-ec-view="day"]`) uses unsupported ARIA attributes. a11y, lighthouse
- [ ] `aria-required-children`: `nav.ec-view-selector` is missing required children. a11y, lighthouse
- [ ] `button-name`: search button `.input-group-append > button.btn-outline-secondary` has no name. a11y, lighthouse
- [ ] `target-size`: nav controls `.ec-nav-controls > a.btn` are under 24px. lighthouse
- [ ] `image-size-responsive`: `img.ec_fasting-icon` served too small. lighthouse

## `/contact.html`

- [ ] `label`: `input[name="email"]`, `input[name="subject"]`, `textarea[name="comments"]` have no label. a11y, lighthouse. **Reported to OWS 2026-12-03, awaiting fix** (native form: no `<label for>`, table layout)
- [ ] `select-name`: `select.form-control` has no name. a11y, lighthouse. **Reported to OWS 2026-12-03, awaiting fix** (same native form)

## `/donate.html`

- [ ] `color-contrast`: `.tithely-give-btn`. a11y

## `/visit.html`

- [ ] `link-name`: map link `a[href$="#map_26"]` has no text. a11y
- [ ] `image-alt`: `a[href$="#map_26"] > img` has no alt text. a11y, lighthouse (SEO)
- [ ] `image-size-responsive`: `div > div > div > img` served too small. lighthouse

## `/virtual_tour.html`

- [ ] `html-has-lang`: `html` has no `lang`. a11y, lighthouse
- [ ] `meta-viewport`: `meta[name="viewport"]` disables zoom. a11y, lighthouse
- [ ] `is-on-https`: loads `http://orthodox360.com/tours/ocasrnj/` over http. lighthouse
- [ ] `deprecations`: `orthodox360.com/.../KolorTools.min.js` (third-party tour). lighthouse

## `/news/`

Only layout issues.
