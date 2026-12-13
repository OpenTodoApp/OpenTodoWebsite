// structure-checks: each rule of the structure check passes a clean sample and fails a broken one.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allowedSections, checkStructure, ruleOf } from '../checks/structure.mjs';

function tmp(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'structure-'));
  for (const [p, body] of Object.entries(files)) {
    const file = path.join(dir, p);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, body);
  }
  return dir;
}

const SPEC = `# Spec

### Requirement: Structure checks
The check SHALL fail.

1. **Top-level sections.** A page sits under a first path segment not in this list: \`features\`, \`learn\`, \`get\`, \`blog\`, \`docs\`, \`about\`, plus the language prefix \`de\`. The check reads the list from here.
2. **Header.** At most six links.

#### Scenario: x
- **WHEN** \`resources\` appears
`;
const spec = (text = SPEC) => path.join(tmp({ 'spec.md': text }), 'spec.md');
const pairs = (list = []) => path.join(tmp({ 'pairs.json': JSON.stringify(list) }), 'pairs.json');

const NAV = [['/features/', 'Features'], ['/learn/', 'Learn'], ['/get/', 'Get OpenTodo'], ['/blog/', 'Blog'], ['/docs/', 'Docs']];
/** A page in the site layout. `current` is the header label marked current; `main` the body of <main>. */
function page({ h1 = '', main = '', current, nav = NAV, header = true, footer = true, head = '' } = {}) {
  const links = nav.map(([href, label]) => `<li><a class="nav-link" href="${href}"${label === current ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  return `<!doctype html><html><head><title>t</title>${head}</head><body>`
    + (header ? `<header class="site-header"><nav aria-label="Main"><ul>${links}</ul></nav><details class="lang-switch"><nav aria-label="Languages"><a href="/de/" aria-current="page">Deutsch</a></nav></details></header>` : '')
    + `<main>${h1 ? `<h1>${h1}</h1>` : ''}${main}</main>`
    + (footer ? `<footer class="site-footer"><a href="/about/">About</a></footer>` : '')
    + '</body></html>';
}
const hubLinks = '<a href="/features/">F</a><a href="/learn/">L</a><a href="/get/">G</a><a href="/blog/">B</a><a href="/docs/">D</a><a href="/about/">A</a>';
/** A clean site: home linking every hub, each hub marking itself. */
const clean = () => ({
  'index.html': page({ h1: 'Home', main: hubLinks }),
  'features/index.html': page({ h1: 'Features', current: 'Features' }),
  'learn/index.html': page({ h1: 'Learn', current: 'Learn' }),
  'get/index.html': page({ h1: 'Get', current: 'Get OpenTodo' }),
  'blog/index.html': page({ h1: 'Blog', current: 'Blog' }),
  'docs/index.html': page({ h1: 'Docs', current: 'Docs' }),
  'about/index.html': page({ h1: 'About' }),
  '404.html': page({ h1: 'Not found' }),
  'og/home.png': 'png',
  '_astro/a.js': '',
});
const run = (files, opts = {}) => checkStructure(tmp(files), { specFile: spec(), pairsFile: pairs(), docsShipped: false, ...opts });
const of = (problems, rule) => problems.filter((p) => ruleOf(p) === rule);

test('a clean site passes every rule', () => {
  assert.deepEqual(run(clean()), []);
});

test('sections: the list is the backticked names of rule 1', () => {
  assert.deepEqual([...allowedSections(SPEC)], ['features', 'learn', 'get', 'blog', 'docs', 'about', 'de']);
});

test('sections: a page under /resources/ fails naming it; assets are not judged', () => {
  const problems = run({ ...clean(), 'resources/index.html': page({ h1: 'R' }), 'resources/x/index.html': page({ h1: 'X' }), 'fonts/a.woff2': '' });
  const s = of(problems, 'top-level sections');
  assert.equal(s.length, 1);
  assert.match(s[0], /^\/resources\/: top-level sections: /);
});

test('sections: a spec without the requirement fails', () => {
  const problems = run(clean(), { specFile: spec('# Spec\n\n### Requirement: Website checks\n1. `features`\n') });
  assert.ok(problems.some((p) => p.includes('Structure checks requirement not found')), problems.join('\n'));
});

test('sections: a requirement without a list fails', () => {
  const problems = run(clean(), { specFile: spec('### Requirement: Structure checks\n1. **Top-level sections.** none\n') });
  assert.ok(problems.some((p) => p.includes('lists no top-level sections')));
});

test('header: a template page marking Learn fails naming Features; /about/ marking nothing passes', () => {
  const problems = run({ ...clean(), 'features/templates/weekly-review/index.html': page({ h1: 'Weekly review', current: 'Learn' }), 'features/index.html': page({ h1: 'Features', current: 'Features', main: '<a href="/features/templates/weekly-review/">W</a>' }) });
  assert.deepEqual(of(problems, 'header'), ['/features/templates/weekly-review/: header: marks Learn as current; expected Features']);
});

test('header: more than seven links, two current items, or none under a hub fail', () => {
  const eight = [...NAV, ['/about/', 'About'], ['/support/', 'Support'], ['/press/', 'Press']];
  const problems = run({
    ...clean(),
    'about/index.html': page({ h1: 'About', nav: eight }),
    'learn/index.html': page({ h1: 'Learn', nav: NAV.map(([h, l]) => [h, l]), current: 'Learn' }).replace('href="/blog/"', 'href="/blog/" aria-current="page"'),
    'get/index.html': page({ h1: 'Get' }),
  });
  const h = of(problems, 'header');
  assert.ok(h.some((p) => p.startsWith('/about/: header: the main navigation has 8 links')));
  assert.ok(h.some((p) => p.startsWith('/learn/: header: 2 items are marked current')));
  assert.ok(h.includes('/get/: header: marks no item as current; expected Get OpenTodo'));
});

test('chrome: a page missing the footer fails; shipped Docs are skipped', () => {
  const files = { ...clean(), 'about/index.html': page({ h1: 'About', footer: false }), 'docs/index.html': '<html><body><header class="docs-header"></header><main><h1>Docs</h1></main></body></html>' };
  const shipped = of(run(files, { docsShipped: true }), 'shared chrome');
  assert.deepEqual(shipped, ['/about/: shared chrome: no footer.site-footer; render the page in the site layout (Base.astro)']);
  const inSite = of(run(files, { docsShipped: false }), 'shared chrome');
  assert.equal(inSite.filter((p) => p.startsWith('/docs/')).length, 2);
});

test('headings: an undeclared duplicate fails naming both pages; a declared pair passes', () => {
  const files = { ...clean(), 'learn/index.html': page({ h1: 'Learn', current: 'Learn', main: '<a href="/learn/calendar-sync/">C</a>' }), 'learn/calendar-sync/index.html': page({ h1: 'Calendar sync', current: 'Learn' }), 'docs/index.html': page({ h1: 'Docs', current: 'Docs', main: '<a href="/docs/calendar-sync/">C</a>' }), 'docs/calendar-sync/index.html': page({ h1: ' calendar  SYNC ', current: 'Docs' }) };
  const h = of(run(files), 'headings');
  assert.equal(h.length, 1);
  assert.ok(h[0].includes('/learn/calendar-sync/') && h[0].includes('/docs/calendar-sync/'));
  assert.deepEqual(of(run(files, { pairsFile: pairs([{ pages: ['/docs/calendar-sync/', '/learn/calendar-sync/'], reason: 'Reference and guide link each other' }]) }), 'headings'), []);
});

test('headings: a declared pair without a reason fails', () => {
  const problems = run(clean(), { pairsFile: pairs([{ pages: ['/a/', '/b/'] }]) });
  assert.ok(of(problems, 'headings').some((p) => p.includes('/a/ + /b/ has no reason')));
});

test('headings: a page and its translation may share an <h1>', () => {
  const files = { ...clean(), 'de/index.html': page({ h1: 'Start', main: '<a href="/de/about/">A</a>' }), 'de/about/index.html': page({ h1: 'About' }) };
  assert.deepEqual(of(run(files), 'headings'), []);
});

test('depth: a page reachable only at depth 4 fails with its shortest path; header and footer links do not count', () => {
  const files = {
    ...clean(),
    'learn/index.html': page({ h1: 'Learn', current: 'Learn', main: '<a href="/learn/a/">a</a>' }),
    'learn/a/index.html': page({ h1: 'A', current: 'Learn', main: '<a href="/learn/a/b/">b</a>' }),
    'learn/a/b/index.html': page({ h1: 'B', current: 'Learn', main: '<a href="/learn/a/b/c/">c</a>' }),
    'learn/a/b/c/index.html': page({ h1: 'C', current: 'Learn' }),
    'about/orphan/index.html': page({ h1: 'Orphan' }),
    'about/hidden/index.html': page({ h1: 'Hidden', head: '<meta name="robots" content="noindex">' }),
  };
  const d = of(run(files), 'depth');
  assert.ok(d.includes('/learn/a/b/c/: depth: 4 links from the home page (/ → /learn/ → /learn/a/ → /learn/a/b/ → /learn/a/b/c/); link it from a page at most 2 links deep'), d.join('\n'));
  assert.ok(d.some((p) => p.startsWith('/about/orphan/: depth: not reachable')));
  assert.equal(d.length, 2);
});

test('depth: shipped Docs are exempt', () => {
  const files = { ...clean(), 'docs/deep/index.html': page({ h1: 'Deep', current: 'Docs' }) };
  assert.deepEqual(of(run(files, { docsShipped: true }), 'depth'), []);
  assert.equal(of(run(files, { docsShipped: false }), 'depth').length, 1);
});

test('section navigation: an API page missing from the rail fails', () => {
  const rail = '<nav aria-label="API"><a href="/developers/api/tasks/">Tasks</a></nav>';
  const files = {
    ...clean(),
    'docs/index.html': page({ h1: 'Docs', current: 'Docs', main: '<a href="/developers/api/">API</a>' }),
    'developers/api/index.html': page({ h1: 'API', current: 'Docs', main: `${rail}<a href="/developers/api/notes/">n</a>` }),
    'developers/api/tasks/index.html': page({ h1: 'Tasks API', current: 'Docs', main: rail }),
    'developers/api/notes/index.html': page({ h1: 'Notes API', current: 'Docs', main: rail }),
  };
  const s = of(run(files, { specFile: spec(SPEC.replace('`about`', '`about`, `developers`')) }), 'section navigation');
  assert.deepEqual(s, ['/developers/api/notes/: section navigation: missing from the navigation of /developers/api/; add it to the section\'s sidebar or rail']);
});

test('breadcrumbs: a list starting with the wrong hub fails; the home crumb and hubless pages are skipped', () => {
  const ld = (items) => `<script type="application/ld+json">${JSON.stringify({ '@graph': [{ '@type': 'BreadcrumbList', itemListElement: items.map((u, i) => ({ '@type': 'ListItem', position: i + 1, name: u, item: `https://open-todo.app${u}` })) }] })}</script>`;
  const files = {
    ...clean(),
    'features/index.html': page({ h1: 'Features', current: 'Features', main: '<a href="/features/weekly/">w</a><a href="/features/ok/">o</a>' }),
    'features/weekly/index.html': page({ h1: 'Weekly', current: 'Features', head: ld(['/', '/learn/', '/features/weekly/']) }),
    'features/ok/index.html': page({ h1: 'Ok', current: 'Features', head: ld(['/', '/features/', '/features/ok/']) }),
    'about/index.html': page({ h1: 'About', head: ld(['/', '/learn/']) }),
  };
  assert.deepEqual(of(run(files), 'breadcrumbs'), ['/features/weekly/: breadcrumbs: the BreadcrumbList starts at /learn/; start it at its hub, Features (/features/)']);
});

test('languages: a German page linking an English page with a German twin fails; English-only links need hreflang="en"', () => {
  const nav = [['/de/get/', 'Get OpenTodo'], ['/de/learn/', 'Learn']];
  const files = {
    ...clean(),
    'de/index.html': page({ h1: 'Start', nav, main: '<a href="/de/get/">g</a>' }),
    'de/get/index.html': page({ h1: 'Holen', nav, current: 'Get OpenTodo', main: '<a href="/learn/">Learn</a><a href="/blog/" hreflang="en">Blog</a><a href="/about/">About</a><a href="/de/">Start</a>' }),
    'de/learn/index.html': page({ h1: 'Lernen', nav, current: 'Learn' }),
  };
  const l = of(run(files), 'languages');
  assert.ok(l.includes('/de/get/: languages: links the English /learn/; link /de/learn/ instead'), l.join('\n'));
  assert.ok(l.includes('/de/get/: languages: links the English-only /about/ without hreflang="en"; add it'));
  // The /blog/ link carries hreflang="en"; the footer's /about/ link fails on every German page.
  assert.equal(l.length, 4, l.join('\n'));
  assert.ok(!l.some((p) => p.includes(' /blog/ ')));
});
