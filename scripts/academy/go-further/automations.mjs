// Go further, lesson 4: "Let rules do the routine". Sam's Website redesign project with two tasks
// labelled design and one without. The clip builds a routine in the editor (when a task with the
// label design is completed, create "Review: <its title>" in Website redesign), saves it, ticks a
// design task and waits for the review task the routine creates on the server. The shot: the
// saved routine in its editor. Example data only.
let site;

export async function seed(api, { day }) {
  ({ id: site } = await api('POST', '/api/v1/projects', { name: 'Website redesign', color: '#7c3aed' }));
  const { id: design } = await api('POST', '/api/v1/labels', { name: 'design' });
  await api('POST', '/api/v1/tasks', { title: 'Design the pricing page', project_id: site, labels: [design], due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Write the pricing copy', project_id: site, due: { date: day(1) } });
  await api('POST', '/api/v1/tasks', { title: 'Design the sign-up form', project_id: site, labels: [design], due: { date: day(2) } });
}

export async function scenes({ page, shot, clip, base }) {
  await clip('review-rule', async ({ page: p, step }) => {
    await p.goto(`${base}/routines/new`);
    await p.getByRole('textbox', { name: 'Name' }).fill('Review after design');
    await p.waitForTimeout(500);
    await step('New routine. When: a task is completed', async () => {
      await p.getByRole('button', { name: /^When:/ }).click();
      await p.getByRole('option', { name: 'A task is completed' }).click();
    });
    await step('Only for tasks with the label design', async () => {
      await p.getByRole('button', { name: /^Condition:/ }).click();
      await p.getByRole('combobox', { name: 'Have every label' }).click();
      await p.keyboard.type('design', { delay: 40 });
      await p.waitForTimeout(300);
      await p.keyboard.press('Enter');
      await p.getByRole('button', { name: 'Done' }).click();
    });
    await step('Add step: Create tasks', async () => {
      await p.getByRole('button', { name: 'Add step' }).click();
      await p.keyboard.type('create', { delay: 40 });
      await p.getByRole('option', { name: /^Create tasks/ }).waitFor();
      await p.keyboard.press('Enter');
    });
    await step('Text: "Review:" and / for the task that triggered', async () => {
      await p.getByRole('button', { name: /^Text:/ }).click();
      await p.keyboard.type('Review: ', { delay: 40 });
      await p.keyboard.type('/');
      await p.getByRole('option', { name: 'the task that triggered' }).waitFor();
      await p.keyboard.press('Enter');
      await p.waitForTimeout(300);
      await p.keyboard.press('Enter');
    });
    await step('In Website redesign. Save', async () => {
      await p.getByRole('button', { name: /^Project:/ }).click();
      await p.getByRole('option', { name: 'Website redesign' }).click();
      await p.waitForTimeout(400);
      await p.getByRole('button', { name: 'Save' }).click();
    });
    await step('Now tick a design task', async () => {
      await p.getByRole('button', { name: /^Website redesign ,/ }).click();
      await p.getByText('Design the sign-up form').waitFor();
      await p.getByRole('button', { name: 'Complete Design the pricing page' }).click();
    });
    await step('The routine adds its review task', async () => {
      await p.getByText('Review: Design the pricing page').waitFor({ timeout: 15000 });
      await p.mouse.move(700, 500);
    });
  }, { poster: 7 });
  // The saved routine, opened from the Routines page.
  await page.goto(`${base}/routines`);
  await page.getByRole('button', { name: /^Review after design When/ }).click();
  await page.getByText('Would create 1 task in Website redesign').waitFor();
  await page.mouse.move(700, 600);
  await page.waitForTimeout(600);
  await shot('routine', {
    alt: 'The routine Review after design in its editor: the card When a task is completed if label design, 1 open task matches now; under it Create tasks from Review: and the chip the task that triggered, in Website redesign, which would create 1 task in Website redesign; beside it the Test and History tabs.',
    clip: { x: 256, y: 0, width: 1024, height: 430 },
  });
}
