// The theme library (theme-library tasks 1.1, 1.2): the pin and its download, the
// order and titles of the gallery, refusals named by file, and the instance address.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { fetchThemes, readThemesPin } from '../fetch-themes.mjs';
import { familyName, loadKit, loadLibrary, tokenStyle } from '../lib/themes.mjs';
import { originOf } from '../../src/scripts/origin.mjs';

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'themes-test-'));
const doc = (id, name, kind) => ({ opentodoTheme: 1, id, name, author: 'A', licence: 'MIT', kind, seeds: { canvas: '#000', surface: '#111', text: '#eee', accent: '#5af' } });

/** A stand-in for the bundle's theme kit: the same functions, trivially. */
const kit = {
  parseTheme: (text) => { try { const doc = JSON.parse(text); return doc.opentodoTheme === 1 ? { ok: true, doc } : { ok: false, error: 'format', path: 'opentodoTheme' }; } catch { return { ok: false, error: 'json' }; } },
  deriveTheme: (d) => ({ tokens: { canvas: d.seeds.canvas, text: d.seeds.text } }),
  checkTheme: (r) => (r.tokens.text === r.tokens.canvas ? [{ fg: 'text', bg: 'canvas', ratio: 1, min: 4.5 }] : []),
  encodeThemePayload: async (docs) => `1.${Buffer.from(JSON.stringify(docs)).toString('base64url')}`,
  decodeThemePayload: async (p) => ({ ok: true, docs: JSON.parse(Buffer.from(p.slice(2), 'base64url').toString()) }),
};

function library(name, themes, featured = []) {
  const dir = path.join(tmp, name);
  for (const [slug, { added, docs }] of Object.entries(themes)) {
    fs.mkdirSync(path.join(dir, 'themes', slug), { recursive: true });
    fs.writeFileSync(path.join(dir, 'themes', slug, 'meta.json'), JSON.stringify({ added }));
    for (const d of docs) fs.writeFileSync(path.join(dir, 'themes', slug, `${d.kind}.json`), typeof d.text === 'string' ? d.text : JSON.stringify(d));
  }
  fs.writeFileSync(path.join(dir, 'featured.json'), JSON.stringify(featured));
  return dir;
}

test('featured first, then newest, then by name; a pair is titled by its common name', async () => {
  const dir = library('order', {
    old: { added: '2026-01-01', docs: [doc('old', 'Old', 'dark')] },
    new: { added: '2026-06-01', docs: [doc('new', 'New', 'light')] },
    pick: { added: '2025-01-01', docs: [doc('pick-light', 'Pick Light', 'light'), doc('pick-dark', 'Pick Dark', 'dark')] },
    also: { added: '2026-01-01', docs: [doc('also', 'Also', 'dark')] },
  }, ['pick']);
  const themes = await loadLibrary(dir, kit);
  assert.deepEqual(themes.map((t) => t.slug), ['pick', 'new', 'also', 'old']);
  assert.equal(themes[0].name, 'Pick');
  assert.deepEqual(themes[0].kinds, ['light', 'dark']);
  const back = await kit.decodeThemePayload(themes[0].payload);
  assert.deepEqual(back.docs.map((d) => d.id), ['pick-light', 'pick-dark']);
});

test('the title of a pair with different names is its first name', () => {
  assert.equal(familyName([doc('a', 'Dawn', 'light'), doc('b', 'Dusk', 'dark')]), 'Dawn');
});

test('a refused document, a wrong kind and a contrast failure fail the build, naming the file', async () => {
  await assert.rejects(loadLibrary(library('bad', { x: { added: '2026-01-01', docs: [{ kind: 'dark', text: '{"opentodoTheme":2}' }] } }), kit), /themes\/x\/dark\.json: the theme kit refuses it \(format at opentodoTheme\)/);
  await assert.rejects(loadLibrary(library('kind', { x: { added: '2026-01-01', docs: [{ ...doc('x', 'X', 'light'), kind: 'light', text: JSON.stringify(doc('x', 'X', 'dark')) }] } }), kit), /themes\/x\/light\.json: "kind" is "dark"/);
  const flat = { ...doc('x', 'X', 'dark'), seeds: { canvas: '#111', surface: '#111', text: '#111', accent: '#5af' } };
  await assert.rejects(loadLibrary(library('flat', { x: { added: '2026-01-01', docs: [flat] } }), kit), /themes\/x\/dark\.json: contrast below the app's minimum \(text on canvas 1\.00\)/);
});

test('a bundle without the theme kit is named', async () => {
  await assert.rejects(loadKit(tmp), /has no theme-kit\/: the theme pages need an OpenTodo release that ships the theme kit/);
});

test('a preview is coloured by --ot-* custom properties', () => {
  assert.equal(tokenStyle({ canvas: 'oklch(1 0 0)', text: '#000' }, 'Georgia, serif'), '--ot-canvas: oklch(1 0 0); --ot-text: #000; --pv-font: Georgia, serif');
});

test('the instance address is an http or https origin only', () => {
  assert.equal(originOf('https://todo.example.org/settings?x=1'), 'https://todo.example.org');
  assert.equal(originOf('todo.example.org'), 'https://todo.example.org');
  assert.equal(originOf('http://192.168.1.5:8080'), 'http://192.168.1.5:8080');
  for (const bad of ['javascript:alert(1)', 'data:text/html,x', 'ftp://x.org', '', '   ', 'https://']) assert.equal(originOf(bad), null, bad);
});

let server, base, hits = 0;
const SHA = 'a'.repeat(40);
before(async () => {
  const src = path.join(tmp, 'tar-src', `themes-${SHA}`);
  fs.mkdirSync(path.join(src, 'themes', 'x'), { recursive: true });
  fs.writeFileSync(path.join(src, 'featured.json'), '[]');
  execFileSync('tar', ['-czf', path.join(tmp, 'themes.tar.gz'), '-C', path.join(tmp, 'tar-src'), `themes-${SHA}`]);
  server = http.createServer((req, res) => {
    if (req.url === `/${SHA}`) { hits++; res.end(fs.readFileSync(path.join(tmp, 'themes.tar.gz'))); } else { res.statusCode = 404; res.end(); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

test('the pinned commit is downloaded once into the folder', async () => {
  const pinFile = path.join(tmp, 'themes.json');
  fs.writeFileSync(pinFile, JSON.stringify({ commit: SHA }));
  const out = path.join(tmp, 'out');
  const env = { THEMES_BASE_URL: base };
  const a = await fetchThemes({ env, pinFile, out });
  assert.equal(a.dir, out);
  assert.ok(fs.existsSync(path.join(out, 'themes', 'x')));
  await fetchThemes({ env, pinFile, out });
  assert.equal(hits, 1);
});

test('a pin that is not a commit is refused; THEMES_DIR uses a local folder', async () => {
  const pinFile = path.join(tmp, 'bad.json');
  fs.writeFileSync(pinFile, JSON.stringify({ commit: 'main' }));
  assert.throws(() => readThemesPin(pinFile), /must hold \{ "commit": "<40-hex sha of OpenTodoApp\/themes>" \}/);
  assert.equal((await fetchThemes({ env: { THEMES_DIR: tmp }, pinFile })).dir, tmp);
});
