// Idea "Save a web page as a task from your browser": the task the extension's Quick save makes
// from "Pastéis de nata at home saturday #Cooking" on a recipe page. The recorder has no browser
// extension, so the task is written through the API as the extension writes it (docs/capture:
// the parsed title, project and day, the page as the task's origin and in its notes). Example data only.
let cooking; // eslint-disable-line no-unused-vars

export async function seed(api, { day }) {
  ({ id: cooking } = await api('POST', '/api/v1/projects', { name: 'Cooking', color: '#f59e0b' }));
  let sat = 1;
  while (new Date(`${day(sat)}T12:00:00Z`).getUTCDay() !== 6) sat++;
  const url = 'https://thesmallkitchen.example/recipes/pasteis-de-nata';
  await api('POST', '/api/v1/tasks', { title: 'Buy puff pastry and lemons', project_id: cooking, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Sharpen the good knife', project_id: cooking });
  await api('POST', '/api/v1/tasks', {
    title: 'Pastéis de nata at home', project_id: cooking, due: { date: day(sat) },
    description: url, origin: { kind: 'url', url },
  });
}

export async function scenes({ page, shot, base }) {
  // A fresh page sends a project's address back until it has synced: open it from the sidebar.
  await page.goto(`${base}/today`);
  await page.getByText('Cooking', { exact: true }).first().click();
  await page.getByText('Pastéis de nata at home').first().waitFor();
  await page.getByText('Pastéis de nata at home').first().click();
  await page.keyboard.press('Enter');
  await page.getByText('thesmallkitchen.example').first().waitFor();
  await page.mouse.move(640, 790);
  await page.waitForTimeout(1200);
  await shot('saved-page', {
    alt: 'Pastéis de nata at home opened from Cooking: the recipe\'s address as a link in its notes, and on the right Do reads Saturday, Project Cooking and Origin thesmallkitchen.example.',
    clip: { x: 258, y: 0, width: 1022, height: 560 },
  });
}
