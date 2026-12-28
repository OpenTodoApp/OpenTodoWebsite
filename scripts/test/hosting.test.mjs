// How do you want to run it? (hosting-choice): /get/ and /get/ offer your own hardware and
// managed hosting side by side, own hardware first; PikaPods always comes with the disclosure and
// is never called recommended or the easiest. Runs over dist/ after a build.
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { htmlFiles, load } from '../checks/lib.mjs';
import { PATH } from '../../src/i18n/path/index.mjs';

const deChrome = PATH.de.chrome;

const dist = path.resolve('dist');
const built = fs.existsSync(path.join(dist, 'index.html'));
const skip = !built && 'no dist/ (run npm run build first)';
const PIKAPODS = 'https://www.pikapods.com/apps/opentodo';
const INSTAPODS = 'https://app.instapods.com/signup?r=opentodo';
const text = (el) => el.text.replace(/\s+/g, ' ').trim();

test('/get/ offers own hardware first, then managed hosting, naming no host (site-hubs)', { skip }, () => {
  const choice = load(path.join(dist, 'get/index.html')).querySelector('#run');
  assert.ok(choice, 'a #run section');
  assert.equal(text(choice.querySelector('h2')), 'How do you want to run it?');
  const items = choice.querySelectorAll('li');
  assert.deepEqual(items.map((li) => text(li.querySelector('h3'))), ['On your own hardware', 'Managed hosting']);
  assert.match(text(items[0]), /Free/);
  for (const name of ['Docker', 'the binary', 'Raspberry Pi', 'NAS', 'server app stores']) {
    assert.ok(items[0].querySelectorAll('a').some((a) => text(a) === name), `links ${name}`);
  }
  assert.equal(items[1].querySelector('a.btn').getAttribute('href'), '/get/run/', 'managed hosting leads to /get/run/');
  assert.doesNotMatch(text(choice), /PikaPods|InstaPods/, 'no host named in the choice');
  assert.equal(items[0].querySelector('a.btn').getAttribute('class'), items[1].querySelector('a.btn').getAttribute('class'), 'equal weight');
});

test('Support names hosting on PikaPods as a way to help', { skip }, () => {
  const help = load(path.join(dist, 'support/index.html')).querySelector('#help');
  const line = help.querySelectorAll('li').find((p) => text(p) === 'Host on PikaPods: part of what you pay goes to the project.');
  assert.ok(line && line.querySelector(`a[href="${PIKAPODS}"]`));
});

test('no page calls PikaPods recommended or the easiest', { skip }, () => {
  const checked = [];
  for (const file of htmlFiles(dist)) {
    // The Docs are the app's words from the bundle (docs-in-site-layout), not the site's.
    if (/^(developers\/)?docs\//.test(path.relative(dist, file).split(path.sep).join('/'))) continue;
    const body = load(file).querySelector('main');
    if (!body || !text(body).includes('PikaPods')) continue;
    assert.doesNotMatch(text(body), /recommended|easiest/i, path.relative(dist, file));
    checked.push(path.relative(dist, file));
  }
  for (const page of ['get/run/index.html', 'support/index.html']) assert.ok(checked.includes(page), `${page} is checked`);
});

// The hosting page (hosting-choice-page): where to run OpenTodo. Every listed host and your own
// server, in one stated order, each with the same facts in the same order, one button of the same
// weight and its steps; the hosts' facts dated; the disclosure exactly once.
const FACTS = ['Cost', 'Setup', 'Updates', 'Backups', 'HTTPS and domain', 'Leaving'];

test('/get/run/ helps a person choose: the options side by side with the same facts', { skip }, () => {
  const root = load(path.join(dist, 'get/run/index.html'));
  const main = root.querySelector('main');
  assert.match(text(root.querySelector('head title')), /^Where to run OpenTodo/);
  assert.equal(text(main.querySelector('h1')), 'Where to run OpenTodo');
  assert.match(text(main.querySelector('.hosting-order')), /least first/);
  const options = main.querySelectorAll('.hosting-option');
  assert.deepEqual(options.map((o) => text(o.querySelector('h2'))), ['PikaPods', 'InstaPods', 'Your own server'], 'the order');
  // Each card opens with whom it suits, its cost in a few words and its button (hosting-cards).
  assert.deepEqual(options.map((o) => text(o.querySelector('.hosting-price'))), ['From $2 a month', 'From $3 a month', 'Free']);
  for (const o of options) {
    assert.ok(text(o.querySelector('.hosting-who')), 'whom it suits');
    assert.equal(o.querySelectorAll('.hosting-top a.btn, .hosting-top a.hosting-badge').length, 1, 'the button at the top');
    assert.equal(text(o.querySelector('details.hosting-steps > summary')), 'Set it up', 'the steps folded, readable without JavaScript');
  }
  const buttons = options.map((o) => o.querySelectorAll('a.btn, a.hosting-badge'));
  for (const [i, o] of options.entries()) {
    assert.deepEqual(o.querySelectorAll('dt').map(text), FACTS, `${text(o.querySelector('h2'))}: the same facts in the same order`);
    assert.equal(buttons[i].length, 1, 'one button each');
    assert.ok(o.querySelectorAll('ol.steps > li').length >= 3, 'its setup steps');
  }
  assert.deepEqual(buttons.map((b) => b[0].getAttribute('class')), ['hosting-badge', 'hosting-badge', 'btn btn-primary'], 'each host its own deploy button, the own server the primary button');
  assert.deepEqual(buttons.map((b) => b[0].getAttribute('href')), [PIKAPODS, INSTAPODS, '/get/run/self-host/']);
  const badges = buttons.slice(0, 2).map((b) => b[0].querySelector('img'));
  assert.deepEqual(badges.map((i) => i.getAttribute('src')), ['/badges/pikapods-run.svg', '/badges/instapods-deploy.svg'], 'deploy buttons served by the site');
  assert.deepEqual(badges.map((i) => i.getAttribute('alt')), ['Run on PikaPods', 'Deploy on InstaPods']);
  assert.equal(new Set(badges.map((i) => i.getAttribute('height'))).size, 1, 'deploy buttons of the same height');
  assert.ok(!/checked \d/.test(text(main)), 'no “checked on” line (the owner, 2026-12-03)');
  for (const href of ['/get/run/self-host/', '/get/']) assert.ok(main.querySelector(`#own a[href="${href}"]`), `own server links ${href}`);
  assert.ok(text(main.querySelector('#instapods')).includes('setup token'), 'InstaPods’ setup token step');
  assert.ok(!text(main).includes('Railway'), 'Railway is no longer listed');
});

test('/get/run/ marks each paid link, beside it, and shows no logo but the deploy buttons (hosting-paid-links)', { skip }, () => {
  const main = load(path.join(dist, 'get/run/index.html')).querySelector('main');
  const note = (name) => `${name} shares part of its revenue with OpenTodo.`;
  for (const [id, name] of [['pikapods', 'PikaPods'], ['instapods', 'InstaPods']]) {
    assert.equal(text(main.querySelector(`#${id} .hosting-top .hosting-share`)), note(name), `${name}: beside its button`);
  }
  assert.ok(text(main.querySelector('.hosting-other #werkstatt')).endsWith(note('Werkstatt')), 'Werkstatt: at the end of its line');
  assert.equal(main.querySelector('#own .hosting-share'), null, 'the own server has no such line');
  assert.equal(text(main).match(/shares part of its revenue/g).length, 3, 'one note for each paid link');
  assert.deepEqual(main.querySelectorAll('img').map((i) => i.getAttribute('src')), ['/badges/pikapods-run.svg', '/badges/instapods-deploy.svg'], 'no logos but the hosts’ deploy buttons, served by the site');
  assert.equal(main.querySelectorAll('.hosting-other a.hosting-badge, .hosting-other img').length, 0, 'other hosts have a text link, no button');
  assert.doesNotMatch(text(main), /\bbest\b|cheapest|recommended|easiest/i);
});

test('/get/run/ lists the other hosts under the options, one line each (hosting-cards)', { skip }, () => {
  const main = load(path.join(dist, 'get/run/index.html')).querySelector('main');
  const other = main.querySelector('.hosting-other');
  assert.ok(other, 'an Also hosted by list');
  assert.equal(text(other.querySelector('h2')), 'Also hosted by');
  const items = other.querySelectorAll('li');
  assert.deepEqual(items.map((li) => li.querySelector('a').getAttribute('href')), ['https://opentodo.werkstatt.site/?ref=opentodo']);
  assert.match(text(items[0]), /^Werkstatt: .*\$9\.90 a month\. Werkstatt shares /);
  assert.ok(main.querySelectorAll('.hosting-option').every((o) => !text(o).includes('Werkstatt')), 'not among the options');
});

test('the header lists the hubs, each marked current on its own pages (site-hubs, hosting-in-header, community-directory)', { skip }, () => {
  const current = { 'index.html': null, 'de/index.html': null, 'blog/index.html': 'Blog', 'get/index.html': 'Get OpenTodo', 'get/run/index.html': 'Hosting', 'get/run/self-host/index.html': 'Hosting', 'get/apps/index.html': 'Get OpenTodo', 'get/community/index.html': 'Community', 'get/community/dayline/index.html': 'Community', 'features/index.html': 'Features' };
  for (const [page, hub] of Object.entries(current)) {
    const header = load(path.join(dist, page)).querySelector('header.site-header');
    for (const nav of [header.querySelector('.nav-desktop'), header.querySelector('.nav-menu nav')]) {
      const links = nav.querySelectorAll('a.nav-link');
      const names = ['Features', 'Learn', 'Get OpenTodo', 'Hosting', 'Community', 'Blog', 'Docs'];
      // German pages have a German header (german-pages D7).
      assert.deepEqual(links.map((a) => text(a)), page.startsWith('de/') ? names.map((n) => deChrome[n]) : names, page);
      const marked = links.filter((a) => a.getAttribute('aria-current') === 'page').map((a) => text(a));
      assert.deepEqual(marked, hub ? [hub] : [], `${page}: current item`);
    }
    assert.equal(header.querySelectorAll('a[href*="pikapods"]').length, 0, `${page}: the header never links PikaPods`);
  }
});

test('the search index and the sitemap list /get/run/', { skip }, () => {
  const index = JSON.parse(fs.readFileSync(path.join(dist, 'search.json'), 'utf8'));
  assert.ok(index.some((e) => e.u === '/get/run/'), 'search.json');
  const maps = fs.readdirSync(dist).filter((n) => /^sitemap-\d+\.xml$/.test(n)).map((n) => fs.readFileSync(path.join(dist, n), 'utf8')).join('');
  assert.ok(maps.includes('<loc>https://open-todo.app/get/run/</loc>'), 'sitemap');
});

// The home page's ways in (layered-home): How OpenTodo works shows three equal cards in every
// language, at home, hosted and invited, with the cheapest host's price but no host's name, and
// no PikaPods link in the header or navigation.
test('every home page shows where the server runs, in three equal cards naming no host (layered-home)', { skip }, () => {
  for (const page of ['index.html', ...['de', 'fr', 'it', 'es', 'pt', 'zh', 'nl'].map((l) => `${l}/index.html`)]) {
    const root = load(path.join(dist, page));
    const cards = root.querySelectorAll('#how .lp-ways > li');
    assert.equal(cards.length, 3, `${page}: three cards`);
    const classes = cards.map((li) => li.querySelector('a.btn').getAttribute('class'));
    assert.ok(classes.every((c) => c === classes[0]), `${page}: equal weight`);
    assert.match(cards[0].querySelector('a.btn').getAttribute('href'), /\/get\/run\/self-host\/$/, `${page}: at home leads to self-host`);
    assert.equal(cards[1].querySelector('a.btn').getAttribute('href'), '/get/run/', `${page}: hosted leads to /get/run/`);
    assert.match(cards[2].querySelector('a.btn').getAttribute('href'), /\/get\/apps\/$/, `${page}: invited leads to the apps`);
    assert.match(text(cards[1]), /\$\d/, `${page}: a price`);
    assert.doesNotMatch(text(root.querySelector('#how')), /PikaPods|InstaPods/, `${page}: no host named`);
    assert.equal(root.querySelectorAll('#how .how-faq details').length, 6, `${page}: six common questions`);
    assert.equal(root.querySelectorAll('[data-home-part]').length, 5, `${page}: five parts`);
    assert.equal(root.querySelectorAll(`header a[href*="pikapods"], nav a[href*="pikapods"]`).length, 0, `${page}: no PikaPods link in the header or navigation`);
  }
});
