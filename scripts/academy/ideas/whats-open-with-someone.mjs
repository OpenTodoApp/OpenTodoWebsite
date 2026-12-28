// Idea "Remember what is open with someone": a person's page in People with tasks in
// Waiting on, To talk about and To do, and their details beside them. People is off by
// default (docs/people): the seed turns it on. Example people and data only.
// Waiting on counts days from when the task was linked: the browser keeps server time.
export const clock = 'server';
const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
let sofia;

export async function seed(api) {
  const ts = Date.now();
  const circle = `c-friends-${ts}`;
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `academy-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    op('circle', circle, 'name', 'Close friends'), op('circle', circle, 'color', '#14b8a6'), op('circle', circle, 'every', 14), op('circle', circle, 'created_at', ts),
  ] });
  ({ id: sofia } = await api('POST', '/api/v1/people', {
    name: 'Sofia Berg', nickname: 'Sofia', circle_ids: [circle], heard_on: day(-5), lives_in: 'Gothenburg', timezone: 'Europe/Stockholm',
    dates: [{ kind: 'birthday', label: '', date: `1991${day(20).slice(4)}` }],
  }));
  const jonas = await api('POST', '/api/v1/people', { name: 'Jonas Berg', circle_ids: [circle] }).then((p) => p.id);
  await api('PUT', `/api/v1/people/${sofia}/ties/${jonas}`, { kind: 'partner' });
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  for (const [title, group, due] of [
    ['Photos from the wedding', 'waiting'],
    ['Her drill, borrowed in March', 'waiting'],
    ['Ask about the cottage for the summer', 'talk'],
    ['Recommend the piano teacher', 'talk'],
    ['Have them over for dinner', 'about', day(12)],
  ]) {
    const t = await api('POST', '/api/v1/tasks', { title, project_id: home, ...(due && { due: { date: due } }) });
    await api('PUT', `/api/v1/people/${sofia}/tasks/${t.id}`, { group });
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people/${sofia}`);
  await page.getByText('Photos from the wedding').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('person-page', {
    alt: 'Sofia Berg\'s page in People: Waiting on, with the photos from the wedding and her drill; To talk about, with the cottage for the summer and the piano teacher; To do, with having them over for dinner. Beside it: last in touch five days ago, her circle Close friends, her partner Jonas, Gothenburg with the time there and her birthday.',
  });
}
