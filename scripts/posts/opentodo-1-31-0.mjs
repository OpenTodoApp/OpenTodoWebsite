// The pictures of "OpenTodo 1.30": Run done together with a partner (two rings joined, his words
// and a sealed note), and the calmer Month. Example people and data only.
//
//   ./opentodo (1.31.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.31.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-31-0

const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
const PASSWORD = 'a long example passphrase';
let partnership;

/** A second account on the same server, signed in with its own cookie. */
async function member(api, base, name, email) {
  const { link } = await api('POST', '/api/v1/invitations', { email });
  let cookie = '';
  const call = async (method, url, body) => {
    const res = await fetch(base + url, {
      method,
      headers: { Origin: new URL(base).origin, ...(cookie && { Cookie: cookie }), ...(body !== undefined && { 'Content-Type': 'application/json' }) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const session = (res.headers.getSetCookie?.() ?? []).find((c) => c.startsWith('opentodo_session='));
    if (session) cookie = session.split(';')[0];
    const text = await res.text();
    if (!res.ok) throw new Error(`${method} ${url} -> ${res.status} ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
  };
  await call('POST', '/api/v1/auth/register', { email, name, password: PASSWORD, invitation: link.split('/invite/')[1] });
  return call;
}

/** A daily Run habit kept on the given days (offsets from today) and today. */
async function run(call, kept) {
  const h = await call('POST', '/api/v1/tasks', { title: 'Run', recurrence: 'every day', habit: true, habit_color: '#3b82f6', due: { date: day(-6) } });
  for (const n of kept) await call('POST', `/api/v1/habits/${h.id}/log`, { state: 'done', date: day(n) });
  await call('PATCH', `/api/v1/tasks/${h.id}`, { due: { date: day(0) } });
  await call('POST', `/api/v1/habits/${h.id}/log`, { state: 'done', date: day(0) });
  return h.id;
}

export async function seed(api) {
  const base = process.env.OPENTODO_URL ?? 'http://127.0.0.1:8080';
  const bob = await member(api, base, 'Bob Okafor', 'bob@example.com');
  for (const call of [api, bob]) {
    const { workspaces } = await call('GET', '/api/v1/workspaces');
    const ws = workspaces.find((w) => w.default);
    await call('PATCH', `/api/v1/workspaces/${encodeURIComponent(ws.id)}`, { features: { habits: true } }).catch(() => {});
  }
  const mine = await run(api, [-6, -5, -3, -2, -1]);
  const his = await run(bob, [-6, -4, -3, -1]);
  await api('POST', `/api/v1/habits/${mine}/partners`, { email: 'bob@example.com', mode: 'together' });
  const { id } = (await bob('GET', '/api/v1/habit-partners')).partners.find((x) => x.status === 'received');
  await bob('POST', `/api/v1/habit-partners/${id}/accept`, { habit_id: his });
  await bob('POST', `/api/v1/habit-partners/${id}/cheers`, { text: 'Rain and you still went. Hero 🌧️' });
  await bob('POST', `/api/v1/habit-partners/${id}/cheers`, { kind: 'sealed', text: 'Dinner is on me', after_days: 3 });
  partnership = id;

  // A month with a few plans and a repeating task, for the calmer calendar.
  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  const { id: work } = await api('POST', '/api/v1/projects', { name: 'Work', color: '#8b5cf6' });
  for (const [title, project, date, time] of [
    ['Dentist', home, day(1), '09:30'],
    ['Book the train to Turin', home, day(3)],
    ['Quarterly review', work, day(2), '14:00'],
    ['Send the invoice', work, day(5)],
    ['Bins out', home, day(0)],
    ['Call Ana', home, day(8)],
    ['Team lunch', work, day(9), '12:30'],
    ['Renew passport', home, day(12)],
    ['Plan the spring garden', home, day(15)],
  ]) await api('POST', '/api/v1/tasks', { title, project_id: project, due: { date, ...(time && { time }) } });
  await api('POST', '/api/v1/tasks', { title: 'Water the plants', project_id: home, recurrence: 'every week', due: { date: day(0) } });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/habits/with/${partnership}`);
  await page.locator('[data-two-rings="joined"]').waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('habit-partners', {
    alt: 'Run, done with Bob Okafor: two blue rings joined with a check, the days kept together, the week of both of them, emoji and a field to write to him, a sealed note waiting and his message "Rain and you still went. Hero".',
  });

  await page.goto(`${base}/calendar`);
  await page.getByRole('button', { name: 'Month' }).first().click();
  await page.getByText('Quarterly review').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('calendar-month', {
    alt: 'The calendar in Month view: Day, Week and Month in the switch, today in a filled circle, and each task as a quiet line with a coloured dot for its project, such as Dentist, Quarterly review and Send the invoice.',
  });
}
