// Idea "Hear from your friends before too long has passed": People's Orbit, with three
// circles and their rhythms, and ties drawn between people. Example people and data only.
// Orbit places people by days since you heard from them: the browser keeps server time.
export const clock = 'server';
const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

export async function seed(api) {
  const ts = Date.now();
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `academy-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  const c = { family: `c-family-${ts}`, close: `c-close-${ts}`, old: `c-old-${ts}` };
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    ...[[c.family, 'Family', '#f97316', 7, 0], [c.close, 'Close friends', '#14b8a6', 14, 1], [c.old, 'Old friends', '#8b5cf6', 90, 2]]
      .flatMap(([id, name, color, every, position]) => [op('circle', id, 'name', name), op('circle', id, 'color', color), op('circle', id, 'every', every), op('circle', id, 'position', position), op('circle', id, 'created_at', ts)]),
  ] });
  const ids = {};
  for (const [name, circle, ago] of [
    ['Dad', c.family, 2], ['Nora Berg', c.family, 9], ['Elias Berg', c.family, 4],
    ['Sofia Lund', c.close, 5], ['Jonas Lund', c.close, 11], ['Kenji Mori', c.close, 26], ['Amara Diallo', c.close, 3],
    ['Lena Fischer', c.old, 150], ['Paulo Reis', c.old, 50], ['Hanna Koski', c.old, 75],
  ]) ids[name] = (await api('POST', '/api/v1/people', { name, circle_ids: [circle], heard_on: day(-ago) })).id;
  for (const [a, b, kind] of [['Sofia Lund', 'Jonas Lund', 'partner'], ['Nora Berg', 'Elias Berg', 'sibling'], ['Lena Fischer', 'Paulo Reis', 'colleague']]) {
    await api('PUT', `/api/v1/people/${ids[a]}/ties/${ids[b]}`, { kind });
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people`);
  await page.getByRole('radio', { name: 'Orbit' }).or(page.getByRole('button', { name: 'Orbit', exact: true })).first().click();
  await page.locator('[data-orbit-person]').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('orbit', {
    alt: 'Orbit in People: ten faces on rings around you, family on the inner ring, close friends further out and old friends on the outer ring, with lines for ties. Beside it, under Furthest away, Kenji Mori comes first, four weeks since you heard from him on a two-week rhythm.',
  });
}
