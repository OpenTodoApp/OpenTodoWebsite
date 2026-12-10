// Idea "Run three times a week": a habit with a weekly target and five weeks of runs. Example data only.
import crypto from 'node:crypto';

let run;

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

  // The habit started five weeks before the clock's Monday.
  run = await api('POST', '/api/v1/tasks', { title: 'Run', due: { date: day(-35) }, recurrence: 'every day', habit: true, habit_target: 3, habit_period: 'week', habit_tiny: 'Shoes on, out the door', habit_color: '#2563eb' });
  // Past check-ins are written as the app writes them (an occurrence record per day): the server's
  // log route refuses dates after its own today, which the fixed clock is.
  const ran = [-34, -32, -29, -27, -24, -22, -20, -17, -15, -13, -10, -8, -6, -5, -3, -1, 0];
  const tiny = new Set([-20]);
  const ops = [];
  for (const offset of ran) {
    const date = day(offset);
    const fields = {
      title: 'Run', project_id: null, parent_id: null, priority: 4, labels: [], position: run.position, created_at: run.created_at, deleted_at: null,
      recurrence: null, series_id: run.id, due: { date }, occurrence_date: date, completed_at: Date.parse(`${date}T07:15:00Z`), skipped: false, tiny: tiny.has(offset),
    };
    for (const [field, value] of Object.entries(fields)) ops.push(op('task', nameId('occurrence', `${run.id}:${date}`), field, value));
  }
  // This morning's run is checked in too, so the habit's next day is tomorrow.
  ops.push(op('task', run.id, 'due', { date: day(1) }));
  await api('POST', '/api/v1/sync', { device, cursor: 0, ops, features: ['push_only'] });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/habits/${run.id}`);
  await page.getByText('Strength').first().waitFor();
  await page.getByRole('button', { name: 'Done today' }).first().waitFor();
  await page.waitForTimeout(800);
  await shot('run-habit', {
    alt: 'The Run habit in OpenTodo, 3 times a week: a streak of 5 weeks, 1 of 3 this week, March with Sunday and this Monday checked, runs on every weekday but Saturday, and five weeks of runs in the year grid.',
    clip: { x: 268, y: 0, width: 1012, height: 632 },
  });
}
