// The pictures of "OpenTodo 1.32": a person's page in People (waiting on, to talk about,
// to do) and a project with a task closed as Won't do. Example people and data only.
//
//   ./opentodo (1.32.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.32.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-32-0

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
let marco, project;

export async function seed(api) {
  // People is off by default for every account (docs/people): turn it on.
  const ts = Date.now();
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    { id: `post-people-${ts}`, entity: 'user_prefs', entityId: 'me', field: 'people', value: 'on', ts, device: 'recorder' },
  ] });
  ({ id: marco } = await api('POST', '/api/v1/people', { name: 'Marco Rossi', nickname: 'Marco' }));
  await api('POST', '/api/v1/people', { name: 'Ana Lima' });
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  for (const [title, group, due] of [
    ['Quote for the new boiler', 'waiting'],
    ['Return the ladder', 'waiting'],
    ['Ask about the summer house in August', 'talk'],
    ['Recommend the plumber', 'talk'],
    ['Birthday present for his daughter', 'about', day(9)],
  ]) {
    const t = await api('POST', '/api/v1/tasks', { title, project_id: home, ...(due && { due: { date: due } }) });
    await api('PUT', `/api/v1/people/${marco}/tasks/${t.id}`, { group });
  }

  // A project with one task closed as Won't do among the completed ones.
  ({ id: project } = await api('POST', '/api/v1/projects', { name: 'Garden', color: '#22c55e' }));
  for (const title of ['Order the seeds', 'Fix the gate', 'Plant the tulip bulbs']) await api('POST', '/api/v1/tasks', { title, project_id: project });
  const done = await api('POST', '/api/v1/tasks', { title: 'Rake the leaves', project_id: project });
  await api('PATCH', `/api/v1/tasks/${done.id}`, { completed_at: Date.now() });
  const wont = await api('POST', '/api/v1/tasks', { title: 'Build a pond', project_id: project });
  // Won't do is a completion marked skipped (docs/wont-do, as complete_tasks with wont_do writes it).
  await api('PATCH', `/api/v1/tasks/${wont.id}`, { completed_at: Date.now(), skipped: true });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people/${marco}`);
  await page.getByText('Quote for the new boiler').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('people', {
    alt: 'Marco Rossi\'s page in People: Waiting on, with the quote for the new boiler and the ladder; To talk about, with the summer house in August and the plumber; and To do, with a birthday present for his daughter.',
  });

  await page.goto(`${base}/project/${project}`);
  await page.getByText('Order the seeds').first().waitFor();
  const group = page.locator('[data-completed-group] button[aria-expanded="false"]').first();
  if (await group.isVisible()) await group.click();
  await page.getByText('Build a pond').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('wont-do', {
    alt: 'The Garden project: three open tasks, then the Completed group with Build a pond drawn faint with a dash, closed as Won\'t do, and Rake the leaves ticked.',
  });
}
