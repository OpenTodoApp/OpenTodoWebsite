// Idea "Draw the plan as a diagram in a note": a note with a Mermaid flowchart and a checklist,
// the drawing under its source. Example data only.
let note;

const TEXT = [
  '## The day',
  '',
  '```mermaid',
  'flowchart LR',
  '  A[Pack the kitchen] --> B[Van at 9:00]',
  '  B --> C[Keys from the agent]',
  '  C --> D[Unpack the beds]',
  '```',
  '',
  '## Before the van',
  '',
  '- [ ] Label the boxes by room',
  '- [ ] Charge the drill',
  '- [ ] Leave the meter photos on the fridge',
  '',
].join('\n');

export async function seed(api) {
  ({ id: note } = await api('POST', '/api/v1/notes', { title: 'Moving day', description: TEXT }));
}

export async function scenes({ page, shot, base }) {
  // A note opens only once it has synced: visit the list first.
  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  await page.goto(`${base}/notes/${note}`);
  await page.locator('[data-drawing="diagram"] svg').first().waitFor();
  await page.waitForTimeout(1200);
  await page.mouse.move(0, 0);
  await shot('moving-day-diagram', {
    alt: 'The note Moving day in OpenTodo: a Mermaid flowchart source and, drawn under it, four boxes from Pack the kitchen to Unpack the beds; below, a checklist for before the van.',
  });
}
