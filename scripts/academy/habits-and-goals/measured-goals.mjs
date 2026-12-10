// Habits and goals, lesson 5: "Goals you measure by hand". Sam's goal "A healthier year" has a
// sub-goal "Weigh 76 kg", measured by hand with four weigh-ins, that counts towards it. The clip creates
// "Read 12 books", a total, and logs the first book. The shots: the weight goal's page with its metric
// history, and the parent goal with its sub-goals. Example data only.
import crypto from 'node:crypto';

let dates;

export async function seed(api, { day }) {
  dates = { start: day(-60), target: day(300) };
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const op = (entity, entityId, field, value) => ({ id: crypto.randomUUID(), entity, entityId, field, value, ts: ts++, device });
  const ops = [op('user_prefs', 'me', 'goals', 'on')];
  const put = (entity, fields) => {
    const id = crypto.randomUUID();
    for (const [field, value] of Object.entries({ ...fields, created_at: Date.now(), position: ts })) ops.push(op(entity, id, field, value));
    return id;
  };
  const year = put('goal', { title: 'A healthier year', start_date: day(-60), target_date: day(300), color: '#16a34a' });
  const weight = put('goal', {
    title: 'Weigh 76 kg', start_date: day(-60), target_date: day(120), parent_id: year, counts_towards_parent: true,
    metric_kind: 'latest', metric_start: 84, metric_target: 76, metric_unit: 'kg',
  });
  const steps = put('goal', { title: 'Walk 8,000 steps a day', start_date: day(-30), target_date: day(150), parent_id: year, counts_towards_parent: true, metric_kind: 'running_average', metric_start: 5000, metric_target: 8000, metric_unit: 'steps', metric_window_weeks: 4 });
  for (const [offset, value, note] of [[-56, 84, ''], [-35, 82.6, ''], [-14, 81.2, 'After the holidays'], [-2, 80.4, '']])
    put('goal_metric_entry', { goal_id: weight, date: day(offset), value, note });
  for (const [offset, value] of [[-27, 7400], [-20, 8300], [-13, 8600], [-6, 8100]])
    put('goal_metric_entry', { goal_id: steps, date: day(offset), value, note: '' });
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/goals`);
  await page.getByText('A healthier year').first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  await clip('count-books', async ({ page: p, step }) => {
    await p.goto(`${base}/goals`);
    await p.getByText('A healthier year').first().waitFor();
    await p.waitForTimeout(800);
    const d = p.getByRole('dialog', { name: 'New goal' });
    await step('Select New goal, name it and give it dates', async () => {
      await p.getByRole('button', { name: 'New goal' }).first().click();
      await d.locator('[data-goal-title]').fill('Read 12 books');
      await d.locator('[data-goal-start]').fill(dates.start);
      await d.locator('[data-goal-target]').fill(dates.target);
    });
    await step('Choose Total under Manual metric, then the target', async () => {
      await d.locator('[data-goal-metric-kind]').selectOption('total');
      await d.getByLabel('Start', { exact: true }).fill('0');
      await d.getByLabel('Target', { exact: true }).fill('12');
      await d.getByLabel('Unit').fill('books');
    });
    await step('Create goal and open it', async () => {
      await d.getByRole('button', { name: 'Create goal' }).click();
      await p.getByText('Read 12 books').first().click();
      await p.getByRole('region', { name: 'Metric history' }).waitFor();
    });
    await step('Log each book as an entry', async () => {
      const h = p.getByRole('region', { name: 'Metric history' });
      await h.getByPlaceholder('books').fill('1');
      await h.getByPlaceholder('Note (optional)').fill('The Left Hand of Darkness');
      await h.getByRole('button', { name: 'Log entry' }).click();
      await p.waitForTimeout(1200);
    });
  }, { poster: 3 });

  await page.goto(`${base}/goals`);
  await page.getByText('Weigh 76 kg').first().click();
  await page.getByRole('region', { name: 'Metric history' }).waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1200);
  await shot('metric', {
    alt: "The goal Weigh 76 kg: Progress 45%, On pace with 33% expected, the chart of progress against pace, the metric from 80.4 to 76 kg under Breakdown, then Metric history with the fields to log a value and four weigh-ins from 84 kg down to 80.4 kg, one with the note After the holidays.",
  });

  await page.goto(`${base}/goals`);
  await page.getByText('A healthier year').first().click();
  await page.getByRole('region', { name: 'Sub-goals' }).waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1200);
  await shot('sub-goals', {
    alt: "The goal A healthier year: Progress 60%, On pace, and under Breakdown and Sub-goals its two sub-goals, Walk 8,000 steps a day at 75% and Weigh 76 kg at 45%, each with weight 1.",
  });
}
