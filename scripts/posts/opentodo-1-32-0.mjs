// The pictures of "OpenTodo 1.32": People's Orbit, a person's page filled in (birthday,
// gift ideas, town and local time, ties, open tasks), whom to hear from in Today, and a
// project with a task closed as Won't do. Example people and data only.
//
//   ./opentodo (1.32.0) on a fresh data folder, or docker run --rm -p 8080:8080 -e OPENTODO_SETUP_CODE=off ghcr.io/opentodoapp/opentodo:1.32.0
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-32-0

const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);
// A yearly day n days from now, without a year (--MM-DD), or with one.
const yearly = (n, year) => { const d = day(n); return year ? `${year}${d.slice(4)}` : `--${d.slice(5)}`; };
let marco, project;

export async function seed(api) {
  const ts = Date.now();
  let n = 0;
  const op = (entity, entityId, field, value) => ({ id: `post-${ts}-${n++}`, entity, entityId, field, value, ts, device: 'recorder' });
  // People is off by default for every account (docs/people): turn it on, and make three circles.
  const circles = { family: `c-family-${ts}`, close: `c-close-${ts}`, old: `c-old-${ts}` };
  await api('POST', '/api/v1/sync', { device: 'recorder', cursor: 0, ops: [
    op('user_prefs', 'me', 'people', 'on'),
    ...[[circles.family, 'Family', '#f97316', 7, 0], [circles.close, 'Close friends', '#14b8a6', 14, 1], [circles.old, 'Old friends', '#8b5cf6', 90, 2]]
      .flatMap(([id, name, color, every, position]) => [op('circle', id, 'name', name), op('circle', id, 'color', color), op('circle', id, 'every', every), op('circle', id, 'position', position), op('circle', id, 'created_at', ts)]),
  ] });

  const person = (body) => api('POST', '/api/v1/people', body).then((p) => p.id);
  marco = await person({
    name: 'Marco Rossi', nickname: 'Marco', circle_ids: [circles.close], heard_on: day(-20),
    lives_in: 'Lisbon', timezone: 'Europe/Lisbon',
    dates: [{ kind: 'birthday', label: '', date: yearly(9, 1988) }],
    gifts: 'A good hand-drill for the new flat. Anything about the Alps.',
  });
  const giulia = await person({ name: 'Giulia Rossi', circle_ids: [circles.close], heard_on: day(-6), lives_in: 'Lisbon', timezone: 'Europe/Lisbon' });
  const ana = await person({ name: 'Ana Lima', circle_ids: [circles.family], heard_on: day(-2), lives_in: 'Porto', timezone: 'Europe/Lisbon', dates: [{ kind: 'birthday', label: '', date: yearly(0, 1990) }] });
  const mum = await person({ name: 'Mum', circle_ids: [circles.family], heard_on: day(-3), lives_in: 'Bristol', timezone: 'Europe/London' });
  const tom = await person({ name: 'Tom Berg', circle_ids: [circles.family], heard_on: day(-1), lives_in: 'Bristol', timezone: 'Europe/London' });
  const yuki = await person({ name: 'Yuki Tanaka', circle_ids: [circles.close], heard_on: day(-30), lives_in: 'Kyoto', timezone: 'Asia/Tokyo' });
  const sam = await person({ name: 'Sam Okafor', circle_ids: [circles.close], heard_on: day(-4), lives_in: 'London', timezone: 'Europe/London' });
  const lena = await person({ name: 'Lena Fischer', circle_ids: [circles.old], heard_on: day(-140), lives_in: 'Berlin', timezone: 'Europe/Berlin' });
  const omar = await person({ name: 'Omar Haddad', circle_ids: [circles.old], heard_on: day(-40), lives_in: 'Berlin', timezone: 'Europe/Berlin' });
  const priya = await person({ name: 'Priya Shah', circle_ids: [circles.old], heard_on: day(-60), lives_in: 'New York', timezone: 'America/New_York' });

  // Ties: what the other is to them, shown on both pages.
  for (const [a, b, kind] of [[marco, giulia, 'partner'], [marco, lena, 'introducer'], [ana, tom, 'sibling'], [mum, tom, 'child'], [lena, omar, 'colleague']]) {
    await api('PUT', `/api/v1/people/${a}/ties/${b}`, { kind });
  }

  const { id: home } = await api('POST', '/api/v1/projects', { name: 'Home', color: '#14b8a6' });
  for (const [title, group, due] of [
    ['Quote for the new boiler', 'waiting'],
    ['Return the ladder', 'waiting'],
    ['Ask about the summer house in August', 'talk'],
    ['Recommend the plumber', 'talk'],
    ['Book the climbing weekend', 'about', day(5)],
  ]) {
    const t = await api('POST', '/api/v1/tasks', { title, project_id: home, ...(due && { due: { date: due } }) });
    await api('PUT', `/api/v1/people/${marco}/tasks/${t.id}`, { group });
  }
  for (const title of ['Water the tomatoes', 'Pay the council tax']) await api('POST', '/api/v1/tasks', { title, project_id: home, due: { date: day(0) } });

  // A project with one task closed as Won't do among the completed ones.
  ({ id: project } = await api('POST', '/api/v1/projects', { name: 'Garden', color: '#22c55e' }));
  for (const title of ['Order the seeds', 'Fix the gate', 'Plant the tulip bulbs']) await api('POST', '/api/v1/tasks', { title, project_id: project });
  const done = await api('POST', '/api/v1/tasks', { title: 'Rake the leaves', project_id: project });
  await api('PATCH', `/api/v1/tasks/${done.id}`, { completed_at: Date.now() });
  const wont = await api('POST', '/api/v1/tasks', { title: 'Build a pond', project_id: project });
  // Won't do is a completion marked skipped (docs/wont-do, as complete_tasks with wont_do writes it).
  await api('PATCH', `/api/v1/tasks/${wont.id}`, { completed_at: Date.now(), skipped: true });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people`);
  await page.getByRole('radio', { name: 'Orbit' }).or(page.getByRole('button', { name: 'Orbit', exact: true })).first().click();
  await page.locator('[data-orbit-person]').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('orbit', {
    alt: 'Orbit in People: faces of ten people on rings around you, Family on the inner ring, Close friends further out and Old friends on the outer ring, with lines for ties between them. Beside it, under Furthest away, the same people are listed, the longest over their rhythm first.',
  });

  await page.goto(`${base}/people/${marco}`);
  await page.getByText('Quote for the new boiler').first().waitFor();
  // Scroll past the banner so the gift ideas at the end of Details are in the picture.
  await page.mouse.move(1000, 600);
  await page.mouse.wheel(0, 150);
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('person', {
    alt: 'Marco Rossi\'s page: what you wait on him for, what to talk about and what to do, and beside it when you were last in touch, his circle, his ties (Giulia, his partner, and Lena, who introduced him), Lisbon with the time there, his birthday in nine days with the age he turns, and gift ideas.',
  });

  await page.goto(`${base}/today`);
  await page.getByText('Water the tomatoes').first().waitFor();
  await page.getByText('Ana Lima').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('people-today', {
    alt: 'Today: above the tasks, In touch shows that Ana Lima turns 36 today, then Yuki, Lena and Marco, whom you have not heard from for longer than their rhythm, each with a check for when you have been in touch.',
  });

  await page.goto(`${base}/project/${project}`);
  await page.getByText('Order the seeds').first().waitFor();
  const group = page.locator('[data-completed-group] button[aria-expanded="false"]').first();
  if (await group.isVisible()) await group.click();
  await page.getByText('Build a pond').first().waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1200);
  await shot('wont-do', {
    alt: 'The Garden project: three open tasks, then the Completed group with Build a pond drawn faint with a dash, closed as Won\'t do, and Rake the leaves ticked.',
  });
}
