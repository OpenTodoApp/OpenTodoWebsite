// Get started, lesson 5: "On your phone too". Sam's Today on a phone (390 × 844, touch): the
// bottom bar, the round + and its add sheet, and the new task found in Upcoming. Example data only.
// An install prompt cannot be recorded, so the scene shows the app's phone layout only.
export const phone = true;

export async function seed(api, { day }) {
  const { id: shopping } = await api('POST', '/api/v1/projects', { name: 'Shopping', color: '#16a34a' });
  for (const title of ['Milk', 'Bread', 'Washing-up liquid']) {
    await api('POST', '/api/v1/tasks', { title, project_id: shopping, due: { date: day(0) } });
  }
  await api('POST', '/api/v1/tasks', { title: 'Pick up the parcel', due: { date: day(0), time: '17:00' } });
}

const LINE = 'Batteries for the smoke alarm tomorrow';

// The first visit shows a one-off hint about swiping; close it so the bottom bar is clear.
async function openToday(page, base) {
  await page.goto(`${base}/today`);
  await page.getByRole('navigation', { name: 'Primary destinations' }).waitFor();
  const hint = page.getByRole('region', { name: 'Last action' }).getByRole('button', { name: 'Dismiss' });
  await hint.waitFor({ timeout: 4000 }).then(() => hint.tap(), () => {});
  await hint.waitFor({ state: 'hidden' });
}

export async function scenes({ page, shot, clip, base }) {
  await openToday(page, base);
  await page.getByText('Washing-up liquid').waitFor();
  await page.waitForTimeout(500);
  await shot('bottom-bar', { alt: 'OpenTodo on a phone: Today for Monday 3 March with an Up next card for Pick up the parcel at 17:00, a Done today count of 0 of 4, and the tasks Pick up the parcel, Milk, Bread and Washing-up liquid. At the bottom, a bar with Inbox, Today, Upcoming and Search, and a round green + button beside it.' });

  const sheet = page.getByRole('dialog', { name: 'Add a task' });
  await page.getByRole('button', { name: 'Add task' }).first().tap();
  await sheet.getByRole('combobox', { name: 'Add a task' }).waitFor();
  await page.keyboard.type(LINE, { delay: 20 });
  await page.waitForTimeout(800);
  await shot('add-sheet', { alt: 'The Add a task sheet over the lower part of the phone screen, with the line "Batteries for the smoke alarm tomorrow" typed in it, a chip reading Tomorrow, Tue 4 Mar, and buttons for project, label and the other details, with a round arrow button to add the task.', clip: { x: 0, y: 520, width: 390, height: 324 } });

  await clip('phone-add', async ({ page: p, step }) => {
    await openToday(p, base);
    await p.getByText('Washing-up liquid').waitFor();
    await p.waitForTimeout(500);
    const add = p.getByRole('dialog', { name: 'Add a task' });
    await step('The bar: Inbox, Today, Upcoming, Search', async () => {
      await p.waitForTimeout(300);
    });
    await step('Tap the round + on any page', async () => {
      await p.getByRole('button', { name: 'Add task' }).first().tap();
      await add.getByRole('combobox', { name: 'Add a task' }).waitFor();
    });
    await step('Type the task; "tomorrow" becomes a chip', async () => {
      await p.keyboard.type(LINE, { delay: 55 });
    });
    await step('Tap the arrow; the sheet stays open', async () => {
      await add.getByRole('button', { name: 'Add task' }).tap();
      await add.getByRole('status').getByText('Added').waitFor();
    });
    await step('Close it, open Upcoming: there for tomorrow', async () => {
      await add.getByRole('button', { name: 'Close' }).tap();
      await add.waitFor({ state: 'hidden' });
      await p.getByRole('navigation', { name: 'Primary destinations' }).getByRole('button', { name: 'Upcoming' }).tap();
      await p.getByText(LINE.replace(' tomorrow', '')).first().waitFor();
    });
  });
}
