# Venture Civil and Consultancy Services

Next.js App Router website for Venture Civil and Consultancy Services (Structural Audit, NDT Testing, Structural Design, Retrofitting & CAD Detailing).

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For an interactive desktop, tablet, and mobile preview, open
`http://localhost:3000/preview.html`. The preview includes all five pages and
keeps navigation, project filters, service dialogs, and inquiry forms interactive.

## Production Build

```bash
npm run build
npm run start
```

## Quality assurance

```bash
npx playwright install chromium
npm run qa
```

The QA command runs ESLint, TypeScript, an optimized production build, 15 browser
tests, and the dependency audit. QA builds use `.next-qa` and serve on port 3100,
so the development server on port 3000 can keep running. The normal production
build uses `.next`.

Browser checks cover all five pages at 320, 390, 768, 1024, and 1440 px; desktop
and mobile accessibility scans; mobile navigation; all eight service dialogs;
project filters; FAQ keyboard controls; inquiry validation and message handoffs;
local links, images, and sample PDF; legacy URL redirects; the 404 page; and the
responsive preview. The homepage project reel is checked for pinning, wheel progress,
final-card alignment, vertical release, reverse scrolling, keyboard controls, and
mobile, short-screen, and reduced-motion fallbacks. Tests inspect prepared WhatsApp and email messages without
sending an inquiry.

Run `npx playwright show-report` to inspect results. Screenshots are saved in
`test-results/`. See [QA results](docs/qa-results.md) for the verified scope and
remaining external checks.

The inquiry form prepares messages in WhatsApp or the visitor's email app.
The visitor must review and send the message there; the website does not store
inquiries or deliver email through a backend.
