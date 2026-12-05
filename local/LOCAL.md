# Local

## Fixed

- `target-size`: calendar popover links `a.calendar-popover-trigger` (`a[data-popover-id="tt_*"]`) are under 24px. a11y. `/`, `/calendar.html`. Reported 2026-12-05 10:29 AM: native Calendar component. Current links render at about 20px high; requested `display: inline-flex; align-items: center; min-height: 24px` for all calendar popover triggers in the component stylesheet.

## Not fixed

- `deprecations`: jQuery 1.12.4 `https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js`. lighthouse. All pages except `/virtual_tour.html`. Reported 2026-12-05 11:02 AM: native OWS site-wide dependency. Requested upgrade to a supported jQuery release using jQuery Migrate during development, resolve migration warnings across native components, then remove Migrate.
- `third-party-cookies`, `errors-in-console`, `inspector-issues`: Google reCAPTCHA (`google.com/recaptcha/api2/anchor`) and console errors. lighthouse. `/`, `/contact.html`
- `first-contentful-paint`, `largest-contentful-paint`: slow paint (performance 30–81). lighthouse. All 8 pages. `speed-index` also fails on every page except `/virtual_tour.html`; `total-blocking-time` additionally fails on `/`. Page-level timings; see the attached Lighthouse HTML report.
- `html-has-lang`: `html` has no `lang`. a11y, lighthouse
- `meta-viewport`: `meta[name="viewport"]` disables zoom. a11y, lighthouse
- `deprecations`: `orthodox360.com/.../KolorTools.min.js` (third-party tour). lighthouse
- `image-size-responsive`: `img.ec_fasting-icon` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note)
- `image-size-responsive`: `div > div > div > img` served too small. lighthouse. Reported 2026-12-03: same 1×-only image resizing (included in the #736 note)
