# Reported

Issues in native OWS components, reported to OWS through the dev site's design notes. Same structure as `REMEDIATION.md`; items stay here until a test run shows them passing.

## Layout (shared across pages)

- [x] `link-name`: footer social icons (Facebook, Instagram) `#COL_72_792_0_1 a.no-style-icon` are icon-only (`<i class="fab ...">`), no text. Section #792 in Bottom Panel 2. a11y, lighthouse. All pages except `/virtual_tour.html`. Reported 2026-12-03: native Social Icons component; no label field in the section or Social → Networks. Passes as of 2026-12-05 8:07 AM run
- [x] `deprecations`: jQuery 1.12.4 `https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js`. lighthouse. All pages except `/virtual_tour.html`. Reported 2026-12-05 11:02 AM: native OWS site-wide dependency. Requested upgrade to a supported jQuery release using jQuery Migrate during development, resolve migration warnings across native components, then remove Migrate. Passes as of 2026-12-11 1:34 PM run
- [ ] G201 (WCAG 3.2.5): links with `target="_blank"` (menu items such as `a#navic_subpage_menu_item[href*="orthodox360"]`, buttons, editor content links) give screen readers no new-tab warning. manual (no axe/Lighthouse rule). All pages. Reported 2026-12-11 2:16 PM: requested a visually hidden `<span class="sr-only"> (opens in new tab)</span>` on every component-rendered `target="_blank"` link without an `aria-label`. Interim: Site Manager custom CSS adds `content:"" / " (opens in new tab)"` to the arrow-icon rule; remove it once OWS ships this to avoid a double announcement. Verify manually

## Components (shared across some pages)

- [x] `target-size`: calendar popover links `a.calendar-popover-trigger` (`a[data-popover-id="tt_*"]`) are under 24px. a11y. `/`, `/calendar.html`. Reported 2026-12-05 10:29 AM: native Calendar component. Current links render at about 20px high; requested `display: inline-flex; align-items: center; min-height: 24px` for all calendar popover triggers in the component stylesheet. Passes as of 2026-12-11 1:34 PM run

## `/`

- [x] `link-name`: slideshow icons `.mSIcon.mSLink` (slides 1–5) have no text. a11y, lighthouse. Reported 2026-12-03: native component; anchor can't hold descriptive text. Passes as of 2026-12-05 8:07 AM run
- [x] `label`: newsletter fields `input[name="name"]`, `input[name="email"]` have no label. a11y, lighthouse. Reported 2026-12-03: native form: no `<label for>`, table layout. Passes as of 2026-12-05 8:07 AM run
- [x] `heading-order`: slideshow `li.slide h3.SM_h` skips a level. lighthouse. Reported 2026-12-03: same component. Passes as of 2026-12-05 8:07 AM run
- [x] `frame-title`: `#COL_1_401 > iframe` has no title. a11y, lighthouse. Reported 2026-12-03: native Map section #785; no title field in the editor. Passes as of 2026-12-05 8:07 AM run
- [x] `image-size-responsive`: `img#SM_paragraph_l2_i1` served too small. lighthouse. Reported 2026-12-03: native Paragraph section #736 serves only a 1× copy; asked OWS for 2× `srcset`. Passes as of 2026-12-05 8:07 AM run
- [x] `crawlable-anchors`: `#simple-sm-739 > a.mSButtons` can't be followed by search engines. lighthouse. Reported 2026-12-03: slideshow #739 follow-up; prev/next are `<a>` without `href` (also not keyboard-operable, WCAG 2.1.1); asked for `<button>`s with `aria-label`. Passes as of 2026-12-05 8:07 AM run

## `/bulletin.html`

None reported.

## `/calendar.html`

- [x] `image-size-responsive`: `img.ec_fasting-icon` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note). Passes as of 2026-12-11 1:34 PM run

## `/contact.html`

- [x] `label`: `input[name="email"]`, `input[name="subject"]`, `textarea[name="comments"]` have no label. a11y, lighthouse. Reported 2026-12-03: native form: no `<label for>`, table layout. Passes as of 2026-12-05 8:07 AM run
- [x] `select-name`: `select.form-control` has no name. a11y, lighthouse. Reported 2026-12-03: same native form. Passes as of 2026-12-05 8:07 AM run

## `/donate.html`

None reported.

## `/visit.html`

- [x] `image-size-responsive`: `div > div > div > img` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note). Passes as of 2026-12-11 1:34 PM run

## `/virtual_tour.html`

- [ ] `html-has-lang`: `html` has no `lang`. a11y, lighthouse. Reported 2026-12-11 2:03 PM to Orthodox 360 (the page redirects to their hosted tour, https://www.orthodox360.com/tours/ocasrnj/): requested `lang="en"` on `<html>`.

## `/news/`

None reported.
