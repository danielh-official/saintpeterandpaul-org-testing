# Reported

Issues in native OWS components, reported to OWS through the dev site's design notes. Same structure as `REMEDIATION.md`; items stay here until a test run shows them passing.

## Layout (shared across pages)

- [ ] `link-name`: footer social icons (Facebook, Instagram) `#COL_72_792_0_1 a.no-style-icon` are icon-only (`<i class="fab ...">`), no text. Section #792 in Bottom Panel 2. a11y, lighthouse. All pages except `/virtual_tour.html`. Reported 2026-12-03: native Social Icons component; no label field in the section or Social → Networks

## `/`

- [ ] `link-name`: slideshow icons `.mSIcon.mSLink` (slides 1–5) have no text. a11y, lighthouse. Reported 2026-12-03: native component; anchor can't hold descriptive text
- [ ] `label`: newsletter fields `input[name="name"]`, `input[name="email"]` have no label. a11y, lighthouse. Reported 2026-12-03: native form: no `<label for>`, table layout
- [ ] `heading-order`: slideshow `li.slide h3.SM_h` skips a level. lighthouse. Reported 2026-12-03: same component
- [ ] `frame-title`: `#COL_1_401 > iframe` has no title. a11y, lighthouse. Reported 2026-12-03: native Map section #785; no title field in the editor
- [ ] `image-size-responsive`: `img#SM_paragraph_l2_i1` served too small. lighthouse. Reported 2026-12-03: native Paragraph section #736 serves only a 1× copy; asked OWS for 2× `srcset`
- [ ] `crawlable-anchors`: `#simple-sm-739 > a.mSButtons` can't be followed by search engines. lighthouse. Reported 2026-12-03: slideshow #739 follow-up; prev/next are `<a>` without `href` (also not keyboard-operable, WCAG 2.1.1); asked for `<button>`s with `aria-label`

## `/bulletin.html`

None reported.

## `/calendar.html`

- [ ] `image-size-responsive`: `img.ec_fasting-icon` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note)

## `/contact.html`

- [ ] `label`: `input[name="email"]`, `input[name="subject"]`, `textarea[name="comments"]` have no label. a11y, lighthouse. Reported 2026-12-03: native form: no `<label for>`, table layout
- [ ] `select-name`: `select.form-control` has no name. a11y, lighthouse. Reported 2026-12-03: same native form

## `/donate.html`

None reported.

## `/visit.html`

- [ ] `image-size-responsive`: `div > div > div > img` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note)

## `/virtual_tour.html`

None reported.

## `/news/`

None reported.
