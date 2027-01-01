// Idea "Save a web page as a task from your browser": the OpenTodo button on a recipe page, with
// the real popup of the pinned release's browser extension (opentodo-browser-extension-chrome.zip
// of that release) in Quick save mode, previewing "saturday #Cooking" through the server's parse
// route. The browser window around it (browser-stage/index.html) is drawn for the picture and the
// recipe page is invented: the recorder serves both under example addresses, with a small stand-in
// for the browser's extension API (the tab, the settings, the texts), and passes the popup's API
// calls to the recorded server. Example data only.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pinnedRelease } from '../../lib/recorder.mjs';

const PAGE = 'https://thesmallkitchen.example/recipes/pasteis-de-nata';
const TODO = 'https://todo.example';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
let token;

export async function seed(api) {
  await api('POST', '/api/v1/projects', { name: 'Cooking', color: '#f59e0b' });
  ({ secret: token } = await api('POST', '/api/v1/tokens', { name: 'Browser extension', scope: 'full' }));
}

/** The extension of the pinned release, unpacked once per run. */
async function extension() {
  const version = pinnedRelease();
  const dir = path.join(os.tmpdir(), `opentodo-extension-${version}`);
  if (!fs.existsSync(path.join(dir, 'popup.html'))) {
    const res = await fetch(`https://github.com/OpenTodoApp/OpenTodo/releases/download/v${version}/opentodo-browser-extension-chrome.zip`);
    if (!res.ok) throw new Error(`the extension of ${version}: ${res.status}`);
    fs.mkdirSync(dir, { recursive: true });
    const zip = path.join(dir, 'extension.zip');
    fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
    execFileSync('unzip', ['-q', '-o', zip, '-d', dir]);
  }
  return dir;
}

/** The stand-in for `chrome.*` the popup reads: one tab, the settings, the texts in English. */
function stub(dir) {
  const messages = JSON.parse(fs.readFileSync(path.join(dir, '_locales/en/messages.json'), 'utf8'));
  const tab = { id: 1, url: PAGE, title: 'Pastéis de nata at home' };
  const settings = { server: TODO, mode: 'quick', token, scope: 'full', account: 'Sam' };
  return `(() => {
  const messages = ${JSON.stringify(messages)};
  const tab = ${JSON.stringify(tab)};
  const settings = ${JSON.stringify(settings)};
  const pick = (all, keys) => Object.fromEntries((Array.isArray(keys) ? keys : [keys]).filter((k) => k in all).map((k) => [k, all[k]]));
  const getMessage = (key, subs = []) => {
    const m = messages[key];
    if (!m) return '';
    subs = Array.isArray(subs) ? subs : [subs];
    const text = m.message.replace(/\\$([A-Za-z_]+)\\$/g, (_, name) => m.placeholders?.[name.toLowerCase()]?.content ?? '');
    return text.replace(/\\$(\\d)/g, (_, n) => subs[n - 1] ?? '');
  };
  window.chrome = {
    i18n: { getMessage, getUILanguage: () => 'en' },
    tabs: { query: async () => [tab], create: async () => ({}) },
    windows: { create: async () => ({}) },
    runtime: { getURL: (p) => '/ext/' + p },
    scripting: { executeScript: async () => [{ result: '' }] },
    storage: { session: { get: async () => ({}), remove: async () => {} }, sync: { get: async (k) => pick(settings, k) }, local: { get: async (k) => pick(settings, k) } },
  };
  addEventListener('DOMContentLoaded', () => {
    document.getElementById('line')?.setAttribute('spellcheck', 'false');
    new ResizeObserver(() => parent.postMessage({ popup: 'size', height: document.documentElement.scrollHeight }, '*')).observe(document.body);
  });
})()`;
}

export async function scenes({ page, shot, base }) {
  const dir = await extension();
  const stage = path.join(path.dirname(new URL(import.meta.url).pathname), 'browser-stage', 'index.html');
  await page.route(`${PAGE}*`, (route) => route.fulfill({ contentType: 'text/html', body: fs.readFileSync(stage) }));
  await page.route(`${TODO}/**`, async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith('/api/')) return route.fulfill({ response: await route.fetch({ url: base + url.pathname + url.search }) });
    if (url.pathname === '/ext/stub.js') return route.fulfill({ contentType: TYPES['.js'], body: stub(dir) });
    const file = path.normalize(path.join(dir, url.pathname.replace(/^\/ext\//, '')));
    if (!file.startsWith(dir) || !fs.existsSync(file)) return route.fulfill({ status: 404 });
    let body = fs.readFileSync(file);
    if (file.endsWith('popup.html')) body = body.toString().replace('<script type="module"', '<script src="/ext/stub.js"></script>\n  <script type="module"');
    return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'application/octet-stream', body });
  });
  await page.goto(PAGE);
  await page.locator('#ext').click();
  const popup = page.frameLocator('#popup');
  await popup.locator('#line').click();
  await page.keyboard.press('End');
  await page.keyboard.type(' saturday #Cooking', { delay: 30 });
  await popup.locator('.chip', { hasText: 'Cooking' }).waitFor();
  await page.mouse.move(1000, 700);
  await page.waitForTimeout(800);
  await shot('saved-page', {
    alt: 'A recipe page, Pastéis de nata at home, with the OpenTodo popup open under its button in the toolbar: the line reads "Pastéis de nata at home saturday #Cooking", the chips below show Sat 8 Mar and Cooking, Project reads Cooking, From shows the page\'s address, and Save.',
    clip: { x: 300, y: 40, width: 980, height: 400 },
  });
}
