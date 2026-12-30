// The pictures of "OpenTodo 1.34": the owner's switch for reminders on time on the iPhone,
// with the line on who wakes the phone, and a person's page with the days you were in touch.
// Example people and data only.
//
//   ./opentodo (1.34.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.34.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-34-0

const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
let marco;

export async function seed(api) {
  const ts = Date.now();
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `post-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  // People is off by default (docs/people): turn it on, with one circle.
  const close = `c-close-${ts}`;
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    op('circle', close, 'name', 'Close friends'), op('circle', close, 'color', '#14b8a6'), op('circle', close, 'every', 14), op('circle', close, 'position', 0), op('circle', close, 'created_at', ts),
  ] });
  ({ id: marco } = await api('POST', '/api/v1/people', {
    name: 'Marco Rossi', nickname: 'Marco', circle_ids: [close], lives_in: 'Lisbon', timezone: 'Europe/Lisbon',
  }));
  for (const [on, how, what] of [
    [day(-30), 'met', 'Dinner at Giulia\'s, the new flat'],
    [day(-16), 'message', 'Photos from the trip'],
    [day(-3), 'call', 'His new job, and the summer house in August'],
  ]) await api('POST', `/api/v1/people/${marco}/history`, { on, how, what });
  // The owner allows reminders on time through the relay (docs/push-relay).
  await api('PUT', '/api/v1/settings/push/apple-relay', { enabled: true });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/settings/notifications/channels`);
  const heading = page.getByRole('heading', { level: 2, name: 'iPhone app' });
  await heading.waitFor();
  await page.getByRole('switch', { name: "Push through OpenTodo's relay" }).waitFor();
  await heading.evaluate((el) => el.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(600);
  const main = await page.locator('main').boundingBox();
  const top = await heading.boundingBox();
  await shot('iphone-push', {
    alt: 'Settings, Delivery channels, the iPhone app card: Push through OpenTodo\'s relay is on, at push.open-todo.app, with the line "The relay and Apple wake iPhones but never see a task, a name or an account."',
    clip: { x: main.x, y: Math.max(0, top.y - 20), width: main.width, height: 200 },
  });

  await page.goto(`${base}/people`);
  await page.getByText('Marco Rossi').first().click();
  await page.getByText('His new job, and the summer house in August').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('in-touch', {
    alt: 'Marco Rossi\'s page with the days you were in touch: a call three days ago about his new job and the summer house, a message with photos from the trip, and dinner at Giulia\'s new flat a month ago.',
  });
}
