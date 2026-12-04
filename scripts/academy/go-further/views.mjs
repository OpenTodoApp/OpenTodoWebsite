// Go further, lesson 3: "A view that fits the work". Sam's Spring launch project in sections (Plan,
// Build, Announce) with a Channel choice field filled in on the announcement tasks. The clip changes
// the project's Display options: grouped by due date, by priority (P1 first), detailed rows; the
// Channel values stay on the rows. The shots: the Fields dialog and the Columns layout.
// Example data only.
let launch;

export async function seed(api, { day }) {
  ({ id: launch } = await api('POST', '/api/v1/projects', { name: 'Spring launch', color: '#ea580c' }));
  const sections = {};
  for (const name of ['Plan', 'Build', 'Announce']) sections[name] = (await api('POST', '/api/v1/sections', { name, project_id: launch })).id;
  const { id: channel } = await api('POST', '/api/v1/fields', { name: 'Channel', type: 'choice', options: 'Blog\nNewsletter\nSocial', project_id: launch });
  const task = (section, title, extra = {}) => api('POST', '/api/v1/tasks', { title, project_id: launch, section_id: sections[section], ...extra });
  await task('Plan', 'Agree the launch date', { due: { date: day(0) }, priority: 3 });
  await task('Plan', 'Write the one-page brief', { due: { date: day(1) }, priority: 2 });
  await task('Build', 'Finish the pricing page', { due: { date: day(0) }, priority: 1, estimate_minutes: 120 });
  await task('Build', 'Record the demo video', { due: { date: day(2) }, estimate_minutes: 60 });
  await task('Announce', 'Draft the newsletter', { due: { date: day(1) }, priority: 1, fields: { [channel]: 'Newsletter' } });
  await task('Announce', 'Post on the blog', { due: { date: day(3) }, fields: { [channel]: 'Blog' } });
  await task('Announce', 'Share the demo video', { due: { date: day(3) }, priority: 2, fields: { [channel]: 'Social' } });
}

/** Opens the project in its list layout. */
async function open(p, base) {
  await p.goto(`${base}/project/${launch}`);
  await p.getByText('Share the demo video').waitFor();
  await p.waitForTimeout(600);
}

export async function scenes({ page, shot, clip, base }) {
  await clip('launch-view', async ({ page: p, step }) => {
    await open(p, base);
    await step('By section: right for planning, not for today', async () => {
      await p.mouse.move(900, 700);
    });
    await step('Open Display options, the sliders', async () => {
      await p.getByRole('button', { name: 'Display options' }).click();
      await p.getByRole('combobox', { name: 'Group by' }).waitFor();
    });
    await step('Group by Due date: Today, Tomorrow, later', async () => {
      await p.getByRole('combobox', { name: 'Group by' }).selectOption('Due date');
      await p.getByRole('heading', { name: /^Tomorrow/ }).first().waitFor();
    });
    await step('Order by Priority, Descending: P1 first', async () => {
      await p.getByRole('combobox', { name: 'Order by' }).selectOption('Priority');
      await p.getByRole('button', { name: /More options/ }).click();
      await p.getByRole('combobox', { name: 'Sort direction' }).selectOption({ label: 'Descending (p1 first)' });
    });
    await step('Detailed rows: the details on a line of their own', async () => {
      await p.getByRole('radio', { name: 'Detailed' }).click();
    });
    await step('Close it: Channel stays on its rows', async () => {
      await p.keyboard.press('Escape');
      await p.mouse.move(700, 170);
    });
  }, { poster: 6 });

  // The Fields dialog (Shift + F), with Channel and an empty row for the next field.
  await open(page, base);
  await page.keyboard.press('Shift+F');
  await page.getByText('Fields of Spring launch').waitFor();
  await page.getByPlaceholder('Cost').click();
  await page.waitForTimeout(600);
  await shot('fields', {
    alt: 'The dialog Fields of Spring launch: one field, Channel, of type Choice, with buttons to edit, reorder and delete it; below it a Name box, a Type list set to Text and the button Add field.',
    clip: { x: 400, y: 205, width: 480, height: 390 },
  });
  await page.keyboard.press('Escape');

  // The Columns layout: one column per field.
  // 1.15: the Columns switch is inside Display options.
  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('dialog', { name: 'Display options' }).getByText('Columns', { exact: true }).click();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1200);
  await page.mouse.move(700, 170);
  await shot('columns', {
    alt: 'Spring launch in the Columns layout, grouped by due date with detailed rows: a Task column and a Channel column, which reads Newsletter for Draft the newsletter, Social for Share the demo video and Blog for Post on the blog.',
    clip: { x: 256, y: 0, width: 1024, height: 800 },
  });
}
