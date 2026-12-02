// Idea "A shopping list on paper": a Groceries list in aisle sections, shown as the browser
// prints it (print media emulated, so light and dark are the same black on white), cropped to the
// printed part. Example data only.
let groceries;

const AISLES = {
  Produce: ['Bananas', 'Cherry tomatoes', 'Spinach'],
  Bakery: ['Sourdough loaf'],
  'Dairy and eggs': ['Greek yoghurt', 'Eggs', 'Butter'],
  Pantry: ['Porridge oats', 'Tinned chickpeas'],
  Household: ['Washing-up liquid'],
};

export async function seed(api) {
  ({ id: groceries } = await api('POST', '/api/v1/projects', { name: 'Groceries', color: '#16a34a', reusable: true, aisles: true }));
  for (const [name, titles] of Object.entries(AISLES)) {
    const { id: section_id } = await api('POST', '/api/v1/sections', { project_id: groceries, name });
    for (const title of titles) await api('POST', '/api/v1/tasks', { title, project_id: groceries, section_id });
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${groceries}`);
  await page.getByText('Washing-up liquid').waitFor();
  await page.waitForTimeout(600);
  await page.emulateMedia({ media: 'print' });
  await page.waitForTimeout(800);
  await shot('paper', { alt: 'The Groceries list as the browser prints it, black on white: the title, then the sections Produce, Bakery, Dairy and eggs, Pantry and Household, each item with an empty circle to tick by hand, from Bananas to Washing-up liquid.', clip: { x: 0, y: 0, width: 480, height: 624 } });
  await page.emulateMedia({ media: null });
}
