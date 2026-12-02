// Get started, lesson 2: "Say it in one line". Sam's Work project, then one line typed into quick
// add in Today with its chips, and the task found in Work. Example data only.
let work;

export async function seed(api) {
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  await api('POST', '/api/v1/tasks', { title: 'Review the budget draft', project_id: work });
  await api('POST', '/api/v1/tasks', { title: 'Book the team lunch', project_id: work });
}

const LINE = 'Call Sarah next Wednesday at 3pm #work @call +30m';

export async function scenes({ page, shot, clip, base }) {
  // The chips while the line is typed, before Enter.
  await page.goto(`${base}/today`);
  await page.getByPlaceholder(/Add a task/).click();
  await page.keyboard.type(LINE, { delay: 20 });
  await page.waitForTimeout(800);
  await shot('chips', { alt: 'Quick add in Today with the line "Call Sarah next Wednesday at 3pm #work @call +30m"; chips under it show the date and time, the project Work, the label call and 30 minutes, and the preview says the title will be Call Sarah.', clip: { x: 256, y: 0, width: 1024, height: 360 } });

  await clip('one-line', async ({ page: p, step }) => {
    await p.goto(`${base}/today`);
    await p.getByPlaceholder(/Add a task/).waitFor();
    await p.waitForTimeout(600);
    await step('Click the add box, or press Q', async () => {
      await p.getByPlaceholder(/Add a task/).click();
    });
    await step('Say it in one line: date, time, project, label, estimate', async () => {
      await p.keyboard.type(LINE, { delay: 85 });
    });
    await step('Each part it understood becomes a chip', async () => {
      await p.waitForTimeout(800);
    });
    await step('Enter: the task goes to Work, on Wednesday at 15:00', async () => {
      await p.keyboard.press('Enter');
      await p.waitForTimeout(700);
      await p.keyboard.press('Escape');
      await p.goto(`${base}/project/${work}`);
      await p.getByText('Call Sarah').first().waitFor();
    });
  });
}
