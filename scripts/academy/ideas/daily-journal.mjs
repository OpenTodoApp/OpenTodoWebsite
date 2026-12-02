// Idea "A journal in your daily notes": today's note from the built-in Daily template, written in. Example data only.
import crypto from 'node:crypto';

export async function seed(api) {
  // Daily notes is an account preference, written as the app writes it: a user_prefs op through sync.
  const device = `academy-seed:${crypto.randomUUID()}`;
  const op = { id: crypto.randomUUID(), entity: 'user_prefs', entityId: 'me', field: 'daily_notes', value: true, ts: Date.now(), device };
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op], features: ['push_only'] });
}

export async function scenes({ page, shot, base }) {
  // Today's note opens as a draft of the template; Enter starts editing it.
  await page.goto(`${base}/notes/day/2031-03-03`);
  await page.locator('.notes-editor').waitFor();
  await page.locator('.notes-editor').focus();
  await page.keyboard.press('Enter');
  const editor = page.locator('.ProseMirror');
  await editor.waitFor();
  await editor.locator('li p').first().click();
  await page.keyboard.type('Call Mum about Easter');
  await editor.locator('h2', { hasText: 'Notes' }).click();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Rain all morning, so the run waited until lunch. Finished the book Alex lent me; the ending was better than the middle.');
  await editor.locator('h2', { hasText: 'How it went' }).click();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await page.keyboard.type('Slow start, good evening. Tired but calm.');
  await page.waitForTimeout(800);
  await page.keyboard.press('Escape');
  await page.getByText('Tired but calm.').waitFor();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(1200);
  // The note pane only: the notes list beside it shows when each note last reached the server.
  await shot('journal', {
    alt: "Today's daily note in OpenTodo, Monday 03/03/2031: under Plan an open item, Call Mum about Easter; under Notes a few lines about the rain, a run at lunch and a finished book; under How it went, Slow start, good evening. Tired but calm.",
    clip: { x: 864, y: 0, width: 416, height: 370 },
  });
}
