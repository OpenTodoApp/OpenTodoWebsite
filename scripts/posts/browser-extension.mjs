// Pictures for the post on the browser extension: the popup as it opens on a page, the
// line rewritten in Quick save mode, and the task it made, light and dark, in public/media/blog/browser-extension/.
//
//   OPENTODO_URL=http://127.0.0.1:8080 OPENTODO_EXTENSION=/tmp/extension node scripts/record-post.mjs browser-extension
//
// The server runs the pinned release on a fresh data folder; scripts/lib/extension.mjs says what
// OPENTODO_EXTENSION is. The page is made up, the extension and the app are real.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRecorder } from '../lib/recorder.mjs';
import { EXAMPLE, examplePage, openExtension } from '../lib/extension.mjs';

export async function record({ media }) {
  const base = process.env.OPENTODO_URL ?? 'http://127.0.0.1:8080';
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'ot-post-'));
  const recorder = await createRecorder({ base, images: media, media: scratch, requireRelease: true });
  let token;
  let project;
  try {
    await recorder.record({
      async seed(api) {
        ({ id: project } = await api('POST', '/api/v1/projects', { name: 'Summer' }));
        for (const title of ['Ask Nina which week she is free', 'Look for the tent pegs']) await api('POST', '/api/v1/tasks', { title, project_id: project });
        ({ secret: token } = await api('POST', '/api/v1/tokens', { name: 'Browser', scope: 'full' }));
      },
      async scenes({ page, shot }) {
        const clip = { x: 0, y: 0, width: 1280, height: 540 };
        const plain = await openExtension({ base });
        try {
          await page.setContent(examplePage(await plain.pictures(await plain.popup(EXAMPLE))));
          await shot('popup', { alt: 'The popup over the page', clip });
        } finally { await plain.close(); }

        const quick = await openExtension({ base, token });
        try {
          const popup = await quick.popup(EXAMPLE);
          await popup.locator('#line').fill('Book a pitch by the water 15 jan 9am #Summer');
          await popup.locator('.chip', { hasText: 'Summer' }).waitFor();
          await page.setContent(examplePage(await quick.pictures(popup)));
          await shot('quick-save', { alt: 'The popup in Quick save mode', clip });
          await popup.locator('#line').press('Enter');
          await popup.locator('.status.ok').waitFor();
        } finally { await quick.close(); }

        await page.goto(`${base}/project/${project}`);
        await page.getByText('Book a pitch by the water').first().click();
        await page.keyboard.press('Enter');
        await page.getByText(EXAMPLE.text).first().waitFor();
        await page.mouse.move(640, 790);
        await page.waitForTimeout(1200);
        await shot('task', { alt: 'The task in OpenTodo', clip: { x: 258, y: 0, width: 1022, height: 500 } });
      },
    });
  } finally {
    await recorder.close();
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}
