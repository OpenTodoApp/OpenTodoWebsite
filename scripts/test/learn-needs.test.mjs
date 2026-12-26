// Learn by need (learn-by-need): one place per entry, and the pages built from the table.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load } from '../checks/lib.mjs';
import { CARD_SHOTS, FIRST_READS, NEEDS, needHref, needProblems } from '../lib/learn-needs.mjs';

const dist = path.resolve('dist');
const built = fs.existsSync(path.join(dist, 'learn/for'));
const skip = !built && 'no dist/ (run npm run build first)';

test('an entry missing from the table, listed twice or gone is named', () => {
  const needs = [{ slug: 'home', entries: ['idea:a', 'idea:b'] }, { slug: 'work', entries: ['idea:a'] }];
  const p = needProblems(['idea:a', 'idea:c'], needs);
  assert.ok(p.some((x) => x.includes('"idea:a"') && x.includes('"home"') && x.includes('"work"')));
  assert.ok(p.some((x) => x.includes('"idea:c"') && x.includes('under no need')));
  assert.ok(p.some((x) => x.includes('"idea:b"') && x.includes('not published')));
  assert.deepEqual(needProblems(['idea:a'], [{ slug: 'home', entries: ['idea:a'] }]), []);
});

test('covers, first reads and card shots name entries of the table, and crops stay inside the picture', () => {
  const all = new Set(NEEDS.flatMap((n) => n.entries));
  for (const n of NEEDS.filter((x) => x.group === 'life')) assert.ok(all.has(n.cover), `${n.slug}: cover ${n.cover}`);
  for (const e of [...FIRST_READS, ...Object.keys(CARD_SHOTS)]) assert.ok(all.has(e), e);
  for (const [e, { crop: [x, y, w] }] of Object.entries(CARD_SHOTS)) assert.ok(x >= 0 && y >= 0 && y < 1 && w > 0 && x + w <= 1.002, `${e}: ${[x, y, w]}`);
});

test('the Learn home links every need, and each need page links all its entries', { skip }, () => {
  const home = load(path.join(dist, 'learn/index.html'));
  for (const n of NEEDS) {
    assert.ok(home.querySelector(`main a[href="${needHref(n)}"]`), `/learn/ links ${n.slug}`);
    if (n.href) continue;
    const page = load(path.join(dist, needHref(n), 'index.html'));
    const links = new Set(page.querySelectorAll('.learn-main a[href]').map((a) => a.getAttribute('href')));
    for (const e of n.entries) {
      const slug = e.slice(e.indexOf(':') + 1);
      assert.ok([...links].some((l) => l.endsWith(`/${slug}/`)), `${needHref(n)} links ${e}`);
    }
  }
});

test('a lesson, an idea, a method, a how-to, a template and a switch guide end with three others for the same need', { skip }, () => {
  for (const p of ['learn/home-and-family/recurring-chores', 'learn/ideas/plant-watering-reminders', 'learn/library/methods/kanban', 'learn/library/how-tos/make-a-task-repeat', 'features/templates/household-chores', 'learn/library/switch/todoist']) {
    const more = load(path.join(dist, p, 'index.html')).querySelector('.need-more');
    assert.ok(more, p);
    const cards = more.querySelectorAll('.idea-card').map((a) => a.getAttribute('href'));
    assert.equal(cards.length, 3, p);
    assert.ok(!cards.includes(`/${p}/`), `${p} does not suggest itself`);
  }
});
