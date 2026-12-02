// Idea "Plants watered on their own rhythm": a Plants project with a rule per plant. Example data only.
let plants;

export async function seed(api, { day }) {
  ({ id: plants } = await api('POST', '/api/v1/projects', { name: 'Plants', color: '#16a34a' }));
  const plant = (title, offset, recurrence) => api('POST', '/api/v1/tasks', { title, project_id: plants, due: { date: day(offset) }, recurrence });
  await plant('Water the fern', 0, 'every 3 days after completion');
  await plant('Mist the orchid', 1, 'every 4 days after completion');
  await plant('Water the basil on the windowsill', 0, 'every 2 days after completion');
  await plant('Water the monstera', 5, 'every week after completion');
  await plant('Water the cactus', 12, 'every 3 weeks after completion');
  await plant('Feed the lemon tree', 18, 'every month');
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${plants}`);
  await page.getByText('Feed the lemon tree').waitFor();
  await page.waitForTimeout(600);
  await shot('plants', { alt: 'The Plants project in OpenTodo with six repeating tasks, from Water the fern due today to Feed the lemon tree on the 21st, each with the repeat symbol and its next date.', clip: { x: 256, y: 0, width: 1024, height: 600 } });
}
