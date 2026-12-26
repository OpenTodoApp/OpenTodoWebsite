// Idea "A nudge each evening to close the day": the New habit panel, filled in with an evening
// reminder. Example data only.
import crypto from 'node:crypto';

export async function seed(api) {
  const device = `academy-seed:${crypto.randomUUID()}`;
  const op = { id: crypto.randomUUID(), entity: 'user_prefs', entityId: 'me', field: 'habits', value: 'on', ts: Date.now(), device };
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op], features: ['push_only'] });
}

export async function scenes({ page, shot, base }) {
  // Tall enough for the whole panel, from the title to Remind me.
  await page.setViewportSize({ width: 1280, height: 960 });
  await page.goto(`${base}/habits`);
  await page.locator('[data-new-habit]').first().click();
  await page.getByLabel('Title').fill('Close the day');
  await page.getByLabel('Minimum on hard days (tiny version)').fill('Move everything to tomorrow');
  await page.getByRole('radiogroup', { name: 'Part of the day' }).getByRole('radio', { name: 'Evening' }).click();
  const remind = page.locator('[data-habit-remind] input').first();
  await remind.fill('21:00');
  await remind.press('Tab');
  await page.getByLabel('Title').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await shot('close-the-day-habit', {
    alt: 'The New habit panel in OpenTodo: the title Close the day, Every day, the Evening part of the day, the tiny version Move everything to tomorrow, and Remind me at 21:00.',
    clip: { x: 400, y: 0, width: 880, height: 960 },
  });
}
