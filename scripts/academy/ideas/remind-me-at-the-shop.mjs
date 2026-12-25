// Idea "A reminder when you reach the shop": an Errands project where the shopping task has the
// hardware shop as its location and a reminder for arriving there. The shot shows its task panel
// with the Reminders tab open.
// Example data only.
let errands;

export async function seed(api, { day }) {
  // Since 1.29 a task opens in the side panel by default; this lesson shows the task page.
  await api('POST', '/api/v1/sync', { device: 'academy', cursor: 0, ops: [{ id: 'academy-task-open', entity: 'user_prefs', entityId: 'me', field: 'task_open', value: 'page', ts: Date.now(), device: 'academy' }] });
  ({ id: errands } = await api('POST', '/api/v1/projects', { name: 'Errands', color: '#ea580c' }));
  const shop = { name: 'Hardware shop', lat: 51.5226, lon: -0.1571 };
  const { id } = await api('POST', '/api/v1/tasks', { title: 'Batteries for the smoke alarm', project_id: errands, location: shop });
  await api('POST', '/api/v1/reminders', { task_id: id, kind: 'arrive', radius_m: 150 });
  await api('POST', '/api/v1/tasks', { title: 'Post the parcel to Alex', project_id: errands, location: { name: 'Post office', lat: 51.5203, lon: -0.1545 } });
  await api('POST', '/api/v1/tasks', { title: 'Collect the dry cleaning', project_id: errands, due: { date: day(2) } });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${errands}`);
  const row = page.getByRole('listitem').filter({ hasText: 'Batteries for the smoke alarm' });
  await row.waitFor();
  await row.hover();
  await row.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Open details' }).click();
  await page.getByRole('button', { name: /^Reminder:/ }).waitFor();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Reminder: 1 reminder' }).click();
  await page.waitForTimeout(1500);
  // Cropped above the map: its tiles come from an outside service with its own attribution, and change between recordings.
  await shot('shop', { alt: 'The task Batteries for the smoke alarm in the Errands project, with the Reminders tab open: one reminder, Arriving at Hardware shop · 150 m, and Add reminder.', clip: { x: 256, y: 0, width: 1024, height: 480 } });
}
