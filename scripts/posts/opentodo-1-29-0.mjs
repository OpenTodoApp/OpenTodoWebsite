// The picture of "OpenTodo 1.29": the calmer list on a computer, one line per task, with a task
// open in the side panel beside it. Example data only.
//
//   ./opentodo (1.29.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.29.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-29-0

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

export async function seed(api) {
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  const errand = (await api('POST', '/api/v1/labels', { name: 'errand', color: '#16a34a', icon: 'shopping-cart' })).id;
  for (const [title, extra] of [
    ['Call the plumber about the boiler', { due: { date: day(0), time: '09:30' }, priority: 2 }],
    ['Buy descaler', { due: { date: day(0) }, labels: [errand] }],
    ['Order bulbs for spring', { due: { date: day(1) } }],
    ['Fix the drawer handle', { due: { date: day(2) }, estimate_minutes: 30 }],
    ['Renew the library card', { labels: [errand] }],
    ['Paint the hallway', { description: 'Two coats. Light grey from the shop on Via Roma.' }],
  ]) await api('POST', '/api/v1/tasks', { title, project_id: home, ...extra });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/inbox`);
  await page.getByRole('button', { name: /^Home\b/ }).first().click();
  await page.getByText('Paint the hallway').first().waitFor();
  await page.getByText('Paint the hallway').first().click();
  await page.locator('[data-detail-for]').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('calm-list', {
    alt: 'The project Home on a computer with six tasks. The task Paint the hallway is open in a side panel beside the list, its notes on the left and its project, date and priority in a column on the right.',
  });
}
