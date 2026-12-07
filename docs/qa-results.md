# QA results

Verified on 7 December 2026 using Windows, Node.js 22.13.1, Next.js 15.5.29,
and Playwright Chromium against an optimized production build.

## Result

All 15 browser tests passed. The production build, ESLint, and TypeScript checks
passed. The installed dependency audit reported zero vulnerabilities.

| Area | Verified |
| --- | --- |
| Pages | Home, Services, Projects, About, Contact return HTTP 200, with one main region, one H1, titles, and descriptions |
| Responsive layout | All five pages at 320, 390, 768, 1024, and 1440 px without horizontal overflow |
| Accessibility | Ten axe scans: all five pages at desktop and mobile sizes; zero violations for the selected WCAG 2 A/AA and WCAG 2.1 AA rules |
| Mobile navigation | Open, Escape with focus restoration, outside click, same-page link, route change |
| Services | All eight dialogs, correct content, keyboard focus wrapping, Escape, focus restoration, and consultation prefill |
| Projects | All category filters, result counts, selected state, live result announcements |
| Homepage project reel | Six cards, pinned wheel scrolling, exact last-card alignment, vertical release, reverse scrolling, arrow buttons and keyboard navigation; native rails on mobile, short screens, and reduced motion |
| FAQ | Keyboard expansion, collapse, panel associations |
| Inquiry | Required values, invalid phone numbers, whitespace-only messages, focused errors, service/sector prefill, correct WhatsApp and mailto recipients and message content |
| Assets and navigation | Local links and hash destinations, loaded content images, PDF MIME type and signature, favicon |
| Recovery | Permanent redirects from the five legacy HTML URLs; branded 404 with recovery links |
| Preview | Mobile device switch, page selection, embedded navigation destination |

## Finishing changes

- Restored the minimal editorial homepage hero with white space, muted green headline accents, the neutral concrete architecture photograph, primary and secondary calls to action, and responsive typography.
- Added a pinned horizontal project reel whose travel derives from measured overflow, with native scrolling and accessible controls as fallbacks.
- Refined the reel after inspecting the supplied Vercel reference: taller monochrome images, a visible hint of the next card, subtle image movement, and release exactly at the end of measured travel.
- Improved muted text contrast, heading wrapping, and very small screen navigation and footer layout.
- Increased mobile form text size, marked invalid fields, focused errors, bounded input lengths, and clarified that the visitor sends the prepared inquiry.
- Added FAQ panel associations, live project counts, and reliable menu close behavior.
- Added a matching favicon, social metadata, security response headers, and a branded missing-page view.
- Replaced blanket audit-law and damage-free testing claims with qualified descriptions.
- Updated the affected PostCSS dependency and added reproducible lint, type, production-build, and browser QA commands.

## Limits of this verification

Tests used Chromium with resized viewports, rather than physical phones, Safari,
or Firefox. Automated accessibility scans do not establish complete accessibility
conformance. WhatsApp and email handoff URLs were inspected; no message was sent,
and delivery or the visitor's app configuration was not tested. Google Maps
requests returned HTTP 200 in a separate local browser check; embedded map
availability depends on that external service.

The site's existing company credentials, project history, contact ownership, and
business claims were not independently verified. Deployment, a production domain,
and live-host behavior are outside this local QA pass. The website has no inquiry
storage or backend email delivery service.

## Reproduce

```bash
npm ci
npx playwright install chromium
npm run qa
```

QA serves the production build on port 3100 and preserves the development build
on port 3000. Open `playwright-report/index.html` for the latest browser report;
page screenshots are under `test-results/`.
