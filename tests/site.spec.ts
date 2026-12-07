import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/services', '/projects', '/about', '/contact'];

for (const route of routes) {
  test(`${route} renders cleanly and is accessible at desktop and mobile sizes`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{30}/);
    await expect(page).toHaveTitle(/Venture Civil/);
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${route} overflow at ${width}px`).toBe(true);
    }
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(results.violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) }))).toEqual([]);
    }
    // Scroll every image into view so lazy-loaded images are checked too.
    for (const img of await page.locator('main img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.screenshot({ path: testInfo.outputPath(`page-${width}.png`), fullPage: true });
    }
    expect(errors).toEqual([]);
  });
}

test('mobile navigation closes on Escape, outside click, same-page links, and route changes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(page.locator('#main-navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.mouse.click(380, 800);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.locator('#main-navigation').getByRole('link', { name: 'Home', exact: true }).click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page.locator('#main-navigation').getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('every service dialog traps focus, restores focus, and prefills the inquiry', async ({ page }) => {
  await page.goto('/services');
  const cards = page.locator('.service-detail-card');
  await expect(cards).toHaveCount(8);
  for (const card of await cards.all()) {
    const trigger = card.getByRole('button', { name: 'View service details' });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.locator('h2')).toHaveText(await card.locator('h2').innerText());
    const close = dialog.getByRole('button', { name: 'Close service details' });
    await expect(close).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(dialog.getByRole('button', { name: 'Close', exact: true })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
  await cards.first().getByRole('button').click();
  await page.getByRole('dialog').getByRole('link').click();
  await expect(page).toHaveURL(/service=audit/);
  await expect(page.getByLabel('Service Required')).toHaveValue('audit');
  await expect(page.getByLabel('Message *', { exact: true })).toHaveValue(/Structural Audit/);
});

test('project filters show the correct results and accessible selection', async ({ page }) => {
  await page.goto('/projects');
  for (const [label, count] of [['Structural Audit', 2], ['Industrial Sheds', 2], ['RCC Design', 1], ['Strengthening & Retrofit', 1], ['All Projects', 6]] as const) {
    const filter = page.getByRole('button', { name: label, exact: true });
    await filter.click();
    await expect(filter).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.p-card')).toHaveCount(count);
    await expect(page.getByRole('status')).toHaveText(`Showing ${count} of 6 projects`);
  }
});

test('FAQ answers toggle with keyboard and identify their panels', async ({ page }) => {
  await page.goto('/');
  const buttons = page.locator('.faq-q');
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'true');
  await buttons.nth(1).focus();
  await page.keyboard.press('Enter');
  await expect(buttons.first()).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#faq-answer-1')).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page.locator('#faq-answer-1')).toBeHidden();
});

test('inquiry rejects invalid input and prepares WhatsApp and email messages without sending', async ({ page }) => {
  await page.goto('/contact?sector=Residential');
  await expect(page.getByLabel('Message *', { exact: true })).toHaveValue(/Residential/);
  const submit = page.getByRole('button', { name: 'Send via WhatsApp' });
  await submit.click();
  await expect(page.getByLabel('Name *', { exact: true })).toBeFocused();
  await page.getByLabel('Name *', { exact: true }).fill('QA & Review');
  await page.getByLabel('Phone Number *').fill('not a phone');
  await page.getByRole('button', { name: 'Send via Email' }).click();
  await expect(page.locator('#inquiry-error')).toContainText('valid phone number');
  await expect(page.getByLabel('Phone Number *')).toBeFocused();
  await page.getByLabel('Phone Number *').fill('+91 98765 43210');
  await page.getByLabel('Message *', { exact: true }).fill(' ');
  await submit.click();
  await expect(page.locator('#inquiry-error')).toContainText('about your project');
  await page.getByLabel('Message *', { exact: true }).fill('Audit a 20-year-old building & assess repairs.');
  await page.getByLabel('Service Required').selectOption('audit');
  await page.evaluate(() => {
    window.open = ((url: string | URL | undefined) => {
      (window as Window & { qaOpenedURL?: string }).qaOpenedURL = String(url);
      return null;
    }) as typeof window.open;
  });
  await submit.click();
  const url = new URL(await page.evaluate(() => (window as Window & { qaOpenedURL?: string }).qaOpenedURL ?? ''));
  expect(url.hostname).toBe('wa.me');
  expect(url.pathname).toBe('/919834688004');
  expect(url.searchParams.get('text')).toContain('Name: QA & Review');
  expect(url.searchParams.get('text')).toContain('Service: Structural Audit');
  await expect(page.getByRole('status')).toContainText('review and send');
  await page.getByLabel('Name *', { exact: true }).fill('QA Review');
  await expect(page.getByRole('status')).toHaveCount(0);
  // Block the mail handoff and inspect the URI, leaving the user's apps untouched.
  const navigation = await page.context().newCDPSession(page);
  await navigation.send('Page.enable');
  const mailto = new Promise<string>(resolve => navigation.on('Page.frameRequestedNavigation', event => {
    if (event.url.startsWith('mailto:')) resolve(event.url);
  }));
  await page.getByRole('button', { name: 'Send via Email' }).click();
  await expect(page.getByRole('status')).toContainText('email app');
  const emailURL = new URL(await mailto);
  expect(emailURL.pathname).toBe('venturecivilservices@gmail.com');
  expect(emailURL.searchParams.get('subject')).toContain('Structural Audit');
  expect(emailURL.searchParams.get('body')).toContain('Name: QA Review');
});

test('local links, assets, PDF download, favicon, legacy URLs, and 404 work', async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator('a[href^="/"]').evaluateAll(els => els.map(el => el.getAttribute('href')!))) links.add(href);
  }
  for (const href of links) {
    const url = new URL(href, 'http://localhost:3100');
    expect((await request.get(url.pathname + url.search)).status(), href).toBe(200);
    if (url.hash) {
      await page.goto(href);
      await expect(page.locator(url.hash)).toHaveCount(1);
    }
  }
  const pdf = await request.get('/samples/venture-sample-structural-audit-report.pdf');
  expect(pdf.headers()['content-type']).toContain('application/pdf');
  expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  expect((await request.get('/icon.svg')).status()).toBe(200);
  for (const [oldURL, newURL] of [['/index.html', '/'], ...routes.slice(1).map(route => [`${route}.html`, route])]) {
    const legacy = await request.get(oldURL, { maxRedirects: 0 });
    expect(legacy.status()).toBe(308);
    expect(legacy.headers().location).toBe(newURL);
  }
  const missing = await page.goto('/page-that-does-not-exist');
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Back to home' })).toBeVisible();
});

test('responsive preview switches devices and pages', async ({ page }) => {
  await page.goto('/preview.html');
  await page.getByRole('button', { name: 'Mobile', exact: true }).click();
  await expect(page.locator('#dimensions')).toContainText('390 × 844');
  await page.getByLabel('Page', { exact: true }).selectOption('/services');
  await expect(page.frameLocator('#website').locator('h1')).toContainText('Considered solutions.');
  await expect(page.locator('#open')).toHaveAttribute('href', '/services');
});

test('project reel pins with GSAP during wheel scrolling, finishes the last card, then releases and reverses without a bottom scrollbar', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const reel = page.locator('.project-reel');
  const track = page.locator('.project-reel-track');
  const pane = page.locator('.project-reel-pane');
  await expect(reel).toHaveAttribute('data-pinned', 'true');
  await expect(reel.locator('.p-card')).toHaveCount(6);
  await expect(page.locator('.project-reel-footer')).toHaveCount(0);
  await expect(page.locator('.project-reel-progress')).toHaveCount(0);
  const metrics = await reel.evaluate(section => {
    const rail = section.querySelector('.project-reel-window')!;
    const track = section.querySelector('.project-reel-track')!;
    const navHeight = document.getElementById('navbar')!.offsetHeight;
    return {
      start: section.getBoundingClientRect().top + scrollY - navHeight,
      distance: track.scrollWidth - rail.clientWidth,
      navHeight,
      padRight: parseFloat(getComputedStyle(track).paddingRight),
    };
  });
  const getTrackShift = () => track.evaluate(el => Math.abs(new DOMMatrix(getComputedStyle(el).transform).m41));
  await page.evaluate(start => scrollTo({ top: start, behavior: 'instant' }), metrics.start);
  await expect.poll(() => pane.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(metrics.navHeight);
  await page.mouse.move(650, 500);
  await page.mouse.wheel(0, 600);
  await expect.poll(getTrackShift).toBeGreaterThan(250);
  await expect.poll(() => pane.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(metrics.navHeight);
  await page.evaluate(end => scrollTo({ top: end, behavior: 'instant' }), metrics.start + metrics.distance);
  await expect.poll(async () => Math.abs(metrics.distance - (await getTrackShift()))).toBeLessThan(4);
  const edges = await reel.evaluate(section => ({
    last: section.querySelector('.p-card:last-child')!.getBoundingClientRect().right,
    window: section.querySelector('.project-reel-window')!.getBoundingClientRect().right,
  }));
  expect(Math.abs((edges.window - metrics.padRight) - edges.last)).toBeLessThan(4);
  await expect.poll(() => pane.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(metrics.navHeight);
  await page.mouse.wheel(0, 400);
  await expect.poll(() => pane.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeLessThan(metrics.navHeight - 100);
  await page.evaluate(middle => scrollTo({ top: middle, behavior: 'instant' }), metrics.start + metrics.distance / 2);
  await expect.poll(async () => Math.abs((await getTrackShift()) - metrics.distance / 2)).toBeLessThan(4);
  await expect.poll(() => pane.evaluate(el => Math.round(el.getBoundingClientRect().top))).toBe(metrics.navHeight);
  await page.locator('#navbar').getByRole('link', { name: 'Services', exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(reel).toHaveCount(0);
});

test('project reel supports keyboard navigation and arrow controls', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const rail = page.getByRole('region', { name: 'Project gallery', exact: true });
  const track = page.locator('.project-reel-track');
  const getTrackShift = () => track.evaluate(el => Math.abs(new DOMMatrix(getComputedStyle(el).transform).m41));
  const maxTravel = await track.evaluate(el => el.scrollWidth - el.parentElement!.clientWidth);
  await rail.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(getTrackShift).toBeGreaterThan(350);
  await page.keyboard.press('End');
  await expect.poll(async () => Math.abs(maxTravel - (await getTrackShift()))).toBeLessThan(4);
  await page.keyboard.press('Home');
  await expect.poll(getTrackShift).toBeLessThan(4);
  await page.getByRole('button', { name: 'Next projects', exact: true }).click();
  await expect.poll(getTrackShift).toBeGreaterThan(350);
  await page.getByRole('button', { name: 'Previous projects', exact: true }).click();
  await expect.poll(getTrackShift).toBeLessThan(4);
});

test('project reel stays native and unpinned on mobile, short screens, and reduced motion', async ({ page }) => {
  for (const settings of [
    { width: 390, height: 844, reduced: false },
    { width: 1440, height: 600, reduced: false },
    { width: 1440, height: 900, reduced: true },
  ]) {
    await page.setViewportSize({ width: settings.width, height: settings.height });
    await page.emulateMedia({ reducedMotion: settings.reduced ? 'reduce' : 'no-preference' });
    await page.goto('/');
    const reel = page.locator('.project-reel');
    const rail = page.locator('.project-reel-window');
    await expect(reel).toHaveAttribute('data-pinned', 'false');
    await page.getByRole('button', { name: 'Next projects', exact: true }).click();
    await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(100);
    await rail.focus();
    await page.keyboard.press('End');
    await expect.poll(() => rail.evaluate(el => el.scrollWidth - el.clientWidth - el.scrollLeft)).toBeLessThan(4);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});
