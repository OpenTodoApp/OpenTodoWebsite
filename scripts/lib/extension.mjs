// OpenTodo Capture, the browser extension, for the recorder: the Chrome package of the pinned
// release in a real browser, opened on an example page, never a mock-up of the popup.
//
// Unzip opentodo-browser-extension-chrome.zip of the pinned release and name the folder:
//   OPENTODO_EXTENSION=/tmp/extension npm run academy:record -- ideas/save-a-page-as-a-task
//
// Chromium does not show a toolbar popup in a screenshot of the page, so the popup is opened in
// a tab of its own, handed the page as a right click hands it over, and its picture is laid over
// the example page where the browser would open it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from '@playwright/test';

/** Opens the extension linked to `base`; with a `token` it works in Quick save mode. */
export async function openExtension({ base, token = '' }) {
  const from = process.env.OPENTODO_EXTENSION;
  if (!from) throw new Error('set OPENTODO_EXTENSION to the unzipped opentodo-browser-extension-chrome.zip of the pinned release');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ot-extension-'));
  const copy = path.join(dir, 'extension');
  fs.cpSync(from, copy, { recursive: true });
  // What a person allows with a click on the settings page: access to their own server.
  const file = path.join(copy, 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
  manifest.host_permissions = [`${new URL(base).protocol}//${new URL(base).hostname}/*`];
  fs.writeFileSync(file, JSON.stringify(manifest));

  const context = await chromium.launchPersistentContext(path.join(dir, 'profile'), {
    headless: true, deviceScaleFactor: 2, viewport: { width: 360, height: 480 }, locale: 'en-GB', timezoneId: 'Europe/London',
    args: [`--disable-extensions-except=${copy}`, `--load-extension=${copy}`],
    ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : { channel: 'chromium' }),
  });
  const worker = context.serviceWorkers()[0] ?? await context.waitForEvent('serviceworker');
  const id = new URL(worker.url()).host;
  // Its settings page is the extension's own, so its storage can be filled from there.
  const own = await context.newPage();
  await own.goto(`chrome-extension://${id}/options.html`);
  await own.evaluate(async ({ server, token }) => {
    await chrome.storage.sync.set({ server, mode: token ? 'quick' : 'capture' });
    if (token) await chrome.storage.local.set({ token, scope: 'full', account: 'Sam' });
  }, { server: base, token });

  /** The popup as it opens on `capture`: { title, text, url }. */
  async function popup(capture) {
    await own.evaluate((c) => chrome.storage.session.set({ pendingCapture: { imageUrl: '', ...c } }), capture);
    const page = await context.newPage();
    await page.goto(`chrome-extension://${id}/popup.html`);
    await page.waitForFunction((title) => document.getElementById('line').value === title, capture.title);
    return page;
  }

  /** The popup's picture in light and dark, as data addresses. */
  async function pictures(page) {
    const out = {};
    for (const scheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: scheme });
      await page.waitForTimeout(150);
      out[scheme] = `data:image/png;base64,${(await page.locator('body').screenshot()).toString('base64')}`;
    }
    return out;
  }

  return { popup, pictures, close: async () => { await context.close(); fs.rmSync(dir, { recursive: true, force: true }); } };
}

/** The example page every extension picture is taken on. Made up; the domain cannot exist. */
export const EXAMPLE = {
  title: 'Booking for the summer | Lakeside Camping',
  url: 'https://lakeside-camping.example/booking',
  text: 'Booking for July and August opens on 15 January at 9:00.',
};

/** The example page with the popup's `pictures` in its top right corner. */
export const examplePage = (pictures) => `<!doctype html><html lang="en"><meta charset="utf-8"><title>${EXAMPLE.title}</title>
<style>
  :root { color-scheme: light dark; --bg: #f6f4ee; --fg: #26302b; --soft: #5d6a63; --line: #d9d5c8; --mark: #bcdcff; --water: #a9c9c4; --hill: #7f9f8b; --sky: #e3ebe6; --tent: #c8693c; --edge: rgb(0 0 0 / .14); }
  @media (prefers-color-scheme: dark) { :root { --bg: #1b211e; --fg: #e4e9e5; --soft: #a3afa8; --line: #38423d; --mark: #2c537c; --water: #36524f; --hill: #41594c; --sky: #28332f; --tent: #b8653f; --edge: rgb(255 255 255 / .18); } }
  * { box-sizing: border-box; } body { margin: 0; height: 100vh; overflow: hidden; background: var(--bg); color: var(--fg); font: 18px/1.6 Georgia, "Liberation Serif", serif; }
  header { display: flex; gap: 28px; align-items: baseline; padding: 22px 56px; border-bottom: 1px solid var(--line); font-size: 16px; color: var(--soft); } header b { color: var(--fg); font-size: 20px; }
  main { width: 620px; padding: 30px 0 0 56px; } h1 { font-size: 38px; line-height: 1.2; margin: 22px 0 12px; font-weight: 600; } p { margin: 0 0 14px; } mark { background: var(--mark); color: inherit; }
  svg { display: block; width: 100%; border-radius: 6px; }
  .popup { position: fixed; top: 14px; right: 28px; width: 400px; border-radius: 10px; box-shadow: 0 0 0 1px var(--edge), 0 18px 44px rgb(0 0 0 / .28); overflow: hidden; } .popup img { display: block; width: 100%; }
</style>
<header><b>Lakeside Camping</b><span>The site</span><span>Prices</span><span>Booking</span></header>
<main>
  <svg viewBox="0 0 564 190" aria-hidden="true"><path fill="var(--sky)" d="M0 0h564v190H0z"/><path fill="var(--hill)" d="M0 112 120 48l96 52 110-66 118 70 120-46v82H0z"/><path fill="var(--water)" d="M0 128h564v62H0z"/><path fill="var(--tent)" d="m96 150 38-46 38 46z"/><path fill="var(--bg)" d="m124 150 10-24 10 24z"/></svg>
  <h1>Booking for the summer</h1>
  <p><mark>${EXAMPLE.text}</mark> The pitches by the water go first, so have your dates ready.</p>
  <p>You can book online or by phone. We hold a pitch for two days, and it is yours when the deposit arrives.</p>
</main>
<div class="popup"><picture><source srcset="${pictures.dark}" media="(prefers-color-scheme: dark)"><img src="${pictures.light}" alt=""></picture></div></html>`;
