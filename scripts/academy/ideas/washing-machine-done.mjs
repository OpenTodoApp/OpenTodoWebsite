// Idea "A task when the washing machine finishes": the task Home Assistant's automation adds, in a
// Home project. Home Assistant cannot run here, so the task is created through the same REST API
// the integration uses, with the result the docs describe for "Hang the laundry today p2 #Home":
// in Home, due today, priority 2. Example data only.
let home;

export async function seed(api, { day }) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#0d9488' }));
  const task = (title, offset, extra = {}) => api('POST', '/api/v1/tasks', { title, project_id: home, due: { date: day(offset) }, ...extra });
  await task('Hang the laundry', 0, { priority: 2 });
  await task('Put the bins out', 1, { recurrence: 'every tuesday' });
  await task('Descale the kettle', 3);
  await task('Change the bed sheets', 5, { recurrence: 'every 2 weeks' });
  await task('Clean the washing machine filter', 12, { recurrence: 'every month' });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Clean the washing machine filter').waitFor();
  await page.waitForTimeout(600);
  await shot('laundry', {
    alt: 'The Home project in OpenTodo with Hang the laundry at the top, due today with priority 2, above Put the bins out, Descale the kettle, Change the bed sheets and Clean the washing machine filter.',
    clip: { x: 268, y: 0, width: 1012, height: 460 },
  });
}
