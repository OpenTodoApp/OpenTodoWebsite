// Idea "Time spent per client": a project per client, time tracked on its tasks, and Statistics
// showing last week's time per project. Example data only.
export async function seed(api, { day }) {
  const project = async (name, color) => (await api('POST', '/api/v1/projects', { name, color })).id;
  const at = (offset, hhmm) => Date.parse(`${day(offset)}T${hhmm}:00Z`);
  // A task with its time entries; `done` completes it at the end of its last entry.
  const log = async (title, project_id, estimate_minutes, entries, done = true) => {
    const { id } = await api('POST', '/api/v1/tasks', { title, project_id, estimate_minutes });
    for (const [offset, from, to, note] of entries) await api('POST', '/api/v1/time-entries', { taskId: id, startedAt: at(offset, from), endedAt: at(offset, to), note });
    const [offset, , to] = entries.at(-1);
    if (done) await api('PATCH', `/api/v1/tasks/${id}`, { completed_at: at(offset, to) });
  };
  const bakery = await project('Harbour Bakery', '#f59e0b');
  const studio = await project('Northwind Studio', '#2563eb');
  const school = await project('Riverside School', '#16a34a');
  // Last week, Monday 24 to Friday 28 February (day(-7) to day(-3)).
  await log('New menu boards', bakery, 360, [[-7, '09:00', '12:30', 'first drafts'], [-5, '13:30', '16:00', 'changes after the call'], [-3, '09:00', '10:30', '']]);
  await log('Website photos', bakery, 120, [[-6, '14:00', '15:15', '']]);
  await log('Brand guidelines', studio, 480, [[-7, '13:30', '17:30', ''], [-6, '09:00', '12:00', ''], [-4, '09:00', '13:00', 'colour pages']], false);
  await log('Monthly report layout', studio, 90, [[-4, '14:00', '15:30', '']]);
  await log('Open day poster', school, 120, [[-5, '09:00', '11:00', ''], [-3, '11:00', '12:00', 'print files']]);
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/stats`);
  await page.getByRole('button', { name: /^Period/ }).click();
  await page.getByText('Last week', { exact: true }).click();
  const panel = page.getByRole('heading', { name: 'Where does my time go?' });
  // The bar, not the hidden table behind "Show as table", which now follows the chart.
  await page.locator('[data-bar="Northwind Studio"]').waitFor();
  // Scroll the panel to just under the sticky period bar.
  await panel.evaluate((el) => {
    el.scrollIntoView({ block: 'start' });
    let box = el.parentElement;
    while (box && box.scrollHeight <= box.clientHeight) box = box.parentElement;
    if (box) box.scrollTop -= 140;
  });
  await page.mouse.move(640, 790);
  await page.waitForTimeout(800);
  const { x, y } = await panel.boundingBox();
  await shot('time', { alt: 'The Statistics panel Where does my time go? for last week: Northwind Studio 12h 30m, Harbour Bakery 8h 45m and Riverside School 3h, one bar per client project.', clip: { x: x - 20, y: y - 26, width: 468, height: 292 } });
}
