// Idea "Notes that come back": Resurface showing one older note, with Keep, Make task and Shelve.
// The notes are written before the recorder's fixed clock, so their day has come. Example data only.
export async function seed(api) {
  await api('POST', '/api/v1/notes', { title: 'Gift ideas for Mum', description: 'She mentioned the pottery class in town twice.\n\n- A term of the pottery class\n- The cookbook from the café on Green Street' });
  await api('POST', '/api/v1/notes', { description: 'Read about the slow-cooker beans from Alex. Try them on a Sunday.' });
  await api('POST', '/api/v1/notes', { title: 'Garden', description: 'Move the rosemary to the sunny corner in spring.' });
}

export async function scenes({ page, shot, base }) {
  await page.goto(`${base}/notes/resurface`);
  await page.locator('[data-resurface-card]').waitFor();
  // The card takes focus for the keys; the picture shows it at rest.
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(10, 790);
  await page.waitForTimeout(800);
  await shot('resurface', {
    alt: 'Resurface in OpenTodo, 1 of 3: an older note, Read about the slow-cooker beans from Alex. Try them on a Sunday., with the buttons Keep, Make task and Shelve under it.',
  });
}
