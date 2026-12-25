// Get started, lesson 4: "Don't miss the ones that matter". Sam's Home project with a dentist
// appointment today at 10:00. The clip adds a reminder 30 minutes before; the recorder's clock
// starts at 09:30, so the reminder is due at once and shows as a line at the foot of the page
// with Done, 1 hour, the other snoozes in its menu, and Dismiss (1.29, calm-precise-desktop). The shots: a reminder typed in quick add, and the reminder back after a snooze.
// Example data only.
let home;

export async function seed(api, { day }) {
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' }));
  await api('POST', '/api/v1/tasks', { title: 'Dentist check-up', project_id: home, due: { date: day(0), time: '10:00' } });
  await api('POST', '/api/v1/tasks', { title: 'Buy a birthday card for Alex', project_id: home, due: { date: day(0) } });
  await api('POST', '/api/v1/tasks', { title: 'Book the car service', project_id: home, due: { date: day(2) } });
}

const LINE = 'Pay the gas bill friday remind me 1 day before';

/** Opens a task of the Today list in the task view. */
async function openTask(p, title) {
  await p.getByText(title).first().hover();
  await p.getByRole('button', { name: 'Edit' }).first().click();
  await p.getByRole('button', { name: 'Open details' }).click();
  // 1.15 lists only the facts a task has; the rest are behind Add.
  await p.getByRole('button', { name: 'Add a property' }).waitFor();
}

export async function scenes({ page, shot, clip, base }) {
  await clip('reminder-fires', async ({ page: p, step }) => {
    await p.goto(`${base}/today`);
    await p.getByText('Dentist check-up').first().waitFor();
    await p.waitForTimeout(600);
    await step('The dentist is at 10:00. Open the task', async () => {
      await openTask(p, 'Dentist check-up');
    });
    await step('Select Add, then Reminder', async () => {
      await p.getByRole('button', { name: 'Add a property' }).click();
      await p.getByRole('menuitem', { name: 'Reminder', exact: true }).click();
      await p.getByRole('button', { name: /Add reminder/ }).first().click();
      await p.getByText('30 minutes before').first().waitFor();
    });
    await step('Pick 30 minutes before', async () => {
      await p.getByText('30 minutes before').first().click();
    });
    await step('It is 09:30, so the reminder shows at the foot of the page at once', async () => {
      await p.getByRole('button', { name: 'Dismiss' }).waitFor();
    });
    await step('Snooze it for 10 minutes from its menu, or Dismiss it', async () => {
      await p.getByRole('button', { name: 'Snooze' }).click();
      await p.getByRole('menuitem', { name: 'Snooze 10 min' }).click();
      await p.getByRole('button', { name: 'Dismiss' }).waitFor({ state: 'hidden' });
    });
  });

  // A reminder typed in quick add, before Enter.
  await page.goto(`${base}/today`);
  await page.getByPlaceholder(/Add a task/).click();
  await page.keyboard.type(LINE, { delay: 20 });
  await page.waitForTimeout(800);
  await shot('remind-me', { alt: 'Quick add in Today with the line "Pay the gas bill friday remind me 1 day before"; under it a chip reading Friday, a chip reading 1 day before, and the preview says the title will be Pay the gas bill.', clip: { x: 256, y: 0, width: 1024, height: 360 } });
  await page.keyboard.press('Escape');

  // The snoozed dentist reminder, back ten minutes later.
  await page.goto(`${base}/today`);
  await page.getByText('Dentist check-up').first().waitFor();
  await page.clock.fastForward('15:00');
  await page.getByRole('button', { name: 'Dismiss' }).waitFor();
  await page.waitForTimeout(800);
  await shot('in-app', { alt: 'The Today list with Dentist check-up at 10:00; at the foot of the page the reminder for Dentist check-up, back at 9:40 after a snooze, as one line with Done, 1 hour, a menu with the other snoozes, and Dismiss.' });
}
