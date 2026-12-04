// Docs in the site's layout (docs-in-site-layout): the shared header with Docs current, the tree as
// a sidebar and as the phone Docs menu, the search over the site's index, and contributor pages
// under /developers/docs/. Runs only when the site built the Docs (a bundle with docs-content/).
import { expect, test } from './fixtures';
import fs from 'node:fs';

const built = fs.existsSync('dist/docs/index.html') && !fs.existsSync('dist/docs/docs.css');
test.skip(!built, 'the pinned bundle ships the Docs as pages');

const HUBS = ['Features', 'Learn', 'Get OpenTodo', 'Hosting', 'Docs'];

test('a Docs page has the site header with Docs current, the sidebar, version and pager', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/docs/getting-started/');
  const nav = page.locator('.site-header .nav-desktop');
  for (const label of HUBS) await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Docs', exact: true })).toHaveAttribute('aria-current', 'page');
  const side = page.locator('nav.docs-side');
  await expect(side).toBeVisible();
  await expect(side.locator('a[aria-current="page"]')).toHaveAttribute('href', '/docs/getting-started/');
  await expect(side.getByText('Contributing', { exact: true })).toHaveCount(0);
  await expect(page.locator('.docs-version')).toHaveText(/^v\d+\.\d+\.\d+/);
  await expect(page.locator('.docs-meta .breadcrumb a').first()).toHaveAttribute('href', '/docs/');
  await expect(page.locator('.docs-pager a[rel="next"]')).toBeVisible();
  await expect(page.locator('.docs-menu')).toBeHidden();
  expect(await page.locator('link[href="/docs/docs.css"], script[src="/docs/docs.js"]').count()).toBe(0);
});

test.describe('on a phone without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 800 } });
  test('the Docs menu opens the tree, marks the page and leads to another page', async ({ page }) => {
    await page.goto('/docs/assistant-answers/');
    await expect(page.locator('nav.docs-side')).toBeHidden();
    await page.locator('details.docs-menu > summary').click();
    const menu = page.locator('details.docs-menu nav');
    await expect(menu.locator('a[aria-current="page"]')).toHaveAttribute('href', '/docs/assistant-answers/');
    await expect(menu.locator('.docs-search')).toBeHidden();
    await menu.locator('summary', { hasText: 'Self-host' }).click();
    await menu.getByRole('link', { name: 'Backups', exact: true }).click();
    await expect(page).toHaveURL(/\/docs\/backups\/$/);
    await expect(page.locator('main h1')).toHaveText('Backups');
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(wide, 'nothing scrolls sideways').toBe(false);
  });
});

test('the Docs search on a phone lists Docs pages from the site index, with no request off the site', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const offsite: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (u.hostname !== '127.0.0.1' && !u.hostname.startsWith('analytics.')) offsite.push(r.url()); });
  await page.goto('/docs/assistant-answers/');
  await page.locator('details.docs-menu > summary').click();
  const input = page.locator('details.docs-menu input[type="search"]');
  await input.fill('backup');
  const results = page.locator('details.docs-menu .docs-search-results a');
  await expect(results.first()).toBeVisible();
  expect(await results.evaluateAll((as) => as.map((a) => a.getAttribute('href')))).toContain('/docs/backups/');
  expect(offsite).toEqual([]);
});

test('a contributor page lives under /developers/docs/ with the Developers breadcrumb and Docs current', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/developers/docs/contributing/first-contribution/');
  await expect(page.locator('.site-header .nav-desktop a[aria-current="page"]')).toHaveText('Docs');
  await expect(page.locator('.docs-meta .breadcrumb a').first()).toHaveAttribute('href', '/developers/');
  await expect(page.locator('nav.docs-side').getByText('Contributing', { exact: true })).toBeVisible();
  await page.goto('/developers/');
  await expect(page.locator('#contribute a[href="/developers/docs/contributing/first-contribution/"]')).toBeVisible();
});
