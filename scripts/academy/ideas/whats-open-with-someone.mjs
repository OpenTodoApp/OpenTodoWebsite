// Idea "Remember what is open with someone": a person's page in People with tasks in
// Waiting on, To talk about and To do. People is off by default (docs/people): the seed
// turns it on. Example people and data only.
// Waiting on counts days from when the task was linked: the browser keeps server time.
export const clock = 'server';
let sofia;

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

export async function seed(api) {
  const ts = Date.now();
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    { id: `academy-people-${ts}`, entity: 'user_prefs', entityId: 'me', field: 'people', value: 'on', ts, device: 'recorder' },
  ] });
  ({ id: sofia } = await api('POST', '/api/v1/people', { name: 'Sofia Berg', nickname: 'Sofia' }));
  await api('POST', '/api/v1/people', { name: 'Jonas Weber' });
  await api('POST', '/api/v1/people', { name: 'Leila Haddad' });
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  for (const [title, group, due] of [
    ['Photos from the wedding', 'waiting'],
    ['Her drill, borrowed in March', 'waiting'],
    ['Ask about the cottage for the summer', 'talk'],
    ['Recommend the piano teacher', 'talk'],
    ['Have her over for dinner', 'about', day(12)],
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
    alt: 'Sofia Berg\'s page in People: Waiting on, with the photos from the wedding and her drill; To talk about, with the cottage for the summer and the piano teacher; and To do, with having her over for dinner.',
  });
}
