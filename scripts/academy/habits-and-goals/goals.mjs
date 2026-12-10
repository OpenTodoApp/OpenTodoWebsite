// Habits and goals, lesson 4: "Goals that track themselves". Sam has a running habit with four weeks of
// check-ins and a Race prep project with half of its tasks done. The clip creates the goal "Run a
// half marathon" with its dates and a tracker on Today, then links the habit and the project, and
// the goal's progress comes from them. The shots: the goal's page, and Today with its tracker.
// Example data only.
import crypto from 'node:crypto';

let dates;

/** The app's name-based ids (sync protocol): an occurrence record is NameID("occurrence", series + ":" + date). */
function nameId(ns, value) {
  const b = crypto.createHash('sha256').update(`${ns}:${value}`).digest().subarray(0, 16);
  b[6] = (b[6] & 15) | 128;
  b[8] = (b[8] & 63) | 128;
  const h = b.toString('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export async function seed(api, { day }) {
  dates = { start: day(-28), target: day(63) };
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const op = (entity, entityId, field, value) => ({ id: crypto.randomUUID(), entity, entityId, field, value, ts: ts++, device });
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op('user_prefs', 'me', 'habits', 'on'), op('user_prefs', 'me', 'goals', 'on')], features: ['push_only'] });

  const run = await api('POST', '/api/v1/tasks', { title: 'Run', due: { date: day(-28) }, recurrence: 'every day', habit: true, habit_target: 3, habit_period: 'week', habit_tiny: 'Shoes on, out the door', habit_color: '#2563eb' });
  const { id: prep } = await api('POST', '/api/v1/projects', { name: 'Race prep', color: '#ea580c' });
  const tasks = [];
  for (const title of ['Sign up for the race', 'Buy running shoes', 'Plan the long runs', 'Book a sports massage', 'Try the race-day breakfast', 'Print the route'])
    tasks.push(await api('POST', '/api/v1/tasks', { title, project_id: prep }));

  const ops = [];
  for (const offset of [-27, -25, -22, -20, -18, -15, -13, -11, -8, -6, -4, -1]) {
    const date = day(offset);
    const fields = {
      title: 'Run', project_id: null, parent_id: null, priority: 4, labels: [], position: run.position, created_at: run.created_at, deleted_at: null,
      recurrence: null, series_id: run.id, due: { date }, occurrence_date: date, completed_at: Date.parse(`${date}T07:15:00Z`), skipped: false, tiny: false,
    };
    for (const [field, value] of Object.entries(fields)) ops.push(op('task', nameId('occurrence', `${run.id}:${date}`), field, value));
  }
  ops.push(op('task', run.id, 'due', { date: day(0) }));
  for (const t of tasks.slice(0, 3)) ops.push(op('task', t.id, 'completed_at', Date.parse(`${day(-10)}T18:00:00Z`)));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/goals`);
  await page.getByRole('button', { name: 'New goal' }).first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('new-goal', async ({ page: p, step }) => {
    await p.goto(`${base}/goals`);
    await p.getByRole('button', { name: 'New goal' }).first().waitFor();
    await p.waitForTimeout(800);
    const d = p.getByRole('dialog', { name: 'New goal' });
    await step('In Goals, select New goal and name it', async () => {
      await p.getByRole('button', { name: 'New goal' }).first().click();
      await d.locator('[data-goal-title]').fill('Run a half marathon');
    });
    await step('Give it a start and a target date', async () => {
      await d.locator('[data-goal-start]').fill(dates.start);
      await d.locator('[data-goal-target]').fill(dates.target);
    });
    await step('Pin its tracker to Today, then Create goal', async () => {
      await d.getByRole('switch', { name: 'Pin tracker to Today' }).click();
      await d.getByRole('button', { name: 'Create goal' }).click();
      await p.getByText('Run a half marathon').first().click();
      await p.getByRole('combobox', { name: 'Link type' }).waitFor();
    });
    await step('Link the habit that moves it', async () => {
      await p.getByRole('combobox', { name: 'Link type' }).selectOption('habit');
      await p.getByRole('combobox', { name: 'Target' }).selectOption({ label: 'Run' });
      await p.getByRole('button', { name: 'Link', exact: true }).click();
      await p.waitForTimeout(600);
    });
    await step('And the project: its progress fills in', async () => {
      await p.getByRole('combobox', { name: 'Link type' }).selectOption('project');
      await p.getByRole('combobox', { name: 'Target' }).selectOption({ label: 'Race prep' });
      await p.getByRole('button', { name: 'Link', exact: true }).click();
      await p.waitForTimeout(1200);
    });
  }, { poster: 4 });

  await page.goto(`${base}/goals`);
  await page.getByText('Run a half marathon').first().click();
  await page.getByText('Race prep').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1200);
  await shot('goal', {
    alt: 'The goal Run a half marathon, from 3 February to 5 May: Progress 75%, Pace On pace with 31% expected, 2 linked items, and a chart of progress against pace. Under Breakdown, the Race prep project at 3 of 6 tasks, 50%, and the Run habit at 4 of 4, 100%, each with weight 1 and Remove; below, the fields to link another item.',
  });

  await page.goto(`${base}/today`);
  await page.getByText('Run a half marathon').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('today', {
    alt: 'Today with the Run habit card, 0 of 3 this week, and under Goals the tracker Run a half marathon at 75%, with a dot for on pace.',
  });
}
