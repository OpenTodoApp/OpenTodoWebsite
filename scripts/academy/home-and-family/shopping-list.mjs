// Home and family, lesson 3: "A shopping list you never write again". Sam's Groceries project is
// a reusable list; the scene turns on Sort into aisles in the List… step (the shot), lets quick
// add sort a week's shop into the aisle sections, and ticks most of it, as after last week's shop.
// The clip brings Milk and Eggs back from Completed and adds Greek yoghurt, which finds Dairy and
// eggs by itself. The second shot is the list afterwards. Example data only.
let groceries;

// Typed in quick add, so each item goes to the aisle its name suggests.
const ITEMS = ['Milk', 'Sourdough bread', 'Eggs', 'Butter', 'Bananas', 'Spinach', 'Porridge oats'];
const BOUGHT = ['Milk', 'Sourdough bread', 'Eggs', 'Butter', 'Bananas'];
const KEEP = ['Produce', 'Bakery', 'Dairy and eggs', 'Pantry'];

export async function seed(api) {
  ({ id: groceries } = await api('POST', '/api/v1/projects', { name: 'Groceries', color: '#16a34a', reusable: true }));
}

const rows = (r, key) => (Array.isArray(r) ? r : r[key] ?? r.items ?? []);

export async function scenes({ page, shot, clip, base, api, day }) {
  // Turn on Sort into aisles where a reader does: Project menu, Reusable list….
  await page.goto(`${base}/project/${groceries}`);
  await page.getByRole('button', { name: 'Project menu' }).click();
  await page.getByRole('menuitem', { name: /^Reusable list/ }).click();
  await page.getByRole('switch', { name: /Sort into aisles/ }).click();
  await page.getByRole('button', { name: 'Add sections' }).waitFor();
  await page.mouse.move(700, 600);
  await page.waitForTimeout(600);
  await shot('list-settings', {
    alt: 'The List step of the Groceries project menu: Reusable list is on, Sort into aisles is on, and below it the question Add aisle sections? lists Produce, Bakery, Dairy and eggs, Meat and fish, Frozen, Pantry, Drinks, Household and Personal care, with Add sections and Not now.',
    clip: { x: 640, y: 0, width: 640, height: 400 },
  });
  await page.getByRole('button', { name: 'Add sections' }).click();
  await page.keyboard.press('Escape');

  const add = page.getByPlaceholder(/Add a task/).first();
  for (const title of ITEMS) {
    await add.click();
    await page.keyboard.type(title);
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: title, exact: true }).waitFor();
  }
  await page.waitForTimeout(1500);

  // Keep the aisles this example uses, and tick last week's shop.
  for (const s of rows(await api('GET', `/api/v1/sections?project_id=${groceries}`), 'sections')) {
    if (!KEEP.includes(s.name)) await api('DELETE', `/api/v1/sections/${s.id}`);
  }
  let minute = 0;
  for (const t of rows(await api('GET', `/api/v1/tasks?project_id=${groceries}`), 'tasks')) {
    if (BOUGHT.includes(t.title)) await api('PATCH', `/api/v1/tasks/${t.id}`, { completed_at: Date.parse(`${day(-2)}T17:0${minute++}:00Z`) });
  }

  await clip('bring-it-back', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${groceries}`);
    await p.getByRole('button', { name: 'Porridge oats', exact: true }).waitFor();
    await p.waitForTimeout(800);
    await step('Last week’s shop waits under Completed', async () => {
      await p.getByRole('button', { name: /^Completed/ }).click();
      await p.getByRole('button', { name: 'Sourdough bread', exact: true }).waitFor();
    });
    await step('Type mi: last week’s Milk is suggested', async () => {
      await p.getByPlaceholder(/Add a task/).first().click();
      await p.keyboard.type('mi', { delay: 120 });
      await p.getByRole('option', { name: 'Milk' }).waitFor();
    });
    await step('Down, then Enter: Milk is back, in Dairy and eggs', async () => {
      await p.keyboard.press('ArrowDown');
      await p.waitForTimeout(300);
      await p.keyboard.press('Enter');
      await p.getByText('Milk is back on the list').waitFor();
    });
    await step('Type Eggs in full: back too, not a second Eggs', async () => {
      await p.keyboard.type('Eggs', { delay: 90 });
      await p.waitForTimeout(400);
      await p.keyboard.press('Enter');
      await p.getByText('Eggs is back on the list').waitFor();
    });
    await step('Something new, Greek yoghurt, finds its own aisle', async () => {
      await p.keyboard.type('Greek yoghurt', { delay: 60 });
      await p.keyboard.press('Enter');
      await p.getByRole('list', { name: 'Dairy and eggs' }).getByRole('button', { name: 'Greek yoghurt', exact: true }).waitFor();
    });
  }, { poster: 3 });

  await page.goto(`${base}/project/${groceries}`);
  await page.getByRole('button', { name: 'Greek yoghurt', exact: true }).waitFor();
  await page.getByRole('button', { name: /^Completed/ }).click();
  await page.getByRole('button', { name: 'Sourdough bread', exact: true }).waitFor();
  await page.mouse.move(700, 790);
  await page.waitForTimeout(800);
  await shot('groceries', {
    alt: 'The Groceries list in aisle order: Produce with Spinach, Bakery empty, Dairy and eggs with Milk, Eggs and Greek yoghurt, Pantry with Porridge oats, and the Completed group at the end with Sourdough bread, Butter and Bananas crossed out, ready for next week.',
    clip: { x: 256, y: 0, width: 1024, height: 760 },
  });
}
