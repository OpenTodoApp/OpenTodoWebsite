// Idea "Get back the part of a note you deleted": a note written through the API, its last
// section deleted in the app, then the Versions window on the older version. Example data only.
let note;

const TEXT = [
  '## Food',
  '',
  '- Lasagne for twelve',
  '- A cake with no nuts',
  '',
  '## Music',
  '',
  '- Ask Tom for the speaker',
  '- The playlist from the wedding',
].join('\n');

export async function seed(api) {
  ({ id: note } = await api('POST', '/api/v1/notes', { title: 'Party for Ana', description: TEXT }));
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  await page.goto(`${base}/notes/${note}`);
  await page.getByText('The playlist from the wedding').first().waitFor();
  // The mistake: the Music section selected from the end and deleted.
  await page.getByText('The playlist from the wedding').first().click();
  await page.locator('.ProseMirror').first().waitFor();
  await page.keyboard.press('Control+End');
  for (let i = 0; i < 2; i++) await page.keyboard.press('Shift+ArrowUp');
  await page.keyboard.press('Shift+Home');
  await page.keyboard.press('Backspace');
  await page.locator('[data-note-title-field]').first().click();
  await page.waitForTimeout(2500);
  // Since 1.32 the open note keeps its versions under Details; older notes had a button.
  const direct = page.locator('[data-margin-versions], [data-note-versions]').first();
  if (await direct.isVisible()) await direct.click();
  else {
    await page.locator('[data-note-details-open]').first().click();
    await page.locator('[data-details-tabs]').getByText('Versions', { exact: true }).click();
    await page.locator('[data-details-version]').first().click();
  }
  await page.locator('[data-version]').nth(1).click();
  await page.locator('[data-version-diff] del').first().waitFor();
  await page.waitForTimeout(800);
  await page.mouse.move(0, 0);
  await shot('note-version-restore', {
    alt: 'The Versions window of the note Party for Ana in OpenTodo: two versions on the left, and on the right the Music lines removed since the older one, in red, above Restore this version.',
  });
}
