// Idea "Save the page, close the tab": the browser extension's popup over an example page, in
// Quick save mode, with the line already rewritten as a task. The page is made up; the popup is
// the extension's own (scripts/lib/extension.mjs says how to name its folder).
import { EXAMPLE, examplePage, openExtension } from '../../lib/extension.mjs';

let token;

export async function seed(api) {
  await api('POST', '/api/v1/projects', { name: 'Summer' });
  ({ secret: token } = await api('POST', '/api/v1/tokens', { name: 'Browser', scope: 'full' }));
}

export async function scenes({ page, shot, base }) {
  const ext = await openExtension({ base, token });
  try {
    const popup = await ext.popup(EXAMPLE);
    await popup.locator('#line').fill('Book a pitch by the water 15 jan 9am #Summer');
    await popup.locator('.chip', { hasText: 'Summer' }).waitFor();
    await popup.locator('#line').blur();
    await page.setContent(examplePage(await ext.pictures(popup)));
    await page.waitForTimeout(300);
    await shot('popup', {
      alt: 'A campsite\'s booking page with one sentence selected: Booking for July and August opens on 15 January at 9:00. Over its corner is the extension\'s popup, with the line Book a pitch by the water 15 jan 9am #Summer, the date and the project read from it as chips, the selected sentence, the project Summer, the page\'s address after From, and the button Save.',
      clip: { x: 0, y: 0, width: 1280, height: 540 },
    });
  } finally {
    await ext.close();
  }
}
