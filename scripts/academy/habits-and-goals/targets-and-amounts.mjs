// Habits and goals, lesson 2: "Three times a week, or eight glasses a day". Sam goes to the gym three
// times a week, with three weeks of check-ins. The clip starts "Drink water", eight glasses a day, and
// adds glasses from Today. The shots: the Habits screen with both, and Today's water card. Example data only.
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

  const gym = await api('POST', '/api/v1/tasks', { title: 'Gym', due: { date: day(-21) }, recurrence: 'every day', habit: true, habit_target: 3, habit_period: 'week', habit_tiny: 'Ten minutes on the bike', habit_color: '#ea580c' });
  await api('POST', '/api/v1/tasks', { title: 'Renew the gym card', due: { date: day(0) } });

  const ops = [];
  for (const offset of [-20, -18, -16, -13, -11, -9, -6, -4, -2]) {
    const date = day(offset);
    const fields = {
      title: 'Gym', project_id: null, parent_id: null, priority: 4, labels: [], position: gym.position, created_at: gym.created_at, deleted_at: null,
      recurrence: null, series_id: gym.id, due: { date }, occurrence_date: date, completed_at: Date.parse(`${date}T18:30:00Z`), skipped: false, tiny: false,
    };
    for (const [field, value] of Object.entries(fields)) ops.push(op('task', nameId('occurrence', `${gym.id}:${date}`), field, value));
  }
  ops.push(op('task', gym.id, 'due', { date: day(0) }));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/habits`);
  await page.getByText('Gym').first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('amount', async ({ page: p, step }) => {
    await p.goto(`${base}/habits`);
    await p.getByText('Gym').first().waitFor();
    await p.waitForTimeout(800);
    await step('Select New habit and name it', async () => {
      await p.locator('[data-new-habit]').first().click();
      await p.getByLabel('Title').fill('Drink water');
    });
    await step('Set an amount per day and its unit', async () => {
      await p.getByLabel('Amount per day').fill('8');
      await p.getByLabel('Unit', { exact: true }).fill('glasses');
    });
    await step('Create habit', async () => {
      await p.getByRole('button', { name: 'Create habit' }).click();
      await p.getByText('Drink water').first().waitFor();
      await p.waitForTimeout(600);
    });
    await step('On Today, each press adds a glass', async () => {
      await p.goto(`${base}/today`);
      const check = p.locator('[data-today-habits] li', { hasText: 'Drink water' }).locator('[data-strip-check]');
      await check.waitFor();
      for (let i = 0; i < 3; i++) { await check.click(); await p.waitForTimeout(500); }
      await p.waitForTimeout(800);
    });
  }, { poster: 3 });

  await page.goto(`${base}/habits`);
  await page.getByText('Drink water').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('board', {
    alt: 'The Habits screen: Drink water, 3 of 8 glasses, its mark for today a third filled; Gym, 0 of 3 this week, with three check-ins and rest days between them on the days before, and a streak of 3.',
  });

  await page.goto(`${base}/today`);
  await page.getByText('Renew the gym card').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('today', {
    alt: 'Today with the habit cards Drink water, 3 of 8 glasses, and Gym, 0 of 3 this week, above the task Renew the gym card.',
  });
}
