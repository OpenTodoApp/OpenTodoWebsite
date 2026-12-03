// site-hubs "Home page length": every home page has the five parts and stays within five phone
// screens (844 px each) at 390 px wide.
import { expect, test } from './fixtures';

for (const lang of ['', 'de/', 'fr/', 'it/', 'es/', 'pt/', 'zh/', 'nl/']) {
  test(`/${lang}: five parts, at most five phone screens`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${lang}`);
    await expect(page.locator('[data-home-part]')).toHaveCount(5);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(height, `/${lang} is ${height} px tall`).toBeLessThanOrEqual(4220);
  });
}
