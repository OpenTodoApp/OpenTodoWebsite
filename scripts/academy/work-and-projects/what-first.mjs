// Keep work under control, lesson 3: "What first". Sam's Work project, where everything looks
// urgent. The clip gives the quarterly report priority 1, orders the project by urgency and opens
// Why here? on the top task. The shots: the list ordered by urgency with its scores and a saved
// view "Do now" from the Eisenhower matrix. Example data only.
import crypto from 'node:crypto';

let work, doNow;

export async function seed(api, { day }) {
  ({ id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#2563eb' }));
  const task = (title, priority, offset, estimate_minutes) =>
    api('POST', '/api/v1/tasks', { title, project_id: work, priority, ...(offset !== null && { due: { date: day(offset) } }), ...(estimate_minutes && { estimate_minutes }) });
  const tasks = [
    await task('Finish the quarterly report', 4, 2, 120),
    await task('Reply to Priya about the contract', 2, 0, 15),
    await task('Book the team lunch', 4, 0),
    await task('Prepare the slides for Thursday', 2, 3, 60),
    await task('Update the expenses sheet', 3, -1, 20),
    await task('Answer the office survey', 4, 1),
    await task('Read the new style guide', 4, null),
  ];
  // Written last week, as the app would have: the age part of the score stays small.
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const ops = tasks.map((t, i) => ({ id: crypto.randomUUID(), entity: 'task', entityId: t.id, field: 'created_at', value: Date.parse(`${day(-7 + (i % 4))}T10:00:00Z`), ts: ts++, device }));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
  ({ id: doNow } = await api('POST', '/api/v1/views', { name: 'Do now', query: '(p1 | p2) & due <= 3 days & open', group_by: 'none', sort_by: 'urgency', pinned: true }));
}

/** Opens Why here? for a task of the list, from its row menu. */
async function whyHere(p, title) {
  await p.getByText(title).first().hover();
  await p.getByRole('listitem').filter({ hasText: title }).getByRole('button', { name: 'More actions' }).click();
  await p.getByRole('menuitem', { name: /Why here/ }).click();
  await p.getByText('Why here?').first().waitFor();
}

export async function scenes({ page, shot, clip, base }) {
  await clip('urgency-order', async ({ page: p, step }) => {
    await p.goto(`${base}/project/${work}`);
    await p.getByText('Read the new style guide').waitFor();
    await p.waitForTimeout(600);
    await step('Everything looks urgent. Pick the one that matters', async () => {
      await p.getByText('Finish the quarterly report').hover();
      await p.getByRole('listitem').filter({ hasText: 'Finish the quarterly report' }).getByRole('button', { name: /^Priority:/ }).click();
      await p.getByRole('menuitemcheckbox', { name: 'P1' }).waitFor();
    });
    await step('Give it priority 1', async () => {
      await p.getByRole('menuitemcheckbox', { name: 'P1' }).click();
      await p.getByRole('button', { name: 'Finish the quarterly report Priority 1', exact: false }).first().waitFor();
      await p.mouse.move(700, 650);
    });
    await step('In Display options, order the list by Urgency', async () => {
      await p.getByRole('button', { name: 'Display options' }).click();
      await p.getByRole('combobox', { name: 'Order by' }).selectOption('Urgency');
      await p.waitForTimeout(500);
      await p.keyboard.press('Escape');
      await p.getByRole('button', { name: /^Urgency .*show why/ }).first().waitFor();
    });
    await step('What needs you first is on top, with its score', async () => {
      await p.mouse.move(700, 650);
    });
    await step('Why here? shows how the score adds up', async () => {
      await whyHere(p, 'Finish the quarterly report');
    });
  });

  // The list ordered by urgency, with Why here? open on the top task.
  await page.goto(`${base}/project/${work}`);
  await page.getByRole('button', { name: /^Urgency .*show why/ }).first().waitFor();
  await page.waitForTimeout(600);
  await whyHere(page, 'Finish the quarterly report');
  await page.mouse.move(640, 780);
  await page.waitForTimeout(400);
  await shot('scores', {
    alt: 'The Work project ordered by urgency: Finish the quarterly report on top with the score 13.9, then Reply to Priya about the contract, Prepare the slides for Thursday, Update the expenses sheet and the rest, each with its score at the end of the row; the Why here? popover lists Due in 2 d +7.89, Priority 1 +6.00 and Age 7 d +0.04, an urgency of 13.93.',
    clip: { x: 262, y: 0, width: 1018, height: 480 },
  });

  // A saved view: the "Do now" box of the Eisenhower matrix, ordered by urgency.
  await page.goto(`${base}/views/${doNow}`);
  await page.getByText('Reply to Priya about the contract').first().waitFor();
  await page.mouse.move(640, 780);
  await page.waitForTimeout(600);
  await shot('do-now', {
    alt: 'The saved view Do now, 3 tasks, with the conditions Any of 2 conditions, Due on or before 3 days from now and Open: Finish the quarterly report, Reply to Priya about the contract and Prepare the slides for Thursday, each with its urgency score, most urgent first.',
    clip: { x: 254, y: 0, width: 1026, height: 240 },
  });
}
