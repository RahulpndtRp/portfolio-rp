import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const WORK_SLUGS = [
  'legacy-modernization-agentic-platform',
  'devops-self-healing-ai',
  'avatar-conversational-advisor',
  'insurance-pdf-autofill',
];
const NAV = ['Work', 'Experience', 'Contact'];
const RESUME_URL = '/Rahul_Pandey_Resume.pdf';
const RESUME_NAME = 'Rahul_Pandey_Resume.pdf';
const DISPOSITION = `attachment; filename="${RESUME_NAME}"`;

/** Presses Tab until `selector` holds focus (fails after `max` presses). */
async function tabTo(page: Page, selector: string, max = 200) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate((s) => document.activeElement?.matches(s) ?? false, selector)) return;
  }
  throw new Error(`Tab never reached ${selector}`);
}

/**
 * Every contact test routes ALL Formspree traffic: no real submission ever leaves the test run.
 * Returns the request bodies the form tried to send.
 */
async function stubFormspree(page: Page, status: number) {
  const bodies: Record<string, unknown>[] = [];
  await page.route('https://formspree.io/**', (route) => {
    bodies.push(route.request().postDataJSON());
    return route.fulfill({ status, contentType: 'application/json', body: status < 300 ? '{"ok":true}' : '{}' });
  });
  return bodies;
}

async function fillContact(page: Page, message: string) {
  await page.getByLabel('Name', { exact: true }).fill('E2E Test');
  await page.getByLabel('Email', { exact: true }).fill('e2e@example.com');
  await page.getByLabel('Message', { exact: true }).fill(message);
  await page.getByRole('button', { name: 'Send message' }).click();
}

// Safety net for every test: no request ever reaches the real Formspree endpoint. Tests that exercise the
// form add their own page.route (stubFormspree), which takes precedence over this one.
test.beforeEach(async ({ page }) => {
  await page.route('https://formspree.io/**', (route) => route.fulfill({ status: 500, contentType: 'application/json', body: '{}' }));
});

test('home renders', async ({ page }) => {
  const res = await page.goto('/');
  expect(res?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Rahul Pandey/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Full stack of AI.');
  await expect(page.locator('h1')).toHaveCount(1);
});

test('first screen: years, employer and both wins', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('#top')).toContainText(/Data Scientist @ Accenture · 5\+ years/i);
  for (const win of ['NVIDIA AI NIM 2024', 'India GSI Open 2025']) {
    await expect(page.locator('#impact').getByText(win)).toBeInViewport();
  }
});

test('resume links', async ({ page, request }) => {
  await page.goto('/');
  const links = page.locator(`a[href="${RESUME_URL}"]`);
  expect(await links.count()).toBeGreaterThanOrEqual(3); // header, hero, skills note, contact, footer
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('download', RESUME_NAME);
  }
  // Old links keep working and save under the same name.
  for (const url of [RESUME_URL, '/resume.pdf']) {
    const res = await request.get(url);
    expect(res.status(), url).toBe(200);
    expect(res.headers()['content-type'], url).toContain('application/pdf');
    expect(res.headers()['content-disposition'], url).toBe(DISPOSITION);
  }
});

test('nav links', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav.getByRole('link')).toHaveText(NAV);
  for (const label of ['Work', 'Contact']) {
    const link = nav.getByRole('link', { name: label, exact: true });
    const id = (await link.getAttribute('href'))!.split('#')[1];
    await link.click();
    await expect(page.locator(`#${id}`)).toBeInViewport();
    await expect(page.locator(`#${id} h2`).first()).toBeInViewport();
  }
  await nav.getByRole('link', { name: 'Experience', exact: true }).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Experience' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'page');
});

test('experience page', async ({ page }) => {
  const res = await page.goto('/experience');
  expect(res?.status()).toBe(200);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1, name: 'Experience' })).toBeVisible();
  for (const id of ['video-ready-revamp', 'tata-play-ott-support-pod', 'certifications', 'education']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});

test('experience: anchor jumps land on the project, below the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/experience#avatar-conversational-advisor');
  const tile = page.locator('#avatar-conversational-advisor');
  await expect(tile).toBeInViewport();
  const top = await tile.evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(72); // not hidden under the 72px header
  // The desktop page nav jumps too.
  await page.getByRole('navigation', { name: 'On this page' }).getByRole('link', { name: 'Tata Play OTT Support POD' }).click();
  await expect(page).toHaveURL(/#tata-play-ott-support-pod$/);
  await expect(page.locator('#tata-play-ott-support-pod h3')).toBeInViewport();
});

test('experience: "All N points" toggles by keyboard', async ({ page }) => {
  await page.goto('/experience');
  const details = page.locator('#legacy-modernization-agentic-platform details');
  const hidden = details.getByText('Designed Aurora PostgreSQL-based structured knowledge systems', { exact: false });
  await expect(hidden).toBeHidden();
  const summary = details.locator('summary');
  await expect(summary).toHaveAccessibleName('All 8 points');
  await summary.focus();
  await expect(summary).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(details).toHaveJSProperty('open', true);
  await expect(hidden).toBeVisible();
  await expect(summary).toHaveAccessibleName('Fewer points');
  await page.keyboard.press('Space');
  await expect(details).toHaveJSProperty('open', false);
  await expect(hidden).toBeHidden();
});

test('case study links to the full experience entry', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work/devops-self-healing-ai');
  await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: 'Full experience' }).click();
  await expect(page).toHaveURL(/\/experience#devops-self-healing-ai$/);
  await expect(page.locator('#devops-self-healing-ai')).toBeInViewport();
});

test('share image and icons', async ({ request }) => {
  for (const path of ['/opengraph-image', '/icon', '/apple-icon']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()['content-type'], path).toBe('image/png');
  }
});

test('work pages', async ({ page }) => {
  for (const slug of WORK_SLUGS) {
    const res = await page.goto(`/work/${slug}`);
    expect(res?.status(), slug).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).not.toBeEmpty();
  }
});

test('unknown work slug is 404', async ({ page }) => {
  const res = await page.goto('/work/foo');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
  const main = page.locator('main');
  await expect(main.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  await expect(main.getByRole('link', { name: 'Download résumé' })).toHaveAttribute('download', RESUME_NAME);
});

test('keyboard: mobile menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  const panel = page.locator('#mobile-nav');
  await expect(panel).toBeHidden();

  await tabTo(page, 'button[aria-controls="mobile-nav"]');
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('link')).toHaveText(NAV);

  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});

test('mobile header controls', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const header = page.locator('header');
  await expect(header.getByRole('link', { name: 'Rahul Pandey' })).toBeVisible();
  const resume = header.getByRole('link', { name: 'Download Résumé' });
  await expect(resume).toBeVisible();
  await expect(resume).toHaveAttribute('download', RESUME_NAME);
  await expect(header.getByRole('button', { name: 'Menu' })).toBeVisible();
});

test('keyboard: proof row focus ring and navigation', async ({ page }) => {
  await page.goto('/');
  const slug = WORK_SLUGS[0];
  const row = page.locator(`#work a[href="/work/${slug}"]`);
  await tabTo(page, `#work a[href="/work/${slug}"]`);
  await expect(row).toHaveCSS('outline-style', 'solid');
  await expect(row).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`/work/${slug}$`));
});

test('proof rows without a case study open their project on /experience', async ({ page }) => {
  await page.goto('/');
  await page.locator('#work a[href="/experience#tata-play-ott-support-pod"]').click();
  await expect(page).toHaveURL(/\/experience#tata-play-ott-support-pod$/);
  await expect(page.locator('#tata-play-ott-support-pod')).toBeInViewport();
});

test('contact: failure state', async ({ page }) => {
  const bodies = await stubFormspree(page, 500);
  await page.goto('/#contact');
  const message = 'Hello, this is an automated e2e test message.';
  await fillContact(page, message);

  await expect(page.getByText('Message not sent.')).toBeVisible();
  const fallback = page.getByRole('link', { name: 'Email me instead' });
  await expect(fallback).toBeVisible();
  await expect(fallback).toHaveAttribute('href', /^mailto:/);
  await expect(fallback).not.toHaveAttribute('target', /.*/);
  await expect(page.getByLabel('Message', { exact: true })).toHaveValue(message);
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ name: 'E2E Test', email: 'e2e@example.com', message, _gotcha: '' });
});

test('contact: success state', async ({ page }) => {
  await stubFormspree(page, 200);
  await page.goto('/#contact');
  await fillContact(page, 'Hello, this is an automated e2e test message.');
  await expect(page.getByText('your message was sent')).toBeVisible();
  await expect(page.getByLabel('Message', { exact: true })).toHaveValue('');
});

test('no horizontal overflow at 360', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ['/', '/experience', ...WORK_SLUGS.map((s) => `/work/${s}`), '/work/foo']) {
    await page.goto(path);
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width, path).toBeLessThanOrEqual(360);
  }
});

test('no horizontal overflow at 1920', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(width).toBeLessThanOrEqual(1920);
});

for (const path of ['/', '/experience', `/work/${WORK_SLUGS[0]}`, `/work/${WORK_SLUGS[1]}`, '/work/foo']) {
  test(`axe: ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(
      blocking.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}

// With motion allowed (most visitors), the scroll-linked reveal can rest mid-animation; text must still pass contrast.
test.describe('motion allowed', () => {
  test.use({ reducedMotion: 'no-preference' });
  for (const path of ['/', '/experience', ...WORK_SLUGS.map((s) => `/work/${s}`)]) {
    test(`contrast with the scroll reveal: ${path}`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze();
      expect(results.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([]);
    });
  }
});
