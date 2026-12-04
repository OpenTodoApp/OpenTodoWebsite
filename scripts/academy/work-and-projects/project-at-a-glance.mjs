// Work and projects, lesson 2: "A project you can see at a glance". Sam's Spring launch project with
// a section per phase (Plan, Build, Announce, After launch) and one new task without a section. The
// clip switches to the board, moves the new card into Plan, makes the project sequential from the
// command palette and ticks the first step. The shots: the board and the list, one step at a time.
// Example data only.
let launch;

export async function seed(api) {
  ({ id: launch } = await api('POST', '/api/v1/projects', { name: 'Spring launch', color: '#ea580c' }));
  const sections = {};
  for (const name of ['Plan', 'Build', 'Announce', 'After launch']) sections[name] = (await api('POST', '/api/v1/sections', { name, project_id: launch })).id;
  const task = (section, title) => api('POST', '/api/v1/tasks', { title, project_id: launch, section_id: sections[section] });
  await task('Plan', 'Agree the launch date');
  await task('Plan', 'Write the one-page brief');
  await task('Build', 'Finish the pricing page');
  await task('Build', 'Record the demo video');
  await task('Announce', 'Draft the newsletter');
  await task('Announce', 'Post on the blog');
  await task('After launch', 'Answer the first questions');
  // Just added, not yet in a phase.
  await api('POST', '/api/v1/tasks', { title: 'Book the room for the launch call', project_id: launch });
}

/** Opens the project with the sidebar folded away, so four columns fit. */
async function open(p, base) {
  await p.goto(`${base}/project/${launch}`);
  await p.getByText('Answer the first questions').waitFor();
  const hide = p.getByRole('button', { name: 'Hide sidebar' });
  if (await hide.isVisible()) await hide.click();
  await p.waitForTimeout(400);
}

export async function scenes({ page, shot, clip, base }) {
  await clip('launch-board', async ({ page: p, step }) => {
    await open(p, base);
    await p.getByRole('button', { name: /^Display options/ }).click();
    await p.getByRole('radio', { name: 'List' }).click();
    await p.keyboard.press('Escape');
    await p.waitForTimeout(500);
    await step('The launch in sections, one for each phase', async () => {
      await p.mouse.move(700, 600);
    });
    await step('Press V: each section becomes a column', async () => {
      await p.keyboard.press('v');
      await p.getByText('After launch', { exact: true }).first().waitFor();
    });
    await step('Select the new card, Shift + →: into Plan', async () => {
      await p.getByText('Book the room for the launch call').click();
      await p.waitForTimeout(500);
      await p.keyboard.press('Shift+ArrowRight');
      await p.getByText('Moved to Plan').waitFor();
    });
    await step('Ctrl + K, Set project flow: Sequential', async () => {
      await p.keyboard.press('Escape');
      await p.waitForTimeout(300);
      await p.keyboard.press('Control+k');
      await p.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
      await p.keyboard.type('flow', { delay: 90 });
      await p.getByText(/Set project flow/).first().waitFor();
      await p.keyboard.press('Enter');
      await p.getByText('One step at a time, in list order').waitFor();
      await p.waitForTimeout(400);
      await p.getByText('One step at a time, in list order').click();
    });
    await step('One step at a time: the rest wait their turn', async () => {
      await p.getByText('After Plan').first().waitFor();
    });
    await step('Tick the first step: the next one is ready', async () => {
      await p.getByRole('button', { name: 'Complete Agree the launch date' }).click();
      await p.waitForTimeout(800);
    });
  });

  await open(page, base);
  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('radio', { name: 'Board' }).click();
  await page.keyboard.press('Escape');
  await page.getByText('After Plan').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(800);
  await shot('board', {
    alt: 'Spring launch as a board, sequential, with a column per phase: Plan holds Write the one-page brief and Book the room for the launch call; Build, Announce and After launch hold their tasks, each marked After Plan.',
    clip: { x: 54, y: 0, width: 1226, height: 400 },
  });

  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('radio', { name: 'List' }).click();
  await page.keyboard.press('Escape');
  await page.getByText('After Write the one-page brief').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(1200);
  await shot('steps', {
    alt: 'Spring launch as a list with the headings Plan and Build: Write the one-page brief is the current step; Book the room for the launch call reads After Write the one-page brief, and the Build tasks read After Plan.',
    clip: { x: 54, y: 0, width: 1226, height: 520 },
  });
}
