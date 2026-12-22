// Idea "A quick note now, a task later": Sam's Kitchen project and label call; two quick notes
// written in the Stream (the first with #Kitchen and @call), a task made from the first, and that
// note open with Tasks from this note under it. Example data only.
let kitchen;

export async function seed(api) {
  ({ id: kitchen } = await api('POST', '/api/v1/projects', { name: 'Kitchen', color: '#d97706' }));
  await api('POST', '/api/v1/labels', { name: 'call' });
  await api('POST', '/api/v1/notes', { description: 'Open shelves instead of top cupboards, so the window gets the whole wall.', project_id: kitchen });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/notes?view=stream`);
  const field = page.locator('[data-stream-composer-field]');
  await field.waitFor();
  await page.locator('[data-stream-entry]', { hasText: 'Open shelves' }).waitFor();
  await field.click();
  await page.keyboard.type('Ask the fitters about a socket under the window #Kitchen @call');
  await page.locator('[data-stream-chip]').nth(1).waitFor();
  await page.keyboard.press('Control+Enter');
  await page.locator('[data-stream-entry]', { hasText: 'Ask the fitters' }).first().waitFor();
  // The field empties once the note is saved; typing before then would add to the old text.
  await page.waitForFunction(() => !document.querySelector('[data-stream-composer-field]')?.value);
  await page.keyboard.type('Paint sample for the hall: warm white, not the grey');
  await page.keyboard.press('Control+Enter');
  await page.locator('[data-stream-entry]', { hasText: 'Paint sample' }).waitFor();
  // Leaving the field folds its tool row; do it first, so the entries stay where the pointer goes.
  await page.keyboard.press('Escape');
  await page.waitForTimeout(800);
  const entry = page.locator('[data-stream-entry]', { hasText: 'Ask the fitters' }).first();
  await entry.hover();
  // A click while the row is still settling after the new note can be lost: try once more.
  for (let i = 0; i < 2; i++) {
    await entry.locator('[data-stream-make-task]').click();
    if (await entry.locator('[data-stream-tasks]').waitFor({ timeout: 5000 }).then(() => true, () => false)) break;
  }
  await entry.locator('[data-stream-tasks]').waitFor();
  await entry.locator('[data-note-open]').click();
  await page.getByText('Tasks from this note').waitFor();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('note-and-task', {
    alt: 'The Stream in OpenTodo with two notes written today; the note Ask the fitters about a socket under the window, in Kitchen with the label call and 1 task, is open beside it, with Tasks from this note listing the task of the same name.',
  });
}
