// Idea: "Everything to ask someone, before you call". Sam keeps a handful of people, three of them
// pinned. The picture is Marco's page with what is open. Example data only (the number is not real).
import crypto from 'node:crypto';

export async function seed(api, { day }) {
  const device = `academy-seed:${crypto.randomUUID()}`;
  await api('POST', '/api/v1/sync', {
    device, cursor: 0, features: ['push_only'],
    ops: [{ id: crypto.randomUUID(), entity: 'user_prefs', entityId: 'me', field: 'people', value: 'on', ts: Date.now(), device }],
  });
  const person = (name, more = {}) => api('POST', '/api/v1/people', { name, ...more });
  const marco = await person('Marco Bianchi', {
    pinned: true, about: 'Architect, met at the climbing gym', remember: 'Allergic to nuts\nPrefers a call to an email',
    ways: [{ kind: 'phone', label: 'mobile', value: '+49 30 5550 142' }, { kind: 'email', label: 'work', value: 'marco@example.org' }],
  });
  const marta = await person('Marta Ferri', { pinned: true, about: 'Potter in Lisbon' });
  const yusuf = await person('Yusuf Kaya', { pinned: true });
  for (const name of ['Aisha Rahman', 'Lena Hoffmann', 'Priya Nair', 'Tom Okafor']) await person(name);

  const open = async (who, group, title, { due, since } = {}) => {
    const task = await api('POST', '/api/v1/tasks', { title, ...(due === undefined ? {} : { due: { date: day(due) } }) });
    await api('PUT', `/api/v1/people/${who.id}/tasks/${task.id}`, { group });
    // The server counts a wait from its own day, which the fixed clock is not.
    if (since !== undefined) await api('PATCH', `/api/v1/tasks/${task.id}`, { waiting_since: day(since) });
  };
  await open(marco, 'waiting', 'Boiler quote', { since: -12 });
  await open(marco, 'waiting', 'Get the drill back', { since: -3 });
  await open(marco, 'talk', 'Which tiles for the bathroom');
  await open(marco, 'about', 'Send the floor plan', { due: 1 });
  await open(marta, 'talk', 'Dates for the summer house');
  await open(yusuf, 'about', 'Return the ladder', { due: 3 });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/people`);
  await page.locator('[data-people-pinned]').waitFor();
  const thanks = page.getByRole('button', { name: 'Start using OpenTodo' });
  if (await thanks.isVisible()) await thanks.click();
  await page.locator('[data-people-pinned]').getByText('Marco Bianchi').click();
  await page.getByText('Boiler quote').first().waitFor();
  await page.mouse.move(1200, 780);
  await page.waitForTimeout(1000);
  await shot('person', {
    alt: 'Marco Bianchi’s page: Boiler quote and Get the drill back under Waiting on, one task under To talk about and one under To do, with the phone number, email and notes in Details.',
  });
}
