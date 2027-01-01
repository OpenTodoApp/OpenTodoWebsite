// The pictures of "OpenTodo 1.33": a person's page with what you lent and borrowed, the
// Appearance settings with their sample tasks, and a project with its notes under the tasks.
// Example people and data only.
//
//   ./opentodo (1.33.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.33.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-33-0

const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
const yearly = (n, year) => `${year}${day(n).slice(4)}`;
let marco, project;

export async function seed(api) {
  const ts = Date.now();
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `post-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  // People is off by default (docs/people): turn it on, with one circle.
  const close = `c-close-${ts}`;
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    op('circle', close, 'name', 'Close friends'), op('circle', close, 'color', '#14b8a6'), op('circle', close, 'every', 14), op('circle', close, 'position', 0), op('circle', close, 'created_at', ts),
  ] });

  const person = (body) => api('POST', '/api/v1/people', body).then((p) => p.id);
  marco = await person({
    name: 'Marco Rossi', nickname: 'Marco', circle_ids: [close], heard_on: day(-5),
    lives_in: 'Lisbon', timezone: 'Europe/Lisbon',
    dates: [{ kind: 'birthday', label: '', date: yearly(9, 1988) }],
    gifts: 'A good hand-drill for the new flat.',
  });
  const giulia = await person({ name: 'Giulia Rossi', circle_ids: [close], heard_on: day(-6), lives_in: 'Lisbon', timezone: 'Europe/Lisbon' });
  await api('PUT', `/api/v1/people/${marco}/ties/${giulia}`, { kind: 'partner' });

  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  for (const [title, group, due] of [
    ['Bosch drill', 'lent', day(4)],
    ['The Overstory', 'borrowed', day(20)],
    ['Quote for the new boiler', 'waiting'],
    ['Ask about the summer house in August', 'talk'],
  ]) {
    const t = await api('POST', '/api/v1/tasks', { title, project_id: home, ...(due && { due: { date: due } }) });
    await api('PUT', `/api/v1/people/${marco}/tasks/${t.id}`, { group });
  }

  // A project with its notes listed after its tasks.
  ({ id: project } = await api('POST', '/api/v1/projects', { name: 'Kitchen', color: '#f97316' }));
  for (const title of ['Measure the wall for shelves', 'Ask the fitters about a socket', 'Order the oak boards']) await api('POST', '/api/v1/tasks', { title, project_id: project });
  await api('POST', '/api/v1/notes', { title: 'Shelf ideas', description: 'Open shelves instead of top cupboards, so the window gets the whole wall.', project_id: project });
  await api('POST', '/api/v1/notes', { title: 'Fitters', description: 'Ana from Casa Lima, 0912 334 556. Free on Thursdays.', project_id: project });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people/${marco}`);
  await page.getByText('Bosch drill').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('lent', {
    alt: 'Marco Rossi\'s page: what you wait on him for and what to talk about, then under Lent the Bosch drill with the day it is due back and under Borrowed The Overstory. Beside it, every two weeks with In touch today and Pause, his birthday in nine days with its alarm clock, gift ideas, Lisbon with the time there, his circle and his partner Giulia.',
  });

  await page.goto(`${base}/settings/appearance`);
  await page.getByRole('heading', { name: 'Appearance', level: 1 }).waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('appearance', {
    alt: 'Settings, Appearance: two sample tasks at the top of the page, then the choices for light or dark and the colour theme, which change the samples as you pick.',
  });

  await page.goto(`${base}/project/${project}`);
  await page.getByText('Shelf ideas').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('project-notes', {
    alt: 'The Kitchen project: three tasks, and under them its notes, Shelf ideas and Fitters, each with the start of its text.',
  });
}
