// Home and family, lesson 6: "A big family project". Sam starts the Moving house template from
// the library that comes with OpenTodo, switches the new project to a board with a column per
// stage, and drags the boxes forward to Six weeks before. The shots: the template's preview in
// the library (taken first, before the project exists), and the whole board after the clip. Example data only.
export async function seed(api, { day }) {
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' });
  await api('POST', '/api/v1/tasks', { title: 'Book viewings for the new flat', project_id: home, due: { date: day(0) } });
}

/** Opens the template library from the sidebar and the Moving house preview in it. */
async function openPreview(p) {
  await p.getByRole('button', { name: 'Add or fold projects' }).click();
  await p.getByText(/From a template/).first().click();
  await p.getByRole('button', { name: /Upload a file/ }).waitFor();
  await p.waitForTimeout(300);
  await p.keyboard.type('moving', { delay: 40 });
  await p.getByRole('dialog').getByText(/Everything from notice periods/).first().waitFor();
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Enter');
  await p.getByRole('button', { name: 'Create' }).waitFor();
}

export async function scenes({ page, shot, clip, base, api }) {
  // The template's preview in the library.
  await page.goto(`${base}/today`);
  await page.getByText('Book viewings for the new flat').waitFor();
  await openPreview(page);
  await page.waitForTimeout(800);
  await shot('template-preview', {
    alt: 'The From a template dialog on Moving house: a short description of the template, then How to use it and Make it yours side by side, and the line "1 project, 4 sections, 15 tasks, 2 labels (2 new, 0 already yours)".',
    clip: { x: 376, y: 8, width: 528, height: 520 },
  });
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');

  await clip('moving-board', async ({ page: p, step }) => {
    await p.goto(`${base}/today`);
    await p.getByText('Book viewings for the new flat').waitFor();
    await p.waitForTimeout(600);
    await step('Select + next to Projects, then From a template', async () => {
      await p.getByRole('button', { name: 'Add or fold projects' }).click();
      await p.getByText(/From a template/).first().hover();
      await p.waitForTimeout(400);
      await p.getByText(/From a template/).first().click();
      await p.getByRole('button', { name: /Upload a file/ }).waitFor();
    });
    await step('Type moving and open Moving house', async () => {
      await p.keyboard.type('moving', { delay: 60 });
      await p.getByRole('dialog').getByText(/Everything from notice periods/).first().waitFor();
      await p.keyboard.press('ArrowDown');
      await p.keyboard.press('Enter');
      await p.getByRole('button', { name: 'Create' }).waitFor();
    });
    await step('Its dates count from today. Select Create', async () => {
      await p.getByRole('button', { name: 'Create' }).click();
      await p.waitForURL(/\/project\//);
      await p.getByText('Order boxes and tape').first().waitFor();
    });
    await step('Choose Board: each section becomes a column', async () => {
      await p.getByRole('button', { name: /^Display options/ }).click();
      await p.getByRole('radio', { name: 'Board' }).click();
      await p.keyboard.press('Escape');
      await p.getByText('Add a task', { exact: true }).first().waitFor();
    });
    await step('Boxes needed sooner? Drag them to Six weeks before', async () => {
      const card = await p.getByText('Order boxes and tape').first().boundingBox();
      const column = await p.getByText('Six weeks before', { exact: true }).first().boundingBox();
      await p.mouse.move(card.x + 20, card.y + 5);
      await p.mouse.down();
      await p.mouse.move(card.x + 40, card.y + 20, { steps: 5 });
      await p.mouse.move(column.x + 60, column.y + 260, { steps: 30 });
      await p.mouse.up();
      await p.getByText('Moved to Six weeks before').waitFor();
    });
  });

  // The whole board, after the clip moved the boxes forward.
  const res = await api('GET', '/api/v1/projects');
  const moving = (res.projects ?? res).find((x) => x.name === 'Moving house');
  await page.goto(`${base}/project/${moving.id}`);
  await page.getByText('Order boxes and tape').first().waitFor();
  await page.getByRole('button', { name: 'Hide sidebar' }).click();
  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('radio', { name: 'Board' }).click();
  await page.keyboard.press('Escape');
  await page.getByText('Add a task', { exact: true }).first().waitFor();
  await page.mouse.move(640, 760);
  await page.waitForTimeout(800);
  await shot('board', {
    alt: 'The Moving house project as a board with four columns: Six weeks before (Give notice to the landlord, Book the removal company, Declutter one room per weekend, Order boxes and tape), Two weeks before (Redirect post; Tell the bank, doctor and employer), Moving day (Read the meters and take photos, Pack an open-first box) and After the move (Register at the new address, Update the address everywhere online). Cards show their dates and the labels admin or packing.',
    clip: { x: 0, y: 0, width: 1280, height: 520 },
  });
}
