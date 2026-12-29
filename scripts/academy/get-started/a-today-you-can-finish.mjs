// Get started, lesson 3: "A today you can finish". Sam's day of nine errands, a Today limit of 5
// set in Settings, the rest folded under Waiting for a slot; then one task finished, the next
// coming in, and Take a slot. Example data only.

export async function seed(api, { day }) {
  // Slots go first come, first served: the tasks are created in this order, so the first five
  // hold the slots and the last four wait. Send the school form has a time, so the folded
  // heading names it.
  const task = (title, extra = {}) => api('POST', '/api/v1/tasks', { title, due: { date: day(0), ...extra } });
  await task('Reply to the landlord');
  await task('Pay the electricity bill');
  await task('Send the invoice to Jordan', { time: '14:00' });
  await task('Buy a birthday card');
  await task('Book the dentist');
  await task('Call the bank');
  await task('Water the plants');
  await task('Send the school form', { time: '16:00' });
  await task('Sort the photos from the weekend');
}

export async function scenes({ page, shot, clip, base }) {
  // 1. The settings, as a person sets them: Today holds 5 (Show done today is on already).
  await page.goto(`${base}/settings/today`);
  const holds = page.getByLabel('Today holds');
  await holds.waitFor();
  await holds.selectOption('5');
  // Since 1.33 Today has its own settings page: the limit is in its group The list.
  const list = page.getByRole('heading', { name: 'The list' });
  await list.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const top = (await list.boundingBox()).y - 12;
  const left = (await list.boundingBox()).x - 12;
  await shot('settings', { alt: 'The list group of the Today settings: Today holds is set to 5 tasks, so the rest wait for a slot and come in, first come, first served, when you finish one, and Show done today is switched on.', clip: { x: left, y: top, width: 1280 - left - 20, height: 226 } });

  // 2. Today: 5 of 5, the other four folded under Waiting for a slot, which names the waiting
  // task with a time and offers Take a slot for it.
  await page.goto(`${base}/today`);
  await page.getByRole('button', { name: /Waiting for a slot/ }).waitFor();
  await page.getByText(/next: Send the school form/).waitFor();
  await page.mouse.move(1200, 790);
  await page.waitForTimeout(800);
  await shot('today', { alt: 'Today, Monday 3 March, reading "5 of 5 · 0 done" under the title. Five tasks have a slot: Send the invoice to Jordan at 14:00, Reply to the landlord, Pay the electricity bill, Buy a birthday card and Book the dentist. Below them the folded group reads "Waiting for a slot 4 — next: Send the school form, 16:00", with that task and Take a slot under it, and then a folded Done today group with 0.' });

  // 3. The clip: finish one and the next comes in; then take a slot for a waiting task.
  await clip('finish-one', async ({ page: p, step }) => {
    await p.goto(`${base}/today`);
    await p.getByRole('button', { name: /Waiting for a slot/ }).waitFor();
    await p.waitForTimeout(600);
    await step('Today holds 5: the line under the title reads 5 of 5', async () => {
      await p.getByText(/5 of 5/).first().waitFor();
    });
    await step('The other four wait in Waiting for a slot, in the order they came', async () => {
      const w = p.getByRole('button', { name: /Waiting for a slot/ });
      if ((await w.getAttribute('aria-expanded')) !== 'true') await w.click();
      await p.getByRole('list', { name: 'Waiting for a slot' }).waitFor();
    });
    await step('Finish one, and the first waiting task, Call the bank, comes in', async () => {
      await p.getByRole('button', { name: 'Complete Pay the electricity bill' }).click();
      await p.waitForTimeout(1500);
    });
    await step('Take a slot: the school form comes in, and Call the bank waits again', async () => {
      const row = p.getByRole('list', { name: 'Waiting for a slot' }).getByRole('listitem').filter({ hasText: 'Send the school form' });
      await row.hover();
      await row.getByRole('button', { name: 'Take a slot' }).click();
      await p.waitForTimeout(1500);
    });
  });
}
