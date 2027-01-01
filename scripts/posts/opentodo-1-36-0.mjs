// The pictures of "OpenTodo 1.36": one task for a whole circle in People, and a habit
// that comes back a few days after the last time. Example people and data only.
//
//   ./opentodo (1.36.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.36.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-36-0

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
let plants;

export async function seed(api) {
  const ts = Date.now();
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `post-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  // People is off by default for every account (docs/people): turn it on, and make a circle.
  const friends = `c-friends-${ts}`;
  const family = `c-family-${ts}`;
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    ...[[friends, 'Close friends', '#14b8a6', 14, 0], [family, 'Family', '#f97316', 7, 1]]
      .flatMap(([id, name, color, every, position]) => [op('circle', id, 'name', name), op('circle', id, 'color', color), op('circle', id, 'every', every), op('circle', id, 'position', position), op('circle', id, 'created_at', ts)]),
  ] });
  for (const [name, heard, email] of [['Marco Rossi', -20, 'marco@example.com'], ['Giulia Rossi', -6, ''], ['Yuki Tanaka', -30, 'yuki@example.com'], ['Sam Okafor', -4, '']]) {
    await api('POST', '/api/v1/people', { name, circle_ids: [friends], heard_on: day(heard), ...(email && { emails: [email] }) }).catch(() => api('POST', '/api/v1/people', { name, circle_ids: [friends], heard_on: day(heard) }));
  }
  for (const [name, heard] of [['Mum', -3], ['Tom Berg', -1]]) await api('POST', '/api/v1/people', { name, circle_ids: [family], heard_on: day(heard) });

  // A habit every few days, counted from the last time (docs/habit-targets).
  const { workspaces } = await api('GET', '/api/v1/workspaces');
  const ws = workspaces.find((w) => w.default);
  await api('PATCH', `/api/v1/workspaces/${encodeURIComponent(ws.id)}`, { features: { habits: true } }).catch(() => {});
  ({ id: plants } = await api('POST', '/api/v1/tasks', { title: 'Water the plants', recurrence: 'every 3 days after completion', habit: true, habit_color: '#22c55e', due: { date: day(-9) } }));
  for (const d of [-9, -5, -2]) await api('POST', `/api/v1/habits/${plants}/log`, { state: 'done', date: day(d) });
  await api('PATCH', `/api/v1/tasks/${plants}`, { due: { date: day(1) } }).catch(() => {});
  for (const [title, rule, color] of [['Stretch', 'every day', '#3b82f6'], ['Call a friend', 'every week', '#f59e0b']]) {
    await api('POST', '/api/v1/tasks', { title, recurrence: rule, habit: true, habit_color: color, due: { date: day(0) } });
  }
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people`);
  await page.getByText('Close friends').first().waitFor();
  await page.waitForTimeout(800);
  await page.getByRole('radio', { name: 'Circles' }).or(page.getByRole('tab', { name: 'Circles' })).first().click();
  await page.waitForTimeout(800);
  await page.getByRole('button', { name: 'Actions for Close friends' }).first().click();
  await page.locator('[data-circle-task]').first().click();
  await page.locator('[data-circle-task-title]').first().fill('Wish a happy new year');
  await page.waitForTimeout(1000);
  await shot('circle-task', {
    alt: 'People with the circles Close friends and Family, and beside them Task for everyone: the title "Wish a happy new year" and Marco Rossi, Giulia Rossi, Yuki Tanaka and Sam Okafor ticked, 4/4.',
  });
  await page.keyboard.press('Escape');

  await page.goto(`${base}/habits/${plants}`);
  await page.getByText('Water the plants').first().waitFor();
  await page.waitForTimeout(1200);
  const m = await page.locator('main').boundingBox();
  await shot('habit-every-few-days', {
    clip: { x: m.x, y: m.y, width: m.width, height: 255 },
    alt: 'The habit Water the plants, "Every 3 days after the last time", with Check in early, Tiny version and Invite a partner, above its streak, best, strength, last 30 days and total.',
  });
}
