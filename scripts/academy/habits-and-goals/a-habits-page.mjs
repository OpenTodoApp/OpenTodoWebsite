// Habits and goals, lesson 3: "A habit's page, and the days you missed". Sam has read before bed for
// five weeks, once with only the tiny version, and forgot to log one evening two days ago. The clip
// opens the habit's page and marks that day done from the month. The shots: the page, and the day's
// menu. Example data only.
import crypto from 'node:crypto';

let missed;

/** The app's name-based ids (sync protocol): an occurrence record is NameID("occurrence", series + ":" + date). */
function nameId(ns, value) {
  const b = crypto.createHash('sha256').update(`${ns}:${value}`).digest().subarray(0, 16);
  b[6] = (b[6] & 15) | 128;
  b[8] = (b[8] & 63) | 128;
  const h = b.toString('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

/** The month grid's name for a day: "27 February, missed". */
const dayName = (iso, state) => `${Number(iso.slice(8, 10))} ${new Date(`${iso}T12:00:00Z`).toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' })}, ${state}`;

export async function seed(api, { day }) {
  missed = day(-2);
  const device = `academy-seed:${crypto.randomUUID()}`;
  let ts = Date.now();
  const op = (entity, entityId, field, value) => ({ id: crypto.randomUUID(), entity, entityId, field, value, ts: ts++, device });
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops: [op('user_prefs', 'me', 'habits', 'on')], features: ['push_only'] });

  const read = await api('POST', '/api/v1/tasks', {
    title: 'Read before bed', due: { date: day(-35) }, recurrence: 'every day', habit: true,
    habit_tiny: 'One page', habit_anchor: 'After brushing my teeth', habit_color: '#7c3aed',
    description: 'Thirty minutes without the phone makes the next morning easier.',
  });
  const ops = [];
  for (let i = -35; i < 0; i++) {
    if (i === -2 || i === -19) continue;
    const date = day(i);
    const fields = {
      title: read.title, project_id: null, parent_id: null, priority: 4, labels: [], position: read.position, created_at: read.created_at, deleted_at: null,
      recurrence: null, series_id: read.id, due: { date }, occurrence_date: date, completed_at: Date.parse(`${date}T21:30:00Z`), skipped: false, tiny: i === -12 || i === -7,
    };
    for (const [field, value] of Object.entries(fields)) ops.push(op('task', nameId('occurrence', `${read.id}:${date}`), field, value));
  }
  ops.push(op('task', read.id, 'due', { date: day(0) }));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function scenes({ page, shot, clip, base }) {
  await page.goto(`${base}/habits`);
  await page.getByText('Read before bed').first().waitFor();
  await page.waitForTimeout(1500);
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();

  const open = async (p) => {
    await p.goto(`${base}/habits`);
    await p.getByText('Read before bed').first().waitFor();
    await p.waitForTimeout(600);
    await p.locator('[data-habit-row]', { hasText: 'Read before bed' }).getByText('Read before bed').first().click();
    await p.getByRole('region', { name: 'Month' }).waitFor();
  };

  await clip('fix-a-day', async ({ page: p, step }) => {
    await step("Open the habit's page from its title", async () => { await open(p); await p.waitForTimeout(600); });
    await step('In the month, select the day you forgot', async () => {
      await p.getByRole('region', { name: 'Month' }).getByRole('button', { name: dayName(missed, 'missed'), exact: true }).click();
      await p.getByRole('menu').getByText('Done', { exact: true }).waitFor();
    });
    await step('Choose Done: the day counts again', async () => {
      await p.getByRole('menu').getByText('Done', { exact: true }).click();
      await p.waitForTimeout(1200);
    });
  }, { poster: 2 });

  await open(page);
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1200);
  await shot('page', {
    alt: "The page of the habit Read before bed, Every day after brushing my teeth: Check in, Tiny version and Skip; tiles for Streak 18 days, Best 18 days, Strength 83 and Last 30 days 28 of 29; the month of March with the days kept; By weekday; the last 53 weeks; and the habit's note.",
  });

  await page.getByRole('region', { name: 'Month' }).getByRole('button', { name: dayName(missed, 'done'), exact: true }).click();
  await page.getByRole('menu').getByText('Clear', { exact: true }).waitFor();
  await page.waitForTimeout(600);
  await shot('day-menu', {
    alt: 'A past day in the month, opened: Done, ticked, then Tiny version, Skipped, Clear and Note…',
  });
  await page.keyboard.press('Escape');
}
