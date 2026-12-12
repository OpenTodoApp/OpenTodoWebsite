// Idea "From a plan in a note to a project": a note with two headings and their lists becomes a
// project with Make a project; the shot is the note afterwards, its lines now live tasks. Example data only.
let note;

const TEXT = [
  '## Before the plumber',
  '',
  '- Pick the tiles friday',
  '- Order grout p2',
  '- Clear the shelves',
  '',
  '## Painting',
  '',
  '- Buy a sample of warm white',
  '- Paint the ceiling next week',
  '',
].join('\n');

export async function seed(api) {
  ({ id: note } = await api('POST', '/api/v1/notes', { title: 'Bathroom refresh', description: TEXT }));
}

export async function scenes({ page, shot, base }) {
  // A note opens only once it has synced, and opens rendered: visit the list first, click the text to edit.
  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  await page.goto(`${base}/notes/${note}`);
  await page.getByText('Paint the ceiling next week').first().waitFor();
  await page.getByText('Paint the ceiling next week').first().click();
  await page.locator('.ProseMirror').first().waitFor();
  await page.keyboard.press('Control+End');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter');
  await page.keyboard.type('/project', { delay: 20 });
  await page.getByRole('option', { name: 'Make a project' }).click();
  await page.locator('.task-line').nth(4).waitFor();
  await page.locator('.ProseMirror').first().blur();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('note-to-project', {
    alt: 'The note Bathroom refresh after Make a project: the lines under Before the plumber and Painting now have task circles, ready to tick.',
  });
}
