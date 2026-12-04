// Go further, lesson 1: "Hands on the keyboard". Sam's Work project with a few tasks; the clip
// moves through the list with j and k, opens a task with Enter, completes one with c, runs a
// command by name from Ctrl+K and opens the shortcut sheet with ?. Example data only.
let work;

export async function seed(api, { day }) {
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  const task = (title, offset) => api('POST', '/api/v1/tasks', { title, project_id: work, ...(offset !== null && { due: { date: day(offset) } }) });
  await task('Reply to Priya about the contract', 0);
  await task('Send the invoice to Client A', 0);
  await task('Prepare the slides for Thursday', 3);
  await task('Book the team lunch', 4);
  await task('Update the expenses sheet', null);
  await task('Read the new style guide', null);
}

/** Opens the Work project with the pointer out of the way and nothing selected yet. */
async function openWork(p, base) {
  await p.goto(`${base}/project/${work}`);
  await p.getByText('Read the new style guide').waitFor();
  await p.mouse.move(900, 760);
  await p.waitForTimeout(600);
}

export async function scenes({ page, shot, clip, base }) {
  // The command box in Commands mode, with a task selected: every command with its keys.
  await openWork(page, base);
  await page.keyboard.press('j');
  await page.keyboard.press('j');
  await page.waitForTimeout(300);
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
  await page.keyboard.type('>', { delay: 50 });
  await page.getByText('Commands').first().waitFor();
  await page.waitForTimeout(600);
  await shot('commands', {
    alt: 'The command box in Commands mode, with the selected task Send the invoice to Client A named at the top: Open it (Enter), Complete it (C), Set priority 1, 2 or 3 and Remove the priority (1 to 4), Edit the estimate (E), Set the deadline (D), Choose what it waits for (B), Set the location and Defer it (Shift+N), each with its key.',
    clip: { x: 300, y: 104, width: 680, height: 460 },
  });
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');

  // The shortcut sheet.
  await openWork(page, base);
  await page.keyboard.press('?');
  await page.getByText('Keyboard shortcuts').first().waitFor();
  await page.waitForTimeout(600);
  await shot('shortcuts', {
    alt: 'The Keyboard shortcuts sheet with a search box at the top. Tasks in a list, marked here, comes first: j or down moves the selection down, k or up moves it up, Enter opens the task, c completes or reopens it, a adds a subtask; then Go to a view, g then i for the Inbox, g then t for Today, g then u for Upcoming, and Process the Inbox.',
    clip: { x: 120, y: 62, width: 1040, height: 474 },
  });
  await page.keyboard.press('Escape');

  await clip('keyboard', async ({ page: p, step }) => {
    await openWork(p, base);
    await step('J and K move the selection down and up', async () => {
      for (const k of ['j', 'j', 'j', 'k']) { await p.keyboard.press(k); await p.waitForTimeout(350); }
    });
    await step('Enter opens the task; Esc closes it', async () => {
      await p.keyboard.press('Enter');
      await p.getByText('Write a comment').or(p.getByRole('tab', { name: /Comments/ })).first().waitFor();
      await p.waitForTimeout(900);
      await p.keyboard.press('Escape');
    });
    await step('C completes the selected task', async () => {
      await p.keyboard.press('c');
      await p.waitForTimeout(500);
    });
    await step('Ctrl+K, then > runs a command by name', async () => {
      await p.keyboard.press('Control+k');
      await p.getByRole('combobox', { name: 'Search tasks, projects and commands' }).waitFor();
      await p.keyboard.type('>upcoming', { delay: 90 });
      await p.getByText('Go to Upcoming').first().waitFor();
    });
    await step('Each command shows its keys; Enter runs it', async () => {
      await p.keyboard.press('Enter');
      await p.waitForURL(/\/upcoming/);
    });
    await step('? lists every shortcut, with a search box', async () => {
      await p.keyboard.press('?');
      await p.getByText('Keyboard shortcuts').first().waitFor();
    });
  }, { poster: 4, allKeys: true });
}
