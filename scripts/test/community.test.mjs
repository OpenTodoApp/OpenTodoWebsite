// The community link (website-discord-link D5): every built page's footer links to the
// Discord server as a plain anchor, and nothing on any page is loaded from Discord.
// Runs over dist/ after a build; skipped when there is no build.
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { htmlFiles, load } from '../checks/lib.mjs';

// The site-wide constants, read from the source so this test needs no TypeScript loader.
const siteSource = fs.readFileSync(path.resolve('src/lib/site.ts'), 'utf8');
const constant = (key) => /'([^']+)'/.exec(siteSource.split(`${key}:`)[1])[1];
const SITE = { discord: constant('discord'), appRepo: constant('appRepo'), x: constant('x'), sponsor: constant('sponsor'), merch: constant('merch') };

const dist = path.resolve('dist');
const built = fs.existsSync(path.join(dist, 'index.html'));

// The footer's Community row (website-restyle-chrome D4): text links with an icon, no brand buttons.
test('the footer of the home page and of a translated page links to Discord as text', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  for (const page of ['index.html', 'it/index.html', 'about/index.html']) {
    const root = load(path.join(dist, page));
    const links = root.querySelectorAll('footer nav[aria-label="Community"] a').filter((a) => a.getAttribute('href') === SITE.discord);
    assert.equal(links.length, 1, `${page}: one Discord link in the Community row`);
    assert.match(links[0].text, /Discord/);
    assert.equal(root.querySelectorAll('footer a.btn').length, 0, `${page}: no buttons in the footer`);
  }
});

test('the footer links the support page, not the ways to give (support-page-only)', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const sponsor = /'([^']+)'/.exec(siteSource.split('sponsor:')[1])[1];
  const coffee = /'([^']+)'/.exec(siteSource.split('coffee:')[1])[1];
  const root = load(path.join(dist, 'index.html'));
  // Star sits on the footer's brand line, Discord in its Community row (site-hubs).
  const hrefs = root.querySelectorAll('footer a').map((a) => a.getAttribute('href'));
  assert.ok(hrefs.includes(SITE.discord), 'footer links Discord');
  assert.ok(hrefs.includes('/support/'), 'footer links the support page');
  for (const h of [sponsor, coffee, SITE.merch]) assert.ok(!hrefs.includes(h), `footer does not link ${h}`);
  assert.ok(root.querySelector(`footer .footer-brand a[href="${SITE.appRepo}"]`), 'footer brand line links the repository');
});

// The Discord button (website-discord-invite): blurple, the logo hidden from assistive
// technology, a label that names Discord, on the home pages, at the end of content
// pages, on About and the Academy home (which took over Learn and Help, academy D1).
test('the Discord button is on Support and Learn, not on the home page (site-hubs)', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  for (const page of ['index.html', 'de/index.html']) {
    const root = load(path.join(dist, page));
    assert.equal(root.querySelector('#community'), null, `${page}: no community section`);
    assert.equal(root.querySelectorAll('main a.btn-discord').length, 0, `${page}: no Discord button above the footer`);
  }
  for (const page of ['support/index.html', 'learn/index.html']) {
    const root = load(path.join(dist, page));
    const inMain = root.querySelectorAll('a.btn-discord').filter((a) => !a.closest('footer'));
    assert.ok(inMain.length >= 1, `${page}: a Discord button outside the footer`);
    for (const a of inMain) {
      assert.equal(a.getAttribute('href'), SITE.discord);
      assert.equal(a.querySelector('svg').getAttribute('aria-hidden'), 'true');
      assert.match(a.text, /Discord/);
    }
  }
});

test('About and the Academy link to Discord beside the issue tracker', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const about = load(path.join(dist, 'about/index.html'));
  const item = about.querySelectorAll('#who li').find((li) => li.querySelector(`a[href="${SITE.discord}"]`));
  assert.ok(item, 'about: a "Who makes it" item links to Discord');
  assert.ok(item.querySelector(`a[href="${SITE.appRepo}/issues"]`), 'about: the same item links to the issue tracker');
  const help = load(path.join(dist, 'learn/index.html'));
  const lede = help.querySelector('#fix .catalog-help');
  const hrefs = lede.querySelectorAll('a').map((a) => a.getAttribute('href'));
  assert.deepEqual(hrefs, [SITE.discord, `${SITE.appRepo}/issues`], 'academy: Discord then the issue tracker');
});

test('nothing on any page is loaded from Discord', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const offenders = [];
  for (const file of htmlFiles(dist)) {
    const root = load(file);
    for (const el of root.querySelectorAll('script[src], link[href], img[src], iframe[src], source[src]')) {
      const url = el.getAttribute('src') ?? el.getAttribute('href');
      if (/discord/i.test(url)) offenders.push(`${path.relative(dist, file)}: ${url}`);
    }
  }
  assert.deepEqual(offenders, []);
});

// The support page (website-support-page): the approved text, the buttons from the
// site-wide constants, and the ways to it from every page.
const SUPPORT = { sponsor: constant('sponsor'), coffee: constant('coffee') };

test('the support page shows the promises and the buttons, and no costs', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const root = load(path.join(dist, 'support/index.html'));
  const main = root.querySelector('main') ?? root;
  assert.equal(main.querySelector('h1').text.trim(), 'Support OpenTodo');
  assert.equal(main.querySelectorAll('#promise ol > li').length, 5, 'five promises');
  assert.equal(main.querySelector('#costs'), null, 'no costs section (support-page-only)');
  assert.ok(!/€/.test(main.text), 'no amounts in euros');
  assert.equal(main.querySelectorAll(`a.btn-sponsor[href="${SUPPORT.sponsor}"]`).length, 1, 'one sponsor button');
  assert.equal(main.querySelectorAll(`a.btn-coffee[href="${SUPPORT.coffee}"]`).length, 1, 'one coffee button');
  assert.ok(main.querySelector(`#help a.btn-discord[href="${SITE.discord}"]`), 'the Discord button');
  for (const a of main.querySelectorAll('a.btn-sponsor')) assert.equal(a.querySelector('svg').getAttribute('aria-hidden'), 'true');
});

// Support is asked for only on /support/ (support-page-only): elsewhere at most a plain link to it.
const ASKS = [SUPPORT.coffee, SUPPORT.sponsor, SITE.merch];
test('every way in leads to the support page, and no other page asks for money', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  for (const page of ['index.html', 'it/index.html', 'about/index.html']) {
    const root = load(path.join(dist, page));
    // The header stays to four destinations and the demo (website-restyle-chrome D1); Support is in the footer's Project group.
    assert.ok(root.querySelectorAll('footer nav[aria-label="Project"] a[href="/support/"]').length >= 1, `${page}: the footer links to it`);
    const hrefs = root.querySelectorAll('a').map((a) => a.getAttribute('href'));
    for (const ask of ASKS) assert.ok(!hrefs.includes(ask), `${page}: no link to ${ask}`);
  }
  // One action per page end (website-restyle-cta D1), with no support line.
  const guide = fs.readdirSync(path.join(dist, 'learn/library/methods')).find((d) => fs.existsSync(path.join(dist, 'learn/library/methods', d, 'index.html')));
  const end = load(path.join(dist, 'learn/library/methods', guide, 'index.html')).querySelector('.end-cta');
  assert.equal(end.querySelectorAll('a').length, 1, 'end of a guide: one action');
  const post = fs.readdirSync(path.join(dist, 'blog')).find((d) => fs.existsSync(path.join(dist, 'blog', d, 'index.html')) && !['page', 'category', 'series'].includes(d));
  const postEnd = load(path.join(dist, 'blog', post, 'index.html')).querySelector('.end-cta');
  assert.equal(postEnd.querySelectorAll('a').length, 1, 'end of a post: one action, no support line');
  assert.ok(load(path.join(dist, 'about/index.html')).querySelector('#licence a[href="/support/"]'), 'About, licence section');
});

// The X account (website-x-link): a text item after Discord in every footer, and a link on About; no request to X.
test('the footer links to the X account after Discord, and About names it', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  for (const page of ['index.html', 'it/index.html']) {
    const root = load(path.join(dist, page));
    const items = root.querySelectorAll('footer nav[aria-label="Community"] li a').map((a) => a.getAttribute('href'));
    assert.ok(items.includes(SITE.x), `${page}: footer links to X`);
    assert.equal(items.indexOf(SITE.x), items.indexOf(SITE.discord) + 1, `${page}: X follows Discord`);
    const loaded = root.querySelectorAll('script[src], img[src], iframe[src], link[href]').map((e) => e.getAttribute('src') ?? e.getAttribute('href') ?? '');
    assert.ok(!loaded.some((u) => /x\.com|twitter\.com/.test(u)), `${page}: nothing loaded from X`);
  }
  const about = load(path.join(dist, 'about/index.html'));
  assert.ok(about.querySelector(`#who a[href="${SITE.x}"]`), 'about: "Who makes it" links to X');
});

// Buy Me a Coffee first (coffee-first): people support the project mainly there.
test('Buy Me a Coffee comes before GitHub Sponsors on the support page', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const support = load(path.join(dist, 'support/index.html')).querySelector('main');
  for (const row of support.querySelectorAll('.cta-row').filter((r) => r.querySelector('a.btn-coffee'))) {
    const hrefs = row.querySelectorAll('a').map((a) => a.getAttribute('href'));
    const c = hrefs.indexOf(SUPPORT.coffee);
    const s = hrefs.indexOf(SUPPORT.sponsor);
    assert.ok(c !== -1 && s !== -1 && c < s, 'coffee before sponsor');
  }
});

// The merch shop (website-merch-link): one line on Support, and nothing loaded from Spreadshop on any page.
test('Support links the merch shop, and nothing loads from Spreadshop', { skip: !built && 'no dist/ (run npm run build first)' }, () => {
  const support = load(path.join(dist, 'support', 'index.html'));
  assert.ok(support.querySelector(`#help a[href="${SITE.merch}"]`), 'Support links the shop');
  for (const page of ['index.html', 'support/index.html']) {
    const html = fs.readFileSync(path.join(dist, page), 'utf8');
    assert.ok(!/<(script|img|iframe|link)[^>]+myspreadshop/i.test(html), `${page}: nothing is requested from Spreadshop`);
  }
});
