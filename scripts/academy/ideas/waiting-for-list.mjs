// Idea "Everything you're waiting on": a @waiting label on tasks across projects and a saved view of it. Example data only.
let view;

export async function seed(api, { day }) {
  const project = async (name, color) => (await api('POST', '/api/v1/projects', { name, color })).id;
  const work = await project('Work', '#2563eb');
  const home = await project('Home', '#16a34a');
  const { id: waiting } = await api('POST', '/api/v1/labels', { name: 'waiting' });
  const task = (title, project_id, offset, labels = [waiting]) => api('POST', '/api/v1/tasks', { title, project_id, due: { date: day(offset) }, labels });
  // The due date is the day to chase it up.
  await task('Priya: signed contract', work, 1);
  await task('Finance: approval for the new laptop', work, 3);
  await task('Tom: comments on the draft report', work, 0);
  await task('Landlord: date for the boiler repair', home, 2);
  await task('Refund for the returned shoes', home, 6);
  await task('Prepare the quarterly review', work, 2, []);
  await task('Book the dentist', home, 4, []);
  ({ id: view } = await api('POST', '/api/v1/views', { name: 'Waiting for', query: '@waiting', pinned: true }));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/views/${view}`);
  await page.getByText('Refund for the returned shoes').waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(600);
  await shot('waiting', {
    alt: 'The saved view Waiting for, with the condition Label is waiting: five tasks grouped under Work and Home, such as Priya: signed contract, each with the waiting label and the day to chase it up.',
    clip: { x: 254, y: 0, width: 1026, height: 390 },
  });
}
