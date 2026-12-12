// Idea "Keep a receipt's words": Scan text in a note with a drawn receipt; the browser's text
// detector is stubbed with the receipt's lines, as on a device that reads text in photos. Example data only.
let note;

export async function seed(api) {
  ({ id: note } = await api('POST', '/api/v1/notes', { title: 'Painting receipts', description: 'For the bathroom budget.' }));
}

export async function scenes({ page, shot, base }) {
  await page.addInitScript(() => {
    globalThis.TextDetector = class { async detect() { return ['Corner Hardware', '2 brushes 11.80', 'Masking tape 3.40', 'Total 15.20'].map((rawValue, i) => ({ rawValue, boundingBox: { top: i * 40, left: 0 } })); } };
  });
  await page.goto(`${base}/notes`);
  await page.locator('[data-note-key]').first().waitFor();
  const png = Buffer.from((await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 480; c.height = 300;
    const g = c.getContext('2d'); g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, 480, 300); g.fillStyle = '#222'; g.font = '24px monospace';
    ['Corner Hardware', '2 brushes      11.80', 'Masking tape    3.40', 'Total          15.20'].forEach((l, i) => g.fillText(l, 40, 70 + i * 55));
    return c.toDataURL('image/png');
  })).split(',')[1], 'base64');
  await page.goto(`${base}/notes/${note}`);
  await page.getByText('For the bathroom budget.').first().waitFor();
  await page.getByText('For the bathroom budget.').first().click();
  await page.locator('.ProseMirror').first().waitFor();
  await page.keyboard.press('Control+End');
  await page.keyboard.press('Enter');
  await page.keyboard.type('/scan', { delay: 20 });
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('option', { name: 'Scan text' }).click();
  await (await chooser).setFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: png });
  await page.getByText('Total 15.20').first().waitFor();
  await page.locator('.ProseMirror').first().blur();
  await page.mouse.move(10, 790);
  await page.waitForTimeout(1500);
  await shot('scan-receipt', {
    alt: 'The note Painting receipts with a photo of a hardware store receipt and, under it, its lines as text: Corner Hardware, 2 brushes 11.80, Masking tape 3.40, Total 15.20.',
  });
}
