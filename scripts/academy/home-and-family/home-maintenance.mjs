// Home and family, lesson 5: "The house looks after itself". Sam's Home maintenance project,
// laid out like the Home maintenance template: a section for the seasonal jobs and one for the
// yearly ones, each task repeating at its own interval. The clip adds the boiler service in one
// line with a yearly rule and a reminder two weeks ahead, opens its reminder, and ticks the
// gutters, which come back three months later. The shot: the project with every job and its
// next date. Example data only.
let proj;

export async function seed(api, { day }) {
  // Since 1.29 a task opens in the side panel by default; this lesson shows the task page.
  await api('POST', '/api/v1/sync', { device: 'academy', cursor: 0, ops: [{ id: 'academy-task-open', entity: 'user_prefs', entityId: 'me', field: 'task_open', value: 'page', ts: Date.now(), device: 'academy' }] });
  ({ id: proj } = await api('POST', '/api/v1/projects', { name: 'Home maintenance', color: '#64748b' }));
  const season = (await api('POST', '/api/v1/sections', { name: 'Every season', project_id: proj })).id;
  const year = (await api('POST', '/api/v1/sections', { name: 'Every year', project_id: proj })).id;
  const task = (section_id, title, offset, recurrence) => api('POST', '/api/v1/tasks', { title, project_id: proj, section_id, due: { date: day(offset) }, recurrence });
  await task(season, 'Clean the gutters', 12, 'every 3 months');
  await task(season, 'Replace the cooker hood filter', 26, 'every 3 months');
  await task(year, 'Test the smoke alarms', 4, 'every year');
  await task(year, 'Check the roof and chimney', 60, 'every year');
  await task(year, 'Bleed the radiators', 212, 'every year');
}

const LINE = 'Service the boiler every year from 15 sep remind me 2 weeks before';

export async function scenes({ page, shot, clip, base }) {
  await clip('boiler-every-year', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${proj}`);
    await p.getByText('Bleed the radiators').waitFor();
    await p.waitForTimeout(600);
    await step('Add the boiler to Every year, with its rule and reminder', async () => {
      await p.getByRole('button', { name: 'Add a task to Every year' }).click();
      await p.keyboard.type(LINE, { delay: 12 });
    });
    await step('Every year from 15 September, and a reminder 14 days before', async () => {
      await p.getByText('14 days before').first().waitFor();
    });
    await step('Press Enter, then open the reminder', async () => {
      await p.keyboard.press('Enter');
      await p.keyboard.press('Escape');
      await p.getByText('Service the boiler', { exact: true }).hover();
      await p.getByRole('button', { name: 'Edit' }).last().click();
      await p.getByRole('button', { name: 'Open details' }).click();
      await p.getByRole('button', { name: /^Reminder:/ }).click();
      await p.getByText(/14 days before/).first().waitFor();
    });
    await step('It goes off on 1 September: time to book someone');
    await step('Gutters done? Tick them: they come back in three months', async () => {
      await p.keyboard.press('Escape');
      await p.goBack();
      await p.getByText('Clean the gutters').waitFor();
      await p.getByRole('button', { name: 'Complete Clean the gutters' }).click();
      await p.mouse.move(700, 650, { steps: 8 });
      await p.keyboard.press('Escape');
      await p.mouse.click(700, 650);
      await p.getByText('15 Jun').first().waitFor();
    });
  }, { poster: 4 });

  // The project with every job and its next date.
  await page.goto(`${base}/project/${proj}`);
  await page.getByText('Service the boiler').waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(800);
  await shot('maintenance-list', {
    alt: 'The Home maintenance project in two sections, each task with the repeat mark and its next date. Every season: Replace the cooker hood filter on 29 March and Clean the gutters on 15 June. Every year: Test the smoke alarms on Friday, Check the roof and chimney on 2 May, Bleed the radiators on 1 October and Service the boiler on 15 September.',
    clip: { x: 256, y: 0, width: 1024, height: 520 },
  });
}
