# Remediation

Last run: 2026-12-03. Live site (saintpeterandpaul.org): redirects pass. Dev site (dev.saintpeterandpaul.org): a11y and Lighthouse fail on all 8 pages.

## Accessibility (a11y = axe-core WCAG 2.x A/AA; lighthouse = Lighthouse accessibility audits)

- [ ] `link-name`: links with no readable text. a11y, lighthouse. `/`, `/bulletin.html`, `/calendar.html`, `/contact.html`, `/donate.html`, `/visit.html`, `/news/`
- [ ] `label`: form fields with no label. a11y, lighthouse. `/`, `/contact.html`
- [ ] `color-contrast`: text contrast too low. a11y, lighthouse. `/`, `/donate.html`
- [ ] `target-size`: touch targets under 24px. a11y, lighthouse. `/`, `/calendar.html`
- [ ] `frame-title`: iframe with no title. a11y, lighthouse. `/`
- [ ] `heading-order`: heading levels skip. lighthouse. `/`
- [ ] `aria-allowed-attr`: unsupported ARIA attributes. a11y, lighthouse. `/calendar.html`
- [ ] `aria-required-children`: ARIA role missing required children. a11y, lighthouse. `/calendar.html`
- [ ] `button-name`: button with no name. a11y, lighthouse. `/calendar.html`
- [ ] `select-name`: dropdown with no name. a11y, lighthouse. `/contact.html`
- [ ] `image-alt`: image with no alt text. a11y, lighthouse (SEO). `/visit.html`
- [ ] `html-has-lang`: `<html>` has no `lang`. a11y, lighthouse. `/virtual_tour.html`
- [ ] `meta-viewport`: zooming disabled. a11y, lighthouse. `/virtual_tour.html`

## Performance (lighthouse; scores 49–70, target 90)

- [ ] `first-contentful-paint`, `largest-contentful-paint`, `speed-index`: slow first and main paint. lighthouse. all 8 pages
- [ ] `cumulative-layout-shift`: layout jumps while loading. lighthouse. `/donate.html`

## Best practices (lighthouse)

- [ ] `deprecations`: deprecated browser APIs in use. lighthouse. all 8 pages
- [ ] `image-size-responsive`: images served too small for the display. lighthouse. `/`, `/calendar.html`, `/visit.html`
- [ ] `third-party-cookies`: third-party cookies set. lighthouse. `/`, `/contact.html`
- [ ] `errors-in-console`: JavaScript errors in the console. lighthouse. `/`, `/contact.html`
- [ ] `inspector-issues`: issues logged in DevTools Issues panel. lighthouse. `/`, `/contact.html`
- [ ] `is-on-https`: insecure (http) resources. lighthouse. `/virtual_tour.html`

## SEO (lighthouse)

- [ ] `crawlable-anchors`: links search engines can't follow. lighthouse. `/`

## Agentic browsing (lighthouse)

- [ ] `agent-accessibility-tree`: accessibility tree unusable by AI agents. lighthouse. all pages except `/virtual_tour.html`
