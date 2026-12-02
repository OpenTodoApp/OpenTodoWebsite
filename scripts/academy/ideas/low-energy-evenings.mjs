// Idea "A list for low-energy evenings": tasks marked Low energy and a saved view of the ones you can do now.
// Example data only.
let view;

export async function seed(api, { day }) {
  const project = async (name, color) => (await api('POST', '/api/v1/projects', { name, color })).id;
  const work = await project('Work', '#2563eb');
  const home = await project('Home', '#16a34a');
  const task = (title, project_id, energy, estimate_minutes, offset) =>
    api('POST', '/api/v1/tasks', { title, project_id, energy, estimate_minutes, ...(offset !== undefined && { due: { date: day(offset) } }) });
  await task('File the receipts from the trip', work, 'low', 15);
  await task('Reply to the room booking email', work, 'low', 10, 0);
  await task('Tidy the shared drive folder', work, 'low', 20);
  await task('Order printer ink', home, 'low', 5, 1);
  await task('Sort the post on the hall table', home, 'low', 15);
  await task('Write the budget proposal', work, 'deep', 120, 2);
  await task('Plan the garden beds', home, 'medium', 45);
  ({ id: view } = await api('POST', '/api/v1/views', { name: 'Low energy', query: 'energy: low & available', pinned: true }));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/views/${view}`);
  await page.getByText('Sort the post on the hall table').waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(600);
  await shot('low-energy', { alt: 'The saved view Low energy, with the conditions Energy is Low and Available now: five tasks under Work and Home, such as Reply to the room booking email, each marked Low with a short estimate from 5 to 20 minutes.', clip: { x: 254, y: 0, width: 1026, height: 480 } });
}
