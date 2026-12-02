// Each website check fails on a deliberately broken sample (website-platform task 4.1).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLinks } from '../checks/links.mjs';
import { checkEmoji } from '../checks/emoji.mjs';
import { checkScripts } from '../checks/scripts.mjs';

function site(pages) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-'));
  for (const [p, html] of Object.entries(pages)) {
    const file = path.join(dir, p);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
  }
  return dir;
}
const page = (body) => `<!doctype html><html><head><title>t</title></head><body>${body}</body></html>`;

test('links: a clean sample passes', () => {
  const dir = site({ 'index.html': page('<a href="/a/">a</a> <a href="/a/#x">x</a>'), 'a/index.html': page('<h2 id="x">X</h2>') });
  assert.deepEqual(checkLinks(dir).problems, []);
});

test('links: names the page and the broken link or fragment', () => {
  const dir = site({ 'index.html': page('<a href="/missing/">m</a> <a href="/docs/a/#nope">n</a> <img src="/x.webp" alt="">'), 'docs/a/index.html': page('<p id="yes">y</p>') });
  const { problems } = checkLinks(dir);
  assert.ok(problems.includes('/: broken link /missing/'));
  assert.ok(problems.includes('/: broken link /x.webp'));
  assert.ok(problems.some((p) => p.includes('#nope')));
});

test('emoji: icon-like symbols in navigation, buttons and list markers fail', () => {
  const dir = site({ 'index.html': page('<nav><a href="/">📥 Inbox</a></nav><button>▶ Play</button><ul><li>✅ Done</li></ul><p>Plain text with Settings → Data is fine.</p><code>✓</code>') });
  const { problems } = checkEmoji(dir);
  assert.equal(problems.filter((p) => p.includes('📥')).length >= 1, true);
  assert.ok(problems.some((p) => p.includes('▶')));
  assert.ok(problems.some((p) => p.includes('✅')));
  assert.ok(!problems.some((p) => p.includes('→')));
});

test('emoji: the docs are skipped and clean pages pass', () => {
  const dir = site({ 'index.html': page('<nav><a href="/">Inbox</a></nav>'), 'docs/index.html': page('<nav>📥</nav>') });
  assert.deepEqual(checkEmoji(dir).problems, []);
});

test('scripts: names the page and the third-party script', () => {
  const dir = site({
    'index.html': page('<script src="/_astro/a.js"></script><script src="https://analytics.pixari.dev/script.js"></script>'),
    'vs/index.html': page('<script src="https://cdn.example.com/x.js"></script>'),
  });
  assert.deepEqual(checkScripts(dir).problems, ['/vs/: third-party script https://cdn.example.com/x.js']);
});

test('redirects: a target that is not built, a hidden page and a bad sample are named', async () => {
  const { checkRedirects } = await import('../checks/redirects.mjs');
  const dir = site({ 'learn/index.html': page('<h2 id="faq">F</h2>'), 'old/index.html': page('x') });
  const conf = [
    '    location = /help/ { return 301 /learn/; }',
    '    location = /cost/ { return 301 /learn/#faq; }',
    '    location = /gone/ { return 301 /missing/; }',
    '    location = /old/ { return 301 /learn/; }',
    '    location = /notes/ { return 301 https://example.org/releases; }',
    '    location ~ ^/topics/([a-z-]+)/?$ { return 301 /learn/topic/$1/; } # e.g. /topics/x/ /nope',
  ].join('\n');
  const { problems } = checkRedirects(dir, conf);
  assert.ok(problems.some((p) => p.includes('/gone/ redirects to /missing/')));
  assert.ok(problems.some((p) => p.includes('/old/ is still built')));
  assert.ok(problems.some((p) => p.includes('/topics/x/ redirects to /learn/topic/x/')));
  assert.ok(problems.some((p) => p.includes('sample /nope does not match')));
  assert.ok(!problems.some((p) => p.includes('/help/') || p.includes('/cost/') || p.includes('/notes/')));
});

test('links: a docs page may link an address nginx.conf redirects to a built page; a site page may not (academy D1)', () => {
  const dir = site({ 'docs/a/index.html': page('<a href="/learn/">L</a>'), 'index.html': page('<a href="/learn/">L</a>'), 'academy/index.html': page('A') });
  const { problems } = checkLinks(dir, '    location = /learn/ { return 301 /academy/; }');
  assert.deepEqual(problems, ['/: broken link /learn/']);
});

test('search intent: two pages for one phrase, and a phrase inside another of the same type, are named (academy D8)', async () => {
  const { checkIntents, readIntents } = await import('../checks/search-intent.mjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'content-'));
  const write = (p, fm) => { const f = path.join(root, 'content', p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `---\n${fm}\n---\nBody\n`); };
  write('howto/make-a-task-repeat.md', 'title: Make a task repeat\nquery: make a task repeat');
  write('guides/weekly-review.md', 'title: Weekly review\nquery: weekly review');
  write('guides/weekly-review-template.md', 'title: Template\nquery: weekly review template');
  write('academy/home-and-family/recurring-chores.md', 'title: Chores\nquery: make a task repeat');
  write('academy/paths/home-and-family.md', 'title: Home and family');
  write('howto/draft.md', 'title: Draft\ndraft: true');
  write('howto/no-query.md', 'title: No query');
  const { problems } = checkIntents(readIntents(path.join(root, 'content')));
  assert.ok(problems.some((p) => p.includes('howto/make-a-task-repeat.md') && p.includes('academy/home-and-family/recurring-chores.md') && p.includes('both written for "make a task repeat"')), problems.join('\n'));
  assert.ok(problems.some((p) => p.includes('one phrase contains the other') && p.includes('weekly-review-template.md')));
  assert.ok(problems.some((p) => p.includes('howto/no-query.md: no "query"')));
  assert.equal(problems.length, 3, problems.join('\n'));
});

test('search intent: the published content has one page per phrase', async () => {
  const { checkIntents, readIntents } = await import('../checks/search-intent.mjs');
  assert.deepEqual(checkIntents(readIntents(path.resolve('src/content'))).problems, []);
});

test('redirects: a redirect that leads to another redirect is named with both lines (academy D1)', async () => {
  const { checkRedirects } = await import('../checks/redirects.mjs');
  const dir = site({ 'academy/index.html': page('x'), 'academy/library/how-tos/index.html': page('x') });
  const conf = [
    '    location = /help/ { return 301 /learn/; }',
    '    location = /learn/ { return 301 /academy/; }',
    '    location = /how-to/ { return 301 /learn/how-tos/; }',
    '    location ~ ^/learn/(how-tos|setup)/?$ { return 301 /academy/library/$1/; } # e.g. /learn/how-tos/',
  ].join('\n');
  const { problems } = checkRedirects(dir, conf);
  assert.ok(problems.some((p) => p.startsWith('nginx.conf:1:') && p.includes('/help/ redirects to /learn/, which nginx.conf:2 redirects again')));
  assert.ok(problems.some((p) => p.startsWith('nginx.conf:3:') && p.includes('nginx.conf:4 redirects again')));
  assert.ok(!problems.some((p) => p.startsWith('nginx.conf:2:') || p.startsWith('nginx.conf:4:')));
});

test('the SEO check names a missing description, a one-way hreflang and a page missing from the sitemap', async () => {
  const { checkSeo } = await import('../checks/seo.mjs');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'seo-'));
  const page = (rel, head) => { fs.mkdirSync(path.join(dir, rel), { recursive: true }); fs.writeFileSync(path.join(dir, rel, 'index.html'), `<html><head>${head}</head><body><h1>x</h1></body></html>`); };
  const alt = (hs) => hs.map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="https://open-todo.app${u}">`).join('');
  page('', `<title>Home</title><meta name="description" content="d"><link rel="canonical" href="https://open-todo.app/">${alt([['en', '/'], ['de', '/de/'], ['x-default', '/']])}`);
  page('de', `<title>Start</title><meta name="description" content="d"><link rel="canonical" href="https://open-todo.app/de/">${alt([['de', '/de/'], ['x-default', '/']])}`);
  page('about', '<title>About</title><link rel="canonical" href="https://open-todo.app/about/">');
  page('two', '<title>Two</title></head><body><h1>y</h1><img src="/a.png"><script type="application/ld+json">{</script>');
  fs.writeFileSync(path.join(dir, 'sitemap-0.xml'), '<urlset><url><loc>https://open-todo.app/</loc></url><url><loc>https://open-todo.app/de/</loc></url></urlset>');
  const { problems } = checkSeo(dir);
  assert.ok(problems.includes('/about/: no meta description'));
  assert.ok(problems.includes('/about/: not in the sitemap'));
  assert.ok(problems.includes('/about/: no structured data'));
  assert.ok(problems.includes('/two/: 2 <h1> headings, a page has exactly one'));
  assert.ok(problems.includes('/two/: image /a.png has no alt attribute'));
  assert.ok(problems.includes('/two/: structured data that is not valid JSON'));
  assert.ok(problems.some((p) => p.startsWith('/: hreflang de (/de/) does not list the same alternates back')));
});

test('server headers: the policy allows the scripts the script check allows, and the preview server sends it', async () => {
  const { serverHeaders } = await import('../serve.mjs');
  const headers = serverHeaders(fs.readFileSync(new URL('../../nginx.conf', import.meta.url), 'utf8'));
  const csp = Object.fromEntries(headers['Content-Security-Policy'].split('; ').map((d) => [d.split(' ')[0], d.split(' ').slice(1)]));
  const { ALLOWED_ORIGINS } = await import('../checks/scripts.mjs');
  assert.deepEqual(csp['script-src'].filter((o) => o.startsWith('https:')), ALLOWED_ORIGINS);
  assert.deepEqual(csp['connect-src'].filter((o) => o.startsWith('https:')), ALLOWED_ORIGINS);
  assert.deepEqual(csp['object-src'], ["'none'"]);
  assert.ok(headers['Strict-Transport-Security'] && headers['X-Content-Type-Options'] && headers['Referrer-Policy'] && headers['Permissions-Policy']);
  assert.equal(headers['Cache-Control'], undefined);
});
