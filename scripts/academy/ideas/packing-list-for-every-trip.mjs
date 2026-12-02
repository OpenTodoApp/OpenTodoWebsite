// Idea "One packing list for every trip": a Packing project made a reusable list, half packed.
// Ticked items wait in its Completed group for the next trip. Example data only.
let packing;

const ITEMS = {
  Clothes: ['Socks', 'T-shirts', 'Swimming things', 'Rain jacket'],
  'Wash bag': ['Toothbrush', 'Sun cream', 'Plasters'],
  'Documents and chargers': ['Passport', 'Travel insurance card', 'Phone charger', 'Plug adapter'],
};
const PACKED = ['Socks', 'T-shirts', 'Toothbrush', 'Passport', 'Phone charger'];

export async function seed(api, { day }) {
  ({ id: packing } = await api('POST', '/api/v1/projects', { name: 'Packing', color: '#0891b2', reusable: true }));
  let minute = 0;
  for (const [name, titles] of Object.entries(ITEMS)) {
    const { id: section_id } = await api('POST', '/api/v1/sections', { project_id: packing, name });
    for (const title of titles) {
      const { id } = await api('POST', '/api/v1/tasks', { title, project_id: packing, section_id });
      if (PACKED.includes(title)) {
        await api('PATCH', `/api/v1/tasks/${id}`, { completed_at: Date.parse(`${day(0)}T09:0${minute++}:00Z`) });
      }
    }
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/project/${packing}`);
  await page.getByText('Rain jacket').waitFor();
  await page.waitForTimeout(600);
  await page.getByRole('button', { name: /Completed/ }).first().click();
  await page.getByText('Passport').waitFor();
  await page.waitForTimeout(800);
  await shot('packing', { alt: 'The Packing project, a reusable list, half packed: Clothes, Wash bag and Documents and chargers still list Swimming things, Rain jacket, Sun cream, Plasters, Travel insurance card and Plug adapter; the Completed group at the end holds the packed items, Phone charger, Passport, Toothbrush, T-shirts and Socks, crossed out.', clip: { x: 256, y: 0, width: 1024, height: 680 } });
}
