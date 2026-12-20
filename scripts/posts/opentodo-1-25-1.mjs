// The pictures of "OpenTodo 1.25": the new Notes home, a note page with a formula and a diagram
// beside its margin, and the journal. Example data only.
//
//   docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:1.25.1   (a fresh volume)
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs opentodo-1-25-1
let budget;

const day = (back) => {
  const d = new Date(Date.now() - back * 86_400_000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const BUDGET = [
  '## Monthly cost',
  '',
  'Rent and bills shared three ways, with a small buffer:',
  '',
  '```math',
  '\\text{each} = \\frac{1\\,450 + 210}{3} \\times 1.05 \\approx 581',
  '```',
  '',
  '## Moving day',
  '',
  '```mermaid',
  'flowchart LR',
  '  A[Pack the kitchen] --> B[Van at 9:00]',
  '  B --> C[Keys from the agent]',
  '  C --> D[Unpack the beds]',
  '```',
  '',
  '## Before we sign',
  '',
  '- [ ] Ask about the heating',
  '- [ ] Photos of the meters',
  '',
].join('\n');

export async function seed(api) {
  ({ id: budget } = await api('POST', '/api/v1/notes', { title: 'New flat', description: BUDGET }));
  const { id: trip } = await api('POST', '/api/v1/notes', { title: 'Trip to Lisbon', description: '## Flights\n\nTuesday at 9:40 from Terminal 2.\n\n## Hotels\n\nTwo nights near the river.' });
  await api('POST', '/api/v1/notes', { title: 'Book club', description: 'Next: *The Remains of the Day*. Bring the wine list.' });
  for (const [back, text] of [
    [0, '## Plan\n\n- [ ] Call the letting agent\n- [ ] Send the deposit'],
    [1, 'Saw the flat on Via Roma. **Big kitchen**, small bedroom.\n\n> [!TIP]\n> Ask whether the sofa stays.'],
    [3, 'Long walk by the river. Read two chapters.'],
  ]) {
    const { id } = await api('PUT', `/api/v1/daily-notes/${day(back)}`);
    await api('PATCH', `/api/v1/notes/${id}`, { description: text });
  }
  // Pinned notes are favourites of the kind note, in the user's own preferences.
  await api('POST', '/api/v1/sync', { device: 'post', cursor: 0, ops: [{ id: `post-fav-${Date.now()}`, entity: 'user_prefs', entityId: 'me', field: 'favourites', value: `note:${budget},note:${trip}`, ts: Date.now(), device: 'post' }] });
}

export async function scenes({ page, shot, base }) {
  // Daily notes switched on, so the home shows today's note and the journal has its days.
  await page.goto(`${base}/settings/features/notes`);
  const daily = page.getByRole('switch', { name: /daily notes/i }).first();
  await daily.waitFor();
  if ((await daily.getAttribute('aria-checked')) !== 'true') await daily.click();
  await page.waitForTimeout(800);

  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  await page.waitForTimeout(1500);
  await page.mouse.move(10, 790);
  await shot('notes-home', {
    alt: "The new Notes home: today's note with its plan, and the pinned notes New flat and Trip to Lisbon as cards.",
  });

  await page.goto(`${base}/notes/${budget}`);
  await page.locator('[data-drawing="diagram"] svg').first().waitFor();
  await page.locator('[data-drawing="math"]').first().waitFor();
  await page.waitForTimeout(1000);
  await page.mouse.move(10, 790);
  await shot('note-page', {
    alt: 'The note New flat as its own page: a formula for the monthly cost, a diagram of moving day and a checklist, with the outline and version history in the margin.',
  });

  await page.goto(`${base}/notes/journal`);
  await page.locator('[data-journal-day]').nth(2).waitFor();
  await page.waitForTimeout(1000);
  await page.mouse.move(10, 790);
  await shot('journal', {
    alt: 'The journal: three daily notes one after the other, with a month beside them that marks the days written.',
  });
}
