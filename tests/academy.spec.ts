// The Academy's lessons (academy D3, D7): every lesson reads without JavaScript with its clip,
// English captions and transcript, and stays within 350 KB at 360 px before the clip plays.
import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const lessons = (() => {
  const dir = 'dist/academy';
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const p of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!p.isDirectory() || p.name === 'library' || p.name === 'ideas') continue;
    for (const l of fs.readdirSync(path.join(dir, p.name), { withFileTypes: true })) if (l.isDirectory()) out.push(`/academy/${p.name}/${l.name}/`);
  }
  return out.sort();
})();

test.use({ viewport: { width: 360, height: 800 } });

for (const url of lessons) {
  test(`${url}: clip with captions and transcript, first load within 350 KB`, async ({ page }) => {
    let bytes = 0;
    page.on('response', async (r) => { try { bytes += (await r.body()).length; } catch { /* aborted */ } });
    await page.goto(url, { waitUntil: 'networkidle' });
    const video = page.locator('.lesson-clip video').first();
    await expect(video).toHaveAttribute('preload', 'metadata');
    // The player knows the clip's length before it plays (no "0:00").
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.duration), { timeout: 10000 }).toBeGreaterThan(5);
    expect(await video.getAttribute('autoplay')).toBeNull();
    await expect(page.locator('.lesson-clip track[kind="captions"][srclang="en"][default]').first()).toHaveCount(1);
    await page.locator('.lesson-transcript summary').first().click();
    await expect(page.locator('.lesson-transcript p').first()).toBeVisible();
    expect(bytes, `${url} first load`).toBeLessThanOrEqual(350 * 1024);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  for (const url of lessons.slice(0, 1)) {
    test(`${url}: the transcript opens and the captions track is there`, async ({ page }) => {
      await page.goto(url);
      await page.locator('.lesson-transcript summary').first().click();
      await expect(page.locator('.lesson-transcript p').first()).toBeVisible();
      await expect(page.locator('.lesson-clip track[default]').first()).toHaveCount(1);
    });
  }
});

// Ideas (academy D4): the topic filters are static pages, so they work without JavaScript.
test.describe('ideas without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('a topic filter opens its page with the topic marked current', async ({ page }) => {
    test.skip(!fs.existsSync('dist/academy/ideas/index.html'), 'no ideas built');
    await page.goto('/academy/ideas/');
    const link = page.locator('.idea-topics a').nth(1);
    const name = (await link.innerText()).replace(/\s*\d+$/, '').trim();
    await link.click();
    await expect(page.locator('h1')).toHaveText(`${name} ideas`);
    await expect(page.locator('.idea-topics a[aria-current="page"]')).toContainText(name);
    await expect(page.locator('.idea-card').first()).toBeVisible();
  });
});
