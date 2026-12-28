// Get started, lesson 1: "Get it out of your head". Sam's first visit to the Inbox with the start
// guide, then four things typed one after another, one ticked off, and Completed. Example data only.

export async function seed() {
  // Nothing to seed: the lesson starts from a new account's empty Inbox.
}

const TASKS = ['Renew the car insurance', 'Book a haircut', 'Reply to Alex about the boiler', 'Buy light bulbs'];

// Shows what a brand new account sees: the setup on the first visit.
export const firstRun = true;

export async function scenes({ page, shot, clip, base }) {
  // The first visit: a setup fills the page and welcomes you. Skip setup closes it for good.
  await page.goto(`${base}/inbox`);
  await page.getByRole('button', { name: 'Skip setup' }).waitFor();
  await page.waitForTimeout(600);
  await shot('start-guide', { alt: 'A new account\'s first visit: the setup fills the page with "Welcome to OpenTodo." and three short lines, Skip setup at the top right and Let\'s set it up at the bottom right.' });
  await page.getByRole('button', { name: 'Skip setup' }).click();
  await page.getByPlaceholder(/Add a task/).waitFor();
  await page.waitForTimeout(1000);

  await clip('empty-your-head', async ({ page: p, step }) => {
    await p.goto(`${base}/inbox`);
    const box = p.getByPlaceholder(/Add a task/);
    // If the skipped setup has not reached this new page yet, close it here too.
    const skip = p.getByRole('button', { name: 'Skip setup' });
    await box.or(skip).first().waitFor();
    if (await skip.isVisible()) await skip.click();
    await box.waitFor();
    await p.waitForTimeout(600);
    await step('Type one thing and press Enter', async () => {
      await box.click();
      await p.keyboard.type(TASKS[0], { delay: 45 });
      await p.keyboard.press('Enter');
    });
    await step('The box stays open: type the next', async () => {
      for (const t of TASKS.slice(1)) {
        await p.keyboard.type(t, { delay: 40 });
        await p.keyboard.press('Enter');
        await p.waitForTimeout(250);
      }
      await p.getByRole('button', { name: `Complete ${TASKS[3]}` }).waitFor();
    });
    await step('Done already? Click its circle', async () => {
      await p.keyboard.press('Escape');
      await p.getByRole('button', { name: `Complete ${TASKS[3]}` }).click();
      await p.waitForTimeout(900);
    });
    await step('It moves to Completed, under More', async () => {
      await p.getByRole('button', { name: 'More', exact: true }).click();
      await p.getByRole('menu').getByText('Completed', { exact: true }).click();
      await p.getByText(TASKS[3]).first().waitFor();
    });
  });

  // Completed, with the task ticked off in the clip.
  await page.goto(`${base}/inbox`);
  await page.getByRole('button', { name: 'More', exact: true }).click();
  await page.getByRole('menu').getByText('Completed', { exact: true }).click();
  await page.getByText(TASKS[3]).first().waitFor();
  await page.waitForTimeout(600);
  await shot('completed', { alt: 'The Completed view: under the heading Today, "1 done", Buy light bulbs with a ticked circle; the Inbox in the sidebar counts three open tasks.' });
}
