// The pictures of "OpenTodo 1.26": Today also showing a saved view, Completed by day then
// project, and the Week ahead board. Example data only.
//
//   ./opentodo (1.26.0) on a fresh data folder, or docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:1.26.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-26-0

const date = (offset) => {
  const d = new Date(Date.now() + offset * 86_400_000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export async function seed(api) {
  const project = async (name, color) => (await api('POST', '/api/v1/projects', { name, color })).id;
  const home = await project('Home', '#14b8a6');
  const studio = await project('Studio', '#c2410c');
  const garden = await project('Garden', '#16a34a');
  const { id: errand } = await api('POST', '/api/v1/labels', { name: 'errand' });

  const task = async (title, project_id, extra = {}) => (await api('POST', '/api/v1/tasks', { title, project_id, ...extra })).id;
  // Today and the week ahead.
  await task('Call the printer technician', studio, { due: { date: date(0), time: '10:00' } });
  await task('Send the quote to Rossi & Co.', studio, { due: { date: date(0) }, priority: 1 });
  await task('Water the tomatoes', garden, { due: { date: date(0), time: '19:00' } });
  await task('Pay the electricity bill', home, { due: { date: date(-2) } });
  await task('Review the brochure proofs', studio, { due: { date: date(1), time: '11:00' } });
  await task('Book the dentist', home, { due: { date: date(1) } });
  await task('Prune the roses', garden, { due: { date: date(3) } });
  await task('Team lunch', studio, { due: { date: date(4), time: '12:30' } });
  await task('Clean the gutters', home, { due: { date: date(9) } });
  await task('Order seeds for spring', garden, { due: { date: date(12) } });
  // Errands with no date: the saved view Today also shows.
  for (const title of ['Buy stamps', 'Return the library books', 'Pick up the new keys']) await task(title, home, { labels: [errand] });
  const { id: view } = await api('POST', '/api/v1/views', { name: 'Errands', query: '@errand', color: '#8b5cf6' });
  const ts = Date.now();
  await api('POST', '/api/v1/sync', { device: 'post-today', cursor: 0, ops: [
    { id: `post-today-view-${ts}`, entity: 'user_prefs', entityId: 'me', field: 'today_view', value: view, ts, device: 'post-today' }] });

  // What was done: today and yesterday, in three projects.
  const hour = 3_600_000;
  for (const [title, p, ago] of [
    ['Fix the leaking tap', home, 2], ['Answer the Bianchi email', studio, 3], ['Mow the lawn', garden, 4],
    ['Print the invoices', studio, 5], ['Take the bins out', home, 26], ['Mock-up for the café menu', studio, 27],
    ['Plant the basil', garden, 28], ['Call the accountant', studio, 30], ['Change the bed sheets', home, 31],
  ]) {
    const id = await task(title, p);
    await api('PATCH', `/api/v1/tasks/${id}`, { completed_at: Date.now() - ago * hour });
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/today`);
  await page.getByText('Call the printer technician').first().waitFor();
  await page.getByText('Pick up the new keys').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(800);
  await shot('today-also-shows', {
    alt: 'Today with a group Errands, the saved view, listing Buy stamps, Return the library books and Pick up the new keys; below it Earlier with the electricity bill two days late, and Today with Call the printer technician at 10:00, Water the tomatoes at 19:00 and Send the quote to Rossi & Co.',
  });

  await page.evaluate(() => localStorage.setItem('completed.display', JSON.stringify({ groupBy: 'day-project', projects: [], order: 'newest', hidden: [] })));
  await page.goto(`${base}/completed`);
  await page.getByText('Fix the leaking tap').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(800);
  await shot('completed-by-project', {
    alt: 'Completed grouped by day, then project: today has Home with Fix the leaking tap, Studio with Answer the Bianchi email and Print the invoices, and Garden with Mow the lawn, each block edged in its project\'s colour; yesterday follows the same way. Chips above the list name the three projects.',
  });

  await page.goto(`${base}/views`);
  await page.getByRole('button', { name: 'New dashboard' }).click();
  await page.locator('[data-board-choice="week-ahead"] input').click();
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('button', { name: 'Create' }).click();
  await page.getByText('Review the brochure proofs').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1000);
  await shot('week-ahead', {
    alt: 'The Week ahead board in four columns: Today with the overdue electricity bill and the day\'s tasks, Tomorrow with Review the brochure proofs and Book the dentist, Rest of the week with Prune the roses and Team lunch, and Later with Clean the gutters and Order seeds for spring.',
  });
}
