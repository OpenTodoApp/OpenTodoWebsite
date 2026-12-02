// Home and family, lesson 4: "Whose turn is it". Sam's Home project, shared with Alex as an
// editor, holds daily and weekly chores. The dishwasher repeats every day and is always Sam's;
// the bathroom already takes turns. The clip sets Take turns… on the dishwasher (Sam, then Alex),
// ticks it, and tomorrow's dishwasher is Alex's. The shots: the turn order, and the list with
// the rotate sign next to each avatar. Example data only (Sam and Alex).
import { OWNER as SAM } from '../../lib/recorder.mjs';

let home;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };

export async function seed(api, { day }) {
  // Alex gets an account through Sam's invitation, then accepts the Home project.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  const { user: alex } = await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  const { user: sam } = await api('POST', '/api/v1/auth/login', SAM);
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#16a34a' }));
  await api('POST', `/api/v1/projects/${home}/members`, { email: ALEX.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', ALEX);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  await api('POST', '/api/v1/auth/login', SAM);

  const chore = (title, offset, recurrence, who, rotation) => api('POST', '/api/v1/tasks', { title, project_id: home, due: { date: day(offset) }, recurrence, assignee_id: who.id, ...(rotation && { rotation: rotation.map((p) => p.id) }) });
  await chore('Empty the dishwasher', 0, 'every day', sam);
  await chore('Put the bins out', 1, 'every tuesday', alex, [sam, alex]);
  await chore('Clean the bathroom', 5, 'every saturday', sam, [sam, alex]);
  await chore('Water the plants', 2, 'every 3 days', alex);
}

/** Opens a chore of the Home list in the task view. */
async function openChore(p, title) {
  await p.getByRole('button', { name: new RegExp(`^${title}`) }).click();
  await p.keyboard.press('Enter');
  await p.getByRole('button', { name: /^Assignee:/ }).waitFor();
}

export async function scenes({ page, shot, clip, base }) {
  await clip('take-turns', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${home}`);
    await p.getByText('Empty the dishwasher').waitFor();
    await p.waitForTimeout(800);
    await step('The dishwasher repeats every day, and it is always yours', async () => {
      await openChore(p, 'Empty the dishwasher');
    });
    await step('Next to Assignee, choose Take turns…', async () => {
      await p.getByRole('button', { name: 'Assignee: You' }).click();
      await p.getByRole('button', { name: 'Take turns…' }).click();
      await p.getByRole('dialog', { name: 'Take turns' }).waitFor();
    });
    await step('Pick yourself, then Alex: that is the order', async () => {
      const d = p.getByRole('dialog', { name: 'Take turns' });
      await d.getByRole('option', { name: 'You' }).click();
      await p.waitForTimeout(400);
      await d.getByRole('option', { name: /Alex/ }).click();
      await d.getByText('Everyone in the project takes turns.').waitFor();
    });
    await step('Close it, and tick the chore when it is done', async () => {
      await p.getByRole('dialog', { name: 'Take turns' }).getByRole('button', { name: 'Close' }).click();
      await p.getByText(/Takes turns:/).waitFor();
      await p.waitForTimeout(500);
      await p.getByRole('button', { name: 'Complete task' }).click();
      await p.getByRole('button', { name: 'Assignee: Alex' }).waitFor();
    });
    await step('Tomorrow’s dishwasher is Alex’s turn', async () => {
      await p.getByRole('button', { name: 'Assignee: Alex' }).hover();
    });
  });

  // The turn order of the bathroom.
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Clean the bathroom').waitFor();
  await openChore(page, 'Clean the bathroom');
  await page.getByRole('button', { name: 'Assignee: You' }).click();
  await page.getByRole('button', { name: 'Change who takes turns…' }).click();
  await page.getByRole('dialog', { name: 'Take turns' }).getByText('Everyone in the project takes turns.').waitFor();
  await page.mouse.move(300, 700);
  await page.waitForTimeout(800);
  // Crop to the Assignee row and the Take turns dialog under it.
  const box = await page.getByRole('dialog', { name: 'Take turns' }).boundingBox();
  const top = Math.max(0, box.y - 90);
  await shot('turn-order', {
    alt: 'The Clean the bathroom task with Assignee You and, under it, the Take turns dialog: Completing the task assigns it to the next person in this order; 1 You (now), 2 Alex, each with a drag handle and a remove button; Everyone in the project takes turns; Assignee, Stop taking turns and Close.',
    clip: { x: box.x - 80, y: top, width: Math.min(1280 - (box.x - 80), box.width + 100), height: Math.min(800 - top, box.y + box.height + 16 - top) },
  });
  await page.keyboard.press('Escape');

  // The Home list: every chore with its date and whose turn it is.
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Water the plants').waitFor();
  await page.mouse.move(700, 700);
  await page.waitForTimeout(800);
  await shot('chores', { alt: 'The Home project, shared by Sam and Alex, with four repeating chores: Empty the dishwasher, tomorrow, Alex; Put the bins out, tomorrow, Alex; Clean the bathroom, Saturday, You; Water the plants, Wednesday, Alex. The first three have a small rotate sign next to the avatar.', clip: { x: 256, y: 0, width: 1024, height: 340 } });
}
