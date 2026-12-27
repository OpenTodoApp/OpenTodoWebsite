// Idea "Do a habit with a friend": Run done together with a partner on the same server, both done
// today, his words and a sealed note. Example people and data only.
//
// Partners are server state on the server's own day, so the check-ins are logged on the server's
// dates and the partner's page is read from them.

const PASSWORD = 'a long example passphrase';
const serverDay = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
export const clock = 'server';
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

async function habit(call, title, color, kept, today = true) {
  const h = await call('POST', '/api/v1/tasks', { title, recurrence: 'every day', habit: true, habit_color: color, due: { date: serverDay(-6) } });
  for (const n of kept) await call('POST', `/api/v1/habits/${h.id}/log`, { state: 'done', date: serverDay(n) });
  await call('PATCH', `/api/v1/tasks/${h.id}`, { due: { date: serverDay(0) } });
  if (today) await call('POST', `/api/v1/habits/${h.id}/log`, { state: 'done', date: serverDay(0) });
  return h.id;
}

export async function seed(api) {
  const base = process.env.OPENTODO_URL ?? 'http://127.0.0.1:8080';
  const bob = await member(api, base, 'Bob Okafor', 'bob@example.com');
  const mine = await habit(api, 'Run', '#3b82f6', [-6, -5, -3, -2, -1]);
  const his = await habit(bob, 'Run', '#3b82f6', [-6, -4, -3, -1]);
  await api('POST', `/api/v1/habits/${mine}/partners`, { email: 'bob@example.com', mode: 'together' });
  const { id } = (await bob('GET', '/api/v1/habit-partners')).partners.find((x) => x.status === 'received');
  await bob('POST', `/api/v1/habit-partners/${id}/accept`, { habit_id: his });
  await bob('POST', `/api/v1/habit-partners/${id}/cheers`, { text: 'Rain and you still went. Hero 🌧️' });
  await bob('POST', `/api/v1/habit-partners/${id}/cheers`, { kind: 'sealed', text: 'Dinner is on me', after_days: 3 });
  partnership = id;
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/habits/with/${partnership}`);
  await page.locator('[data-two-rings="joined"]').waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('habit-together', {
    alt: 'Run, done with Bob Okafor: two blue rings joined with a check, both done today, the week of both of them, emoji and a field to write to him, a sealed note that opens after 3 more days and his message "Rain and you still went. Hero".',
  });

}
