// Content rules that fail the build (website-platform 2.3, switcher-pages 3.2, content-hub 1.1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT_TAGS, HOWTO_GROUPS, articleSchema, howtoSchema, switchSchema, templateSchema } from '../../src/content/schemas.mjs';

const today = () => new Date('2026-10-14T12:00:00Z');
const docExists = (h) => h.startsWith('/docs/real/');
const daysAgo = (n) => new Date(today().getTime() - n * 864e5).toISOString().slice(0, 10);
const messages = (r) => r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);

const as = articleSchema({ docExists, today });
test('a guide without lastReviewed fails; one 13 months old is stale', () => {
  const ok = { title: 't', summary: 's', lastReviewed: daysAgo(30), sources: ['/docs/real/x/'] };
  assert.equal(as.safeParse(ok).success, true);
  const { lastReviewed, ...missing } = ok;
  assert.ok(messages(as.safeParse(missing)).some((m) => m.includes('"lastReviewed" is required')));
  assert.ok(messages(as.safeParse({ ...ok, lastReviewed: daysAgo(396) })).some((m) => m.includes('stale')));
});

test('templates refuse undeclared labels and bad due offsets', () => {
  const ts = templateSchema({ docExists, today });
  const t = { title: 't', summary: 's', category: 'Home', lastReviewed: daysAgo(1), sources: ['/docs/real/x/'], labels: [{ name: 'a' }], howToUse: ['import it'], makeItYours: ['rename it'],
    projects: [{ name: 'P', tasks: [{ title: 'x', labels: ['b'] }, { title: 'y', due: 'tomorrow' }] }] };
  const m = messages(ts.safeParse(t));
  assert.ok(m.some((x) => x.includes('label "b" is not declared')));
  assert.ok(m.some((x) => x.includes('due must be a relative offset')));
});

import { blogSchema, blogSlugProblem } from '../../src/content/schemas.mjs';

const bs = blogSchema({ releaseExists: (v) => ['0.1.0', '0.2.0', '0.3.0'].includes(v) });
const post = (over = {}) => ({ title: 'T', summary: 'S', publishedAt: '2026-10-14', author: 'raffaele', category: 'news', ...over });

test('blog: a valid post passes', () => assert.equal(bs.safeParse(post()).success, true));

test('blog: a post without publishedAt fails naming the field', () => {
  const { publishedAt, ...rest } = post();
  assert.ok(messages(bs.safeParse(rest)).some((m) => m.startsWith('publishedAt: "publishedAt" is required')));
});

test('blog: a release post must name a released version', () => {
  assert.equal(bs.safeParse(post({ category: 'releases', release: '0.3.0' })).success, true);
  assert.ok(messages(bs.safeParse(post({ category: 'releases', release: '0.4.0' }))).some((m) => m.includes('0.4.0 is not a release')));
  assert.ok(messages(bs.safeParse(post({ category: 'releases' }))).some((m) => m.includes('must name the released version')));
  assert.ok(messages(bs.safeParse(post({ release: '0.3.0' }))).some((m) => m.includes('only for posts in the Releases category')));
});

test('blog: shippedIn must be a released version on an in-development post', () => {
  assert.equal(bs.safeParse(post({ category: 'development', inDevelopment: true, shippedIn: '0.3.0' })).success, true);
  assert.ok(messages(bs.safeParse(post({ category: 'development', inDevelopment: true, shippedIn: '9.9.9' }))).some((m) => m.includes('9.9.9 is not a release')));
});

test('blog: a cover without alt text fails', () => {
  assert.ok(messages(bs.safeParse(post({ cover: 'cover.png' }))).some((m) => m.startsWith('coverAlt:')));
});

test('blog: a series is a known id with a positive whole part number', () => {
  const ss = blogSchema({ releaseExists: () => false, seriesIds: ['in-practice'] });
  assert.equal(ss.safeParse(post({ series: 'in-practice', part: 1 })).success, true);
  assert.ok(messages(ss.safeParse(post({ series: 'elsewhere', part: 1 }))).some((m) => m.includes('"series" elsewhere is not in src/content/series.json')));
  assert.ok(messages(ss.safeParse(post({ series: 'in-practice' }))).some((m) => m.startsWith('part: a post in a series needs')));
  assert.ok(messages(ss.safeParse(post({ part: 2 }))).some((m) => m.startsWith('part: "part" is only for posts in a "series"')));
  for (const part of [0, -1, 1.5, '2']) assert.ok(messages(ss.safeParse(post({ series: 'in-practice', part }))).some((m) => m.startsWith('part:')), `part ${part}`);
});

test('blog: unknown category and reserved slugs are refused', () => {
  assert.ok(messages(bs.safeParse(post({ category: 'misc' }))).some((m) => m.startsWith('category:')));
  assert.match(blogSlugProblem('page'), /collides/);
  assert.match(blogSlugProblem('series'), /collides/);
  assert.equal(blogSlugProblem('hello-world'), null);
});

test('a how-to needs a known group and a search phrase; shot and minutes are optional', () => {
  const hs = howtoSchema({ docExists, today });
  const ok = { title: 't', summary: 's', query: 'make a task repeat', lastReviewed: daysAgo(3), sources: ['/docs/real/x/'], group: HOWTO_GROUPS[0] };
  assert.equal(hs.safeParse(ok).success, true);
  assert.equal(hs.safeParse(ok).data.audience, 'user');
  assert.ok(messages(hs.safeParse({ ...ok, group: 'Misc' })).some((m) => m.includes('"group" must be one of')));
  assert.equal(hs.safeParse({ ...ok, shot: 'today', minutes: 5 }).success, true);
  assert.ok(messages(hs.safeParse({ ...ok, minutes: 0 })).length > 0);
  // academy D8: the search phrase is lowercase words, 2 to 6 of them.
  const { query, ...noQuery } = ok;
  assert.ok(messages(hs.safeParse(noQuery)).some((m) => m.startsWith('query:')));
  for (const q of ['Repeat', 'repeat', 'one two three four five six seven']) assert.ok(messages(hs.safeParse({ ...ok, query: q })).some((m) => m.startsWith('query:')), q);
});

test('a switch page needs a fresh checkedOn, three terms and honest drops', () => {
  const ss = switchSchema({ docExists, today });
  const ok = { app: 'Acme', title: 't', summary: 's', checkedOn: daysAgo(10), sources: ['/docs/real/import/'], importFormat: 'acme-csv',
    terms: [{ them: 'a', us: 'b' }, { them: 'c', us: 'd' }, { them: 'e', us: 'f', note: 'n' }], keeps: ['titles'], drops: ['comments'] };
  assert.equal(ss.safeParse(ok).success, true);
  assert.ok(messages(ss.safeParse({ ...ok, checkedOn: daysAgo(200) })).some((m) => m.includes('stale')));
  assert.ok(messages(ss.safeParse({ ...ok, terms: ok.terms.slice(0, 2) })).some((m) => m.includes('at least three terms')));
  assert.ok(messages(ss.safeParse({ ...ok, drops: [] })).some((m) => m.includes('drops')));
  assert.ok(messages(ss.safeParse({ ...ok, sources: ['/docs/nope/'] })).some((m) => m.includes('not a page of the pinned bundle')));
});

test('templates carry audience, layout, usage notes and known tags', () => {
  const ts = templateSchema({ docExists, today });
  const t = { title: 't', summary: 's', category: 'Home', lastReviewed: daysAgo(1), sources: ['/docs/real/x/'], howToUse: ['import it'], makeItYours: ['rename it'],
    projects: [{ name: 'P', tasks: [{ title: 'x' }] }] };
  const ok = ts.safeParse(t);
  assert.equal(ok.success, true);
  assert.equal(ok.data.audience, 'Everyone');
  assert.equal(ok.data.layout, 'list');
  assert.equal(ok.data.author, 'raffaele');
  assert.ok(messages(ts.safeParse({ ...t, howToUse: [] })).some((m) => m.includes('howToUse')));
  assert.ok(messages(ts.safeParse({ ...t, layout: 'gantt' })).some((m) => m.includes('"layout" must be one of')));
  assert.ok(messages(ts.safeParse({ ...t, audience: 'Robots' })).some((m) => m.includes('"audience" must be one of')));
  assert.ok(messages(ts.safeParse({ ...t, tags: ['nope'] })).some((m) => m.includes('"tags" must be among')));
  assert.equal(ts.safeParse({ ...t, tags: [CONTENT_TAGS[0]] }).success, true);
});

test('guides accept known tags only', () => {
  const g = { title: 't', summary: 's', lastReviewed: daysAgo(30), sources: ['/docs/real/x/'] };
  assert.deepEqual(as.safeParse(g).data.tags, []);
  assert.equal(as.safeParse({ ...g, tags: ['focus', 'habits'] }).success, true);
  assert.ok(messages(as.safeParse({ ...g, tags: ['Focus'] })).some((m) => m.includes('"tags" must be among')));
});

import { academyPathSchema, ideaSchema, lessonSchema } from '../../src/content/schemas.mjs';

test('an Academy path has a stage, 4 or 5 things to learn and 5 or 6 lessons (academy D3)', () => {
  const ps = academyPathSchema({ today });
  const ok = { title: 'Get started', summary: 's', stage: 1, audience: 'a', learn: ['a', 'b', 'c', 'd'], lessons: ['a', 'b', 'c', 'd', 'e'], lastReviewed: daysAgo(3) };
  assert.equal(ps.safeParse(ok).success, true);
  assert.ok(messages(ps.safeParse({ ...ok, lessons: ['a', 'b'] })).some((m) => m.includes('5 or 6 lessons')));
  assert.ok(messages(ps.safeParse({ ...ok, stage: 7 })).some((m) => m.startsWith('stage:')));
  assert.ok(messages(ps.safeParse({ ...ok, lastReviewed: daysAgo(200) })).some((m) => m.includes('stale')));
});

test('a lesson names its search phrase, a short search title and at least one clip (academy D3, D8)', () => {
  const ls = lessonSchema({ docExists, today });
  const ok = { title: 't', need: 'n', query: 'recurring chores list', seoTitle: 'Recurring chores list for the whole household', description: 'd'.repeat(80), minutes: 6, sources: ['/docs/real/x/'], clips: [{ name: 'c', caption: 'c' }], lastReviewed: daysAgo(3) };
  assert.equal(ls.safeParse(ok).success, true);
  assert.ok(messages(ls.safeParse({ ...ok, seoTitle: 'x'.repeat(51) })).some((m) => m.includes('at most 50')));
  assert.ok(messages(ls.safeParse({ ...ok, clips: [] })).some((m) => m.includes('at least one clip')));
});

test('an idea has a known topic, one shot and its search phrase (academy D4)', () => {
  const is = ideaSchema({ docExists, today });
  const ok = { title: 't', trigger: 'x', query: 'plant watering reminders', seoTitle: 's', description: 'd'.repeat(80), topic: 'Home', sources: ['/docs/real/x/'], shot: { name: 'plants', caption: 'c' }, lastReviewed: daysAgo(3) };
  assert.equal(is.safeParse(ok).success, true);
  assert.ok(messages(is.safeParse({ ...ok, topic: 'Garden' })).some((m) => m.includes('"topic" must be one of')));
  assert.ok(messages(is.safeParse({ ...ok, recipe: { kind: 'regex', line: 'x', shows: 'y' } })).some((m) => m.startsWith('recipe.kind')));
});
