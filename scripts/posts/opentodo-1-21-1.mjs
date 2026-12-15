// The pictures of "OpenTodo 1.21": a shared Home project as a board with a column per person,
// and a repeating Weekly review whose subtasks reopen each time it repeats. Example data only
// (Sam and Alex).
//
//   docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:1.21.1   (a fresh volume)
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-21-1
import { OWNER as SAM } from '../lib/recorder.mjs';

let home;
let review;
const ALEX = { name: 'Alex', email: 'alex@example.com', password: 'another long example passphrase' };

// Posts record without the Academy's fixed clock, so dates count from the day of recording.
const day = (offset) => new Date(Date.now() + offset * 86_400_000).toISOString().slice(0, 10);

export async function seed(api) {
  // Alex gets an account through Sam's invitation and accepts Home as an editor.
  const { link } = await api('POST', '/api/v1/invitations', { email: ALEX.email });
  const { user: alex } = await api('POST', '/api/v1/auth/register', { ...ALEX, invitation: link.split('/').pop() });
  const { user: sam } = await api('POST', '/api/v1/auth/login', SAM);
  ({ id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' }));
  await api('POST', `/api/v1/projects/${home}/members`, { email: ALEX.email, role: 'editor' });
  await api('POST', '/api/v1/auth/login', ALEX);
  const { invitations } = await api('GET', '/api/v1/me/member-invitations');
  for (const inv of invitations) await api('POST', `/api/v1/me/member-invitations/${inv.id}/accept`);
  await api('POST', '/api/v1/auth/login', SAM);

  const task = (title, offset, who) => api('POST', '/api/v1/tasks', { title, project_id: home, ...(offset !== null && { due: { date: day(offset) } }), ...(who && { assignee_id: who }) });
  await task('Book the boiler service', 2, null);
  await task('Fix the bathroom tap', null, null);
  await task('Pay the council tax', 1, sam.id);
  await task('Renew the car insurance', 6, sam.id);
  await task('Take the bottles to recycling', 0, alex.id);
  await task('Order the school shoes', 3, alex.id);
  await task('Call the plumber back', 1, alex.id);

  // A weekly checklist: Weekly review with its subtasks, two of them already ticked.
  review = await api('POST', '/api/v1/tasks', { title: 'Weekly review', due: { date: day((5 - new Date().getUTCDay() + 7) % 7 || 7) }, recurrence: 'every friday' });
  const steps = ['Empty the Inbox', 'Look at next week', 'Check the waiting-for list', 'Pick three things for Monday'];
  for (const [i, title] of steps.entries()) {
    const sub = await api('POST', '/api/v1/tasks', { title, parent_id: review.id });
    if (i < 2) await api('PATCH', `/api/v1/tasks/${sub.id}`, { completed_at: Date.now() - 3600_000 });
  }
}

export async function scenes({ page, shot, base }) {
  // Home as a board, then Columns › Assignee in the project's menu.
  await page.goto(`${base}/project/${home}`);
  await page.getByText('Call the plumber back').waitFor();
  await page.getByRole('button', { name: 'Hide sidebar' }).click();
  await page.getByRole('button', { name: /^Display options/ }).click();
  await page.getByRole('radio', { name: 'Board' }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Project menu', exact: true }).click();
  await page.getByRole('menuitem', { name: /^Columns/ }).click();
  await page.getByRole('menuitemcheckbox', { name: 'Assignee' }).click();
  await page.getByText('Unassigned').first().waitFor();
  await page.keyboard.press('Escape');
  await page.keyboard.press('Escape');
  await page.getByRole('menu').waitFor({ state: 'detached' });
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(640, 760);
  await page.waitForTimeout(800);
  await shot('board-by-person', {
    alt: 'The shared Home project as a board with a column per person: Unassigned with Book the boiler service and Fix the bathroom tap, Alex with three tasks such as Take the bottles to recycling, and Sam with Pay the council tax and Renew the car insurance.',
    clip: { x: 0, y: 0, width: 1280, height: 400 },
  });

  // Weekly review open, with Reopen subtasks when it repeats ticked under its rule.
  await page.goto(`${base}/task/${review.id}`);
  await page.getByText('Pick three things for Monday').first().waitFor();
  await page.getByRole('button', { name: /^Repeat:/ }).first().focus();
  await page.keyboard.press('Enter');
  // A rule that is one of the common ones shows the list; Custom… shows the rule and its options.
  await page.getByText('Custom…').click();
  const reopen = page.getByLabel('Reopen subtasks when it repeats');
  await reopen.click();
  await page.waitForFunction(() => document.querySelector('input[type=checkbox]:checked'));
  await page.waitForTimeout(800);
  await shot('reopen-subtasks', {
    alt: 'Weekly review, due Friday and repeating every week on Friday, with its When editor open on Repeat: the common rules, the rule every friday with its next dates, and the ticked box Reopen subtasks when it repeats. Beside it, its four subtasks, Empty the Inbox and Look at next week already ticked.',
  });
}
