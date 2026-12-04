// Get started, lesson 6: "Find anything again". Sam's Home, Work and Travel projects, one task
// finished last week and one in the Trash; search finds a task by a word in its notes, a filter
// query becomes a saved view, and the Trash gives back what was deleted. Example data only.
let home, work, travel, call;

export async function seed(api, { day }) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' }));
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  ({ id: travel } = await api('POST', '/api/v1/projects', { name: 'Travel', color: '#d97706' }));
  ({ id: call } = await api('POST', '/api/v1/labels', { name: 'call' }));
  await api('POST', '/api/v1/tasks', { title: 'Book the boiler service', project_id: home, description: 'Ask for a Thursday slot. The engineer\'s number is on last year\'s invoice.', due: { date: day(9) } });
  await api('POST', '/api/v1/tasks', { title: 'Call the plumber about the kitchen tap', project_id: home, labels: [call], due: { date: day(1) } });
  await api('POST', '/api/v1/tasks', { title: 'Renew the passport', project_id: home, description: 'Photos are in the drawer by the door.' });
  await api('POST', '/api/v1/tasks', { title: 'Call Alex about the venue', project_id: work, labels: [call], due: { date: day(2) } });
  await api('POST', '/api/v1/tasks', { title: 'Send the invoice to Client A', project_id: work, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Review the budget draft', project_id: work });
  await api('POST', '/api/v1/tasks', { title: 'Book the hotel in Leeds', project_id: travel, due: { date: day(12) } });
  await api('POST', '/api/v1/tasks', { title: 'Find the train times to Leeds', project_id: travel });
  // Finished on Friday, so Completed has something to show.
  const paid = await api('POST', '/api/v1/tasks', { title: 'Pay the council tax', project_id: home });
  await api('PATCH', `/api/v1/tasks/${paid.id}`, { completed_at: Date.parse(`${day(-3)}T17:20:00Z`) });
  // Deleted yesterday evening, so it waits in the Trash.
  const lights = await api('POST', '/api/v1/tasks', { title: 'Order new bike lights', project_id: travel });
  await api('PATCH', `/api/v1/tasks/${lights.id}`, { deleted_at: Date.parse(`${day(-1)}T18:40:00Z`) });
}

export async function scenes({ page, shot, clip, base }) {
  // The search box with a word that is only in a task's notes.
  await page.goto(`${base}/today`);
  await page.getByPlaceholder(/Add a task/).waitFor();
  await page.waitForTimeout(600);
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
  await page.keyboard.type('engineer', { delay: 30 });
  await page.getByText('Book the boiler service').first().waitFor();
  await page.waitForTimeout(600);
  await shot('search', { alt: 'The search box over Today with "engineer" typed; the one task found is Book the boiler service, with the matching word highlighted in its notes, followed by Search Help and Add "engineer" as a task.', clip: { x: 256, y: 0, width: 1024, height: 440 } });
  await page.keyboard.press('Escape');

  // The Trash, with the task deleted yesterday and its Restore button.
  await page.goto(`${base}/trash`);
  await page.getByText('Order new bike lights').first().waitFor();
  await page.waitForTimeout(600);
  await shot('trash', { alt: 'The Trash, deleted permanently after 30 days: Order new bike lights from Travel, deleted on 2 March at 18:40 with 30 days left, with Restore and Delete permanently beside it.', clip: { x: 262, y: 0, width: 1018, height: 260 } });

  await clip('search-and-save', async ({ page: p, step }) => {
    await p.goto(`${base}/today`);
    await p.getByPlaceholder(/Add a task/).waitFor();
    await p.waitForTimeout(600);
    await step('Press Ctrl+K anywhere to search', async () => {
      await p.keyboard.press('Control+k');
      await p.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
    });
    await step('Type a word you remember, even one from the notes', async () => {
      await p.keyboard.type('engineer', { delay: 90 });
      await p.getByText('Book the boiler service').first().waitFor();
    });
    await step('Enter opens the task', async () => {
      await p.keyboard.press('Enter');
      await p.getByRole('heading', { name: 'Book the boiler service' }).or(p.getByText('Write a comment')).first().waitFor();
    });
    await step('A filter query works in the same box', async () => {
      await p.keyboard.press('Control+k');
      await p.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
      await p.keyboard.type('@call & due <= 7 days', { delay: 55 });
      await p.getByText(/Open as a new view/).first().waitFor();
    });
    await step('Open it as a new view', async () => {
      await p.getByText(/Open as a new view/).first().click();
      await p.getByRole('button', { name: 'Save as view' }).waitFor();
    });
    await step('Save it with a name: it is pinned in the sidebar', async () => {
      await p.getByRole('button', { name: 'Save as view' }).click();
      await p.waitForTimeout(400);
      await p.keyboard.type('Calls this week', { delay: 60 });
      await p.keyboard.press('Enter');
      await p.waitForURL(/\/views\/(?!new)/);
      await p.getByText('Calls this week').first().waitFor();
      await p.mouse.move(700, 600);
    });
  });
}
