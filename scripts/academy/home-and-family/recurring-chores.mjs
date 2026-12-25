// Home and family, lesson 2: "Chores that come back on their own" (it merges In practice part 6,
// whose 1.5.0 scene was scripts/posts/chores-that-come-back.mjs). A Home project shared by Sam and
// Alex with chores on repeat rules. The clip types "Put the bins out every tuesday" into quick add,
// then ticks the bins and shows them back on the next Tuesday. The shots: the Repeat tab of
// Water the plants with its next three dates, and the list of chores. Example data only.
import { OWNER as SAM } from '../../lib/recorder.mjs';

let home;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };
const LINE = 'Put the bins out every tuesday';

export async function seed(api, { day }) {
  // Since 1.29 a task opens in the side panel by default; this lesson shows the task page.
  await api('POST', '/api/v1/sync', { device: 'academy', cursor: 0, ops: [{ id: 'academy-task-open', entity: 'user_prefs', entityId: 'me', field: 'task_open', value: 'page', ts: Date.now(), device: 'academy' }] });
  // Alex gets an account and accepts Home as an editor; the api helper then signs Sam back in.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  await api('POST', '/api/v1/auth/login', SAM);
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' }));
  await api('POST', `/api/v1/projects/${home}/members`, { email: ALEX.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', ALEX);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  await api('POST', '/api/v1/auth/login', SAM);

  // The clock starts on Monday 3 March 2031.
  const chore = (title, offset, recurrence) => api('POST', '/api/v1/tasks', { title, project_id: home, due: { date: day(offset) }, recurrence });
  await chore('Water the plants', 0, 'every 3 days after completion');
  await chore('Change the beds', 5, 'every 2 weeks on saturday');
  await chore('Descale the kettle', 24, 'every 2 months after completion');
  await chore('Pay the rent', 29, 'every 1st');
}

const openHome = async (p, base) => {
  await p.goto(`${base}/project/${home}`);
  await p.getByText('Pay the rent').waitFor();
  await p.mouse.move(900, 720);
  await p.waitForTimeout(600);
};

export async function scenes({ page, shot, clip, base }) {
  await clip('bins-every-tuesday', async ({ page: p, step }) => {
    await openHome(p, base);
    await step('Type the chore with its rule in quick add', async () => {
      await p.getByPlaceholder(/Add a task to Home/).click();
      await p.keyboard.type(LINE, { delay: 70 });
    });
    await step('Quick add reads it: every week on Tuesday, from 4 March', async () => {
      await p.getByText(/every week on Tuesday/).first().waitFor();
    });
    await step('Enter: the bins are on the list, due tomorrow', async () => {
      await p.keyboard.press('Enter');
      await p.getByRole('button', { name: /^Put the bins out repeats Tomorrow/ }).waitFor();
      await p.keyboard.press('Escape');
      await p.mouse.move(900, 720);
    });
    await step('Bins out? Tick them', async () => {
      await p.getByRole('button', { name: 'Complete Put the bins out' }).click();
    });
    await step('They are back on Tuesday 11 March, by themselves', async () => {
      await p.getByRole('button', { name: /^Put the bins out repeats 11 Mar/ }).waitFor();
      // A click on the empty page clears the row's toolbar, which covers the date.
      await p.mouse.click(900, 720);
    });
  }, { poster: 5 });

  // The list of chores, each with its ↻ and next date.
  await openHome(page, base);
  await shot('chores', { alt: 'The shared Home project with five chores, each with the repeat symbol: Water the plants today, Change the beds on Saturday, Descale the kettle on 27 Mar, Pay the rent on 1 Apr and Put the bins out on 11 Mar; in the sidebar Home has the people icon of a shared project.', clip: { x: 0, y: 0, width: 1280, height: 390 } });

  // The Repeat tab of a chore that counts from when it was done.
  await page.getByText('Water the plants').first().hover();
  await page.getByRole('listitem').filter({ hasText: 'Water the plants' }).getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('button', { name: 'Open details' }).click();
  await page.getByRole('button', { name: /^Repeat:/ }).click();
  await page.getByText(/^Next:/).waitFor();
  await page.waitForTimeout(600);
  await shot('repeat-tab', { alt: 'Water the plants open, with the Repeat tab: Every 3 days after completion, the common rules from Every day to Custom…, the rule field, the next dates Thu 6 Mar, Sun 9 Mar and Wed 12 Mar, and the buttons Skip and This occurrence only.', clip: { x: 256, y: 0, width: 1024, height: 800 } });
}
