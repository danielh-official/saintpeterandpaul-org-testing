# Remediation

Last run: 2026-12-03. Live site (saintpeterandpaul.org): redirects pass. Dev site (dev.saintpeterandpaul.org): a11y and Lighthouse fail on all 8 pages.

Elements are CSS selectors from axe (a11y) or Lighthouse.

## Accessibility

- [ ] `link-name`: links with no readable text. a11y, lighthouse.
  - Site-wide, every page except `/virtual_tour.html`: Facebook icon `a[href$="Facebook.com"]`, social icon `a[href$="saintpeterandpaulorthodox"]`, footer icon `.no-style-icon[target="_blank"]:nth-child(1)` (`div#COL_72_792_0_1 a.no-style-icon`), mobile logo `a#T19_menu_title_mobile`, related link `#SM_mirror_related_div > a`
  - Breadcrumb home link `#SM_breadcrumbs_div > a[href="/"]`: `/bulletin.html`, `/calendar.html`, `/contact.html`, `/donate.html`, `/visit.html`, `/news/`
  - Slideshow icons `.mSIcon.mSLink` (slides 1–5): `/`
  - Map link `a[href$="#map_26"]`: `/visit.html`
- [ ] `label`: form fields with no label. a11y, lighthouse.
  - `/`: `input[name="name"]`, `input[name="email"]`
  - `/contact.html`: `input[name="email"]`, `input[name="subject"]`, `textarea[name="comments"]`
- [ ] `select-name`: dropdown with no name. a11y, lighthouse. `/contact.html`: `select.form-control`
- [ ] `color-contrast`: text contrast too low. a11y, lighthouse.
  - `/`: button `.btn-769-12` (`#ROW_0_769_1_18 button.btn`); feast-day links `a.calendar-popover-trigger` (`tt_84`, `tt_15`, `tt_64`, `tt_57`)
  - `/donate.html`: `.tithely-give-btn`
- [ ] `target-size`: touch targets under 24px. a11y, lighthouse.
  - `/`, `/calendar.html`: calendar popover links `a.calendar-popover-trigger` (`a[data-popover-id="tt_*"]`)
  - `/calendar.html`: nav controls `.ec-nav-controls > a.btn`
- [ ] `frame-title`: iframe with no title. a11y, lighthouse. `/`: `#COL_1_401 > iframe`
- [ ] `heading-order`: heading levels skip. lighthouse. `/`: slideshow `li.slide h3.SM_h`
- [ ] `aria-allowed-attr`: unsupported ARIA attributes. a11y, lighthouse. `/calendar.html`: `nav.ec-view-selector > a` (incl. `.active`, `a[data-ec-view="day"]`)
- [ ] `aria-required-children`: ARIA role missing required children. a11y, lighthouse. `/calendar.html`: `nav.ec-view-selector`
- [ ] `button-name`: button with no name. a11y, lighthouse. `/calendar.html`: search button `.input-group-append > button.btn-outline-secondary`
- [ ] `image-alt`: image with no alt text. a11y, lighthouse (SEO). `/visit.html`: `a[href$="#map_26"] > img`
- [ ] `html-has-lang`: `<html>` has no `lang`. a11y, lighthouse. `/virtual_tour.html`: `html`
- [ ] `meta-viewport`: zooming disabled. a11y, lighthouse. `/virtual_tour.html`: `meta[name="viewport"]`

## Performance (lighthouse; scores 57–76, target 90)

- [ ] `first-contentful-paint`, `largest-contentful-paint`, `speed-index`: slow first and main paint. lighthouse. All 8 pages. Page-level timings; no single element. See the attached Lighthouse HTML report for opportunities.

## Best practices (lighthouse)

- [ ] `deprecations`: deprecated browser APIs. lighthouse.
  - All pages except `/virtual_tour.html`: `https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js`
  - `/virtual_tour.html`: `orthodox360.com/.../KolorTools.min.js` (third-party tour)
- [ ] `image-size-responsive`: images served too small for the display. lighthouse.
  - `/`: `img#SM_paragraph_l2_i1`
  - `/calendar.html`: `img.ec_fasting-icon`
  - `/visit.html`: `div > div > div > img`
- [ ] `third-party-cookies`: third-party cookies set. lighthouse. `/`, `/contact.html`: Google reCAPTCHA (`google.com/recaptcha/api2/anchor`)
- [ ] `errors-in-console`: JavaScript errors in the console. lighthouse. `/`, `/contact.html`
- [ ] `inspector-issues`: issues in DevTools Issues panel. lighthouse. `/`, `/contact.html`
- [ ] `is-on-https`: insecure (http) resource. lighthouse. `/virtual_tour.html`: `http://orthodox360.com/tours/ocasrnj/`

## SEO (lighthouse; `is-crawlable` skipped on dev)

- [ ] `crawlable-anchors`: links search engines can't follow. lighthouse. `/`: `#simple-sm-739 > a.mSButtons`

## Agentic browsing (lighthouse)

- [ ] `agent-accessibility-tree`: accessibility tree unusable by AI agents. lighthouse. All pages except `/virtual_tour.html`. Same elements as `link-name`, `label`, `select-name`, `aria-*` and `button-name` above; fixing those clears it.
