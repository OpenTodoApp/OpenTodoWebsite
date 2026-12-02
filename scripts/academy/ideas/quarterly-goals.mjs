// Idea "Goals for the quarter, above every week's plan": objectives in the Plan, with the goal's
// tasks on the days below. Example data only.
import crypto from 'node:crypto';

/** Turns on account preferences the way the app does, as user_prefs ops through sync. */
async function prefs(api, values) {
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const ops = Object.entries(values).map(([field, value]) => ({ id: crypto.randomUUID(), entity: 'user_prefs', entityId: 'me', field, value, ts: ts++, device }));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function seed(api, { day }) {
  await prefs(api, { objectives: 'on' });
  // The clock's day, Monday 3 March 2031, is in 2031-Q1 and ISO week 2031-W10.
  await api('POST', '/api/v1/objectives', { title: 'Finish the garden shed', period: '2031-Q1' });
  await api('POST', '/api/v1/objectives', { title: 'Run 10 km without stopping', period: '2031-Q1' });
  await api('POST', '/api/v1/objectives', { title: 'Lay the shed base', period: '2031-W10' });
  const { id: shed } = await api('POST', '/api/v1/projects', { name: 'Garden shed', color: '#b45309' });
  const { id: running } = await api('POST', '/api/v1/projects', { name: 'Running', color: '#2563eb' });
  const task = (title, project_id, offset) => api('POST', '/api/v1/tasks', { title, project_id, due: { date: day(offset) } });
  await task('Measure the base', shed, 0);
  await task('Order the slabs and sand', shed, 1);
  await task('Level the ground', shed, 3);
  await task('Lay the base slabs', shed, 5);
  await task('Easy run, 5 km', running, 1);
  await task('Long run, 8 km', running, 6);
  await task('Order the timber', shed, 7);
  await task('Build the floor frame', shed, 12);
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/plan`);
  await page.getByText('Lay the shed base').waitFor();
  await page.getByText('Lay the base slabs').waitFor();
  await page.waitForTimeout(800);
  await shot('plan', {
    alt: 'The Plan in OpenTodo: an Objectives strip with two goals for Q1 2031, Finish the garden shed and Run 10 km without stopping, and Lay the shed base for this week, above the days from Monday 3 to Sunday 16 March, with the shed and running tasks placed on them.',
    clip: { x: 268, y: 0, width: 1012, height: 610 },
  });
}
