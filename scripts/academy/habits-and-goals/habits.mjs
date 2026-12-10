// Habits and goals, lesson 1: "Habits that survive a bad week". Sam keeps two habits with a few weeks of
// check-ins, and the clip starts a third from the Habits screen: a title, the tiny version for hard
// days, the routine it follows and the part of the day. The shots: the Habits screen's week board,
// and Today with a card per habit due today. Example data only.
import crypto from 'node:crypto';

/** The app's name-based ids (sync protocol): an occurrence record is NameID("occurrence", series + ":" + date). */
function nameId(ns, value) {
  const b = crypto.createHash('sha256').update(`${ns}:${value}`).digest().subarray(0, 16);
  b[6] = (b[6] & 15) | 128;
  b[8] = (b[8] & 63) | 128;
  const h = b.toString('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

export async function seed(api, { day }) {
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const op = (entity, entityId, field, value) => ({ id: crypto.randomUUID(), entity, entityId, field, value, ts: ts++, device });
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op('user_prefs', 'me', 'habits', 'on')], features: ['push_only'] });

  const stretch = await api('POST', '/api/v1/tasks', { title: 'Stretch for five minutes', due: { date: day(-21) }, recurrence: 'every day', habit: true, habit_tiny: 'One stretch', habit_anchor: 'After morning coffee', habit_color: '#16a34a' });
  const walk = await api('POST', '/api/v1/tasks', { title: 'Walk at lunch', due: { date: day(-21) }, recurrence: 'every day', habit: true, habit_target: 4, habit_period: 'week', habit_tiny: 'Round the block', habit_color: '#2563eb' });
  await api('POST', '/api/v1/tasks', { title: 'Pay the electricity bill', due: { date: day(0) } });

  // Past check-ins, written as the app writes them (an occurrence record per day): the server's log
  // route refuses dates after its own today, which the fixed clock is.
  const ops = [];
  const checkIn = (habit, offset, tiny = false) => {
    const date = day(offset);
    const fields = {
      title: habit.title, project_id: null, parent_id: null, priority: 4, labels: [], position: habit.position, created_at: habit.created_at, deleted_at: null,
      recurrence: null, series_id: habit.id, due: { date }, occurrence_date: date, completed_at: Date.parse(`${date}T08:00:00Z`), skipped: false, tiny,
    };
    for (const [field, value] of Object.entries(fields)) ops.push(op('task', nameId('occurrence', `${habit.id}:${date}`), field, value));
  };
  for (let i = -21; i < 0; i++) if (i !== -9) checkIn(stretch, i, i === -4);
  for (const i of [-20, -18, -17, -15, -13, -11, -10, -8, -6, -4, -3, -1]) checkIn(walk, i);
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
  // Both start again today.
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op('task', stretch.id, 'due', { date: day(0) }), op('task', walk.id, 'due', { date: day(0) })], features: ['push_only'] });
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/habits`);
  await page.getByText('Stretch for five minutes').first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('new-habit', async ({ page: p, step }) => {
    await p.goto(`${base}/habits`);
    await p.getByText('Stretch for five minutes').first().waitFor();
    await p.waitForTimeout(800);
    await step('On the Habits screen, select New habit', async () => {
      await p.locator('[data-new-habit]').first().click();
      await p.getByLabel('Title').waitFor();
    });
    await step('Name it; Every day is already chosen', async () => {
      await p.getByLabel('Title').fill('Read before bed');
    });
    await step('Add the tiny version for hard days', async () => {
      await p.getByLabel('Minimum on hard days (tiny version)').fill('One page');
    });
    await step('Tie it to something you already do', async () => {
      await p.getByLabel('Routine trigger (habit stacking)').fill('After brushing my teeth');
    });
    await step('Choose Evening, then Create habit', async () => {
      await p.getByRole('radiogroup', { name: 'Part of the day' }).getByRole('radio', { name: 'Evening' }).click();
      await p.getByRole('button', { name: 'Create habit' }).click();
      await p.getByText('Read before bed').first().waitFor();
      await p.waitForTimeout(800);
    });
  }, { poster: 4 });

  await page.goto(`${base}/habits`);
  await page.getByText('Read before bed').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('week', {
    alt: 'The Habits screen: tiles for Today, Last 7 days and the longest streak, then the week board with a row per habit, Stretch for five minutes, Walk at lunch and Read before bed, each with a mark per day and its streak.',
  });

  await page.goto(`${base}/today`);
  await page.getByText('Pay the electricity bill').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('today', {
    alt: 'Today, opening with a card per habit due today, each with its ring and title, above the task Pay the electricity bill.',
  });
}
