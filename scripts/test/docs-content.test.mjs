// docs-in-site-layout tasks 1.2, 2.1, 3.3: reading the bundle's docs-content/, the two sides of
// the Docs, the links and redirects of pages that moved to /developers/docs/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readDocsContent, treeFor, docsHref, rewriteBody, movedDocs, labelChecklists } from '../lib/docs-content.mjs';
import { nginxDocsMoves } from '../lib/moves.mjs';
import { parseRedirects } from '../checks/redirects.mjs';

const FIXTURE = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures/docs-bundle');

/** A copy of the fixture bundle, changed by `edit(dir)`. */
function copy(edit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-bundle-'));
  fs.cpSync(FIXTURE, dir, { recursive: true });
  edit(path.join(dir, 'docs-content'));
  return dir;
}

test('reads the tree and every page; developer pages are the contributor groups and the API guide', () => {
  const c = readDocsContent(FIXTURE);
  assert.equal(c.release, 'v9.9.9');
  assert.equal(c.pages.size, 5);
  assert.deepEqual([...c.developer].sort(), ['api', 'contributing/first-contribution']);
  assert.deepEqual(c.order.users, ['getting-started', 'your-first-task', 'backups']);
  assert.equal(docsHref('backups', c.developer), '/docs/backups/');
  assert.equal(docsHref('api', c.developer), '/developers/docs/api/');
});

test('a bundle without docs-content/ gives null', () => {
  assert.equal(readDocsContent(fs.mkdtempSync(path.join(os.tmpdir(), 'no-docs-'))), null);
});

test('a missing page fails naming it', () => {
  const dir = copy((d) => fs.rmSync(path.join(d, 'pages/backups.json')));
  assert.throws(() => readDocsContent(dir), /backups is in nav\.json but pages\/backups\.json is missing/);
});

test('a page not in the tree fails naming it', () => {
  const dir = copy((d) => fs.writeFileSync(path.join(d, 'pages/stray.json'), '{"schema":1,"slug":"stray"}'));
  assert.throws(() => readDocsContent(dir), /pages\/stray\.json is not in nav\.json/);
});

test('an unknown audience fails naming the group', () => {
  const dir = copy((d) => {
    const f = path.join(d, 'nav.json');
    fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('"audience": "contributors"', '"audience": "admins"'));
  });
  assert.throws(() => readDocsContent(dir), /group "Contributing" has an unknown audience "admins"/);
});

test('the user tree holds no contributor group and no developer page; the developer tree holds them', () => {
  const c = readDocsContent(FIXTURE);
  const users = treeFor(c, 'users');
  assert.deepEqual(users.map((e) => e.key), ['use']);
  assert.ok(!users.flatMap((e) => e.groups).some((g) => g.audience === 'contributors'));
  const devs = treeFor(c, 'developers');
  assert.deepEqual(devs.flatMap((e) => e.groups.flatMap((g) => g.items.map((i) => i.href))), ['/developers/docs/api/', '/developers/docs/contributing/first-contribution/']);
});

test('links to moved pages point at /developers/docs/, fragments kept, others untouched', () => {
  const c = readDocsContent(FIXTURE);
  const html = rewriteBody(c.pages.get('getting-started').html, c.developer);
  assert.match(html, /href="\/docs\/backups\/"/);
  assert.match(html, /href="\/developers\/docs\/api\/#auth"/);
  assert.match(rewriteBody('<a href="/docs/contributing/first-contribution">x</a>', c.developer), /href="\/developers\/docs\/contributing\/first-contribution\/"/);
});

test('one redirect rule moves every developer page, and its samples land on the new addresses', () => {
  const c = readDocsContent(FIXTURE);
  const lines = nginxDocsMoves(c);
  const redirects = parseRedirects(lines.join('\n'));
  assert.deepEqual(redirects.map((r) => [r.from, r.to]).sort(), movedDocs(c).map((m) => [m.from, m.to]).sort());
  assert.deepEqual(nginxDocsMoves(null), []);
});

test('a checklist box says its state, so screen readers and axe find a label', () => {
  assert.equal(labelChecklists('<li><input disabled="" type="checkbox"> Back up</li>'), '<li><input disabled="" type="checkbox" aria-label="Not done"> Back up</li>');
  assert.equal(labelChecklists('<li><input checked="" disabled="" type="checkbox"> Done</li>'), '<li><input checked="" disabled="" type="checkbox" aria-label="Done"> Done</li>');
  assert.equal(labelChecklists('<input type="checkbox" aria-label="x" disabled>'), '<input type="checkbox" aria-label="x" disabled>');
  assert.equal(labelChecklists('<input type="search">'), '<input type="search">');
});
