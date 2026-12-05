# Alternatives

- Timestamp: Sat Dec 5 2026 12:00 PM
- Written by: Codex (ChatGPT)
- Note: Information provided by Codex (ChatGPT) and other AI agents may require verification for accuracy and completeness. Listings have not yet been manually reviewed.

This document lists potential alternatives to, or additions to, this repository's current approach: Playwright, axe-core, Lighthouse, and a local preview proxy. The baseline is Chrome on macOS; Firefox and WebKit run locally, but Windows, Linux, real iOS, and real Android coverage remain gaps.

Prices and plan limits change frequently. Verify them before purchase.

## Current repository

- **Cost:** $0 in product fees. It uses open-source Playwright, axe-core, and Lighthouse; local compute time is the cost.
- **Convenience:** Tests are versioned with the audit rules and can run locally with no account, secrets, usage quota, or external vendor lock-in.
- **Abilities:** Automated WCAG A/AA checks, Lighthouse audits, redirect checks, a local CSS-injection preview, and Playwright Chromium/Firefox/WebKit runs.
- **Limits:** It does not provide Windows/Linux machines, real iOS/Android devices, managed result dashboards, video/log artifacts, or manual assistive-technology testing. WebKit is not Apple Safari.

## Open-source additions

### Pa11y CI

- **Cost:** $0 software cost; runs on an existing computer or CI runner.
- **Convenience:** A config-driven crawler can scan a list of public URLs and emit one report, which is useful when coverage expands beyond explicitly scripted Playwright pages.
- **Abilities:** Uses automated accessibility tooling and supports CI-oriented reporting. It complements rather than replaces Playwright: it does not supply cloud operating systems or real mobile devices.
- **Fit:** Use only if maintaining the page list in Playwright becomes tedious. The present suite is smaller and more direct.
- **Sources:** [Pa11y CI](https://github.com/pa11y/pa11y-ci), [Pa11y](https://pa11y.org/).

### Lighthouse CI

- **Cost:** $0 software cost; CI compute and any chosen report storage are extra.
- **Convenience:** Provides assertions, budgets, and persisted reports in CI rather than custom Lighthouse orchestration.
- **Abilities:** Performance, accessibility, SEO, and best-practices budgets; Chromium only. It does not test other browser engines.
- **Fit:** Replace the custom Lighthouse test only if CI becomes active and shared historical dashboards are valuable.
- **Source:** [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci).

## Cloud browser and device grids

### BrowserStack

- **Cost:** Automate is listed at $99/month annually for one desktop parallel session or $175/month for desktop plus mobile. Accessibility Test & Monitor pricing starts at $1,099/month annually for the configured plan; a free manual workflow scan covers up to five unique pages. Treat this as a recurring operating cost, not a one-time setup cost.
- **Convenience:** Runs existing Playwright suites remotely, offers live sessions, local tunnelling, artifacts, and a large desktop/mobile matrix without maintaining machines.
- **Abilities:** 3,500+ desktop/mobile browser combinations; real-device accessibility testing includes NVDA, VoiceOver, and TalkBack support. Its Accessibility product can integrate automated scans into existing suites.
- **Best reason to choose it:** The most direct answer to testing Windows, real iOS, and real Android while retaining Playwright.
- **Sources:** [pricing](https://www.browserstack.com/pricing), [Playwright setup](https://www.browserstack.com/docs/automate/playwright), [Accessibility automated tests](https://www.browserstack.com/docs/accessibility/automated-tests).

### Sauce Labs

- **Cost:** Published starting prices are $39/month annually ($49 month-to-month) for live testing, $149/month annually for virtual-device automation, and $199/month annually for real-device automation, each at one parallel session.
- **Convenience:** Supports manual debugging and automation in the same service, with recordings, screenshots, logs, local tunnelling, and parallel execution.
- **Abilities:** Desktop browser/OS combinations, mobile emulators/simulators, and thousands of real Android/iOS devices. Its real-device product is the stronger option when device-specific mobile behavior matters.
- **Best reason to choose it:** A single managed platform for both browser and mobile-device testing, especially if video/log diagnostics are important.
- **Sources:** [pricing](https://saucelabs.com/pricing), [native Playwright](https://docs.saucelabs.com/web-apps/automated-testing/playwright/native/).

### TestMu AI (formerly LambdaTest)

- **Cost:** Its public pricing page advertises a 7-day free trial with 500 HyperExecute minutes across Linux, Windows, macOS, and real devices. Paid pricing varies by product and credits; KaneAI Starter is listed at $17/month annually.
- **Convenience:** Cloud execution for Playwright, Selenium, Cypress, and Puppeteer avoids rewriting the current tests.
- **Abilities:** Browser/OS cloud, official iOS simulators and Android emulators, scheduled and sitemap accessibility scans, and native iOS/Android scans on real devices with TalkBack/VoiceOver.
- **Best reason to choose it:** A low-commitment evaluation path before a paid browser grid.
- **Sources:** [pricing](https://www.testmuai.com/pricing/), [accessibility testing](https://www.testmuai.com/accessibility-testing/).

## Managed accessibility products

### Deque axe DevTools for Web

- **Cost:** The browser extension has a free tier. Pro and organization-wide bundle pricing are sales-led; start with the free extension or trial rather than assuming a public per-seat price.
- **Convenience:** Gives guided manual accessibility tests, user-flow analysis, component checks, issue deduplication, remediation guidance, and integrations that reduce manual triage beyond raw axe-core output.
- **Abilities:** The paid bundle adds CI/CD, API, linter, reporting, and organization controls. It finds different classes of workflow/manual issues but does not supply a Windows/iOS/Android cloud grid.
- **Best reason to choose it:** Accessibility work—not cross-platform execution—is the bottleneck.
- **Source:** [axe DevTools plans and capabilities](https://www.deque.com/axe/devtools/pricing/).

## Decision guide

| Need | Smallest suitable option | Cost direction |
| --- | --- | --- |
| Keep current checks reproducible | Current repository | $0 |
| Scan a larger public URL inventory | Pa11y CI | $0 + runner |
| Move Lighthouse assertions into CI | Lighthouse CI | $0 + runner/storage |
| Check Windows/Linux/browser versions and real mobile devices | BrowserStack, Sauce Labs, or TestMu AI | recurring SaaS |
| Improve guided/manual accessibility coverage and centralized remediation | Deque axe DevTools | free extension to sales-led paid plans |

## Suggested sequence

1. Keep this repository as the $0, source-controlled baseline.
2. Run one short cloud-grid trial against the existing Playwright suite on a deliberate matrix: current Chrome/Windows, Firefox/Windows, Safari/iOS, and Chrome/Android.
3. Buy a cloud grid only if it finds actionable differences or manual real-device validation becomes recurring work.
4. Evaluate Deque separately if manual accessibility workflows, rather than browser/OS coverage, are consuming the time.
