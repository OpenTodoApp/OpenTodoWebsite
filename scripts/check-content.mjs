#!/usr/bin/env node
// Runs before every build: the claim-and-source lint over guides, toolkit,
// templates (website-content-hub D3) and blog posts (website-blog D5).
// Fails naming file and line.
import { NEEDS, needHref } from './lib/learn-needs.mjs';
import { entryHref } from './lib/moves.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { ROOT, docExistsIn, resolveBundle } from './lib/bundle.mjs';
import { lint } from './lib/claim-lint.mjs';
import { lintLesson } from './lib/lesson-lint.mjs';
import { isPublished } from '../src/lib/blog-core.mjs';
import { BLOG_CATEGORIES, TEMPLATE_AUDIENCES, TEMPLATE_LAYOUTS, slugify } from '../src/content/schemas.mjs';
import { TOPICS } from '../src/lib/topics.mjs';

const COLLECTIONS = ['guides', 'toolkit', 'templates', 'howto', 'switch'];
const contentDir = path.join(ROOT, 'src/content');
const bundle = resolveBundle();
const slugs = (c) => fs.existsSync(path.join(contentDir, c)) ? fs.readdirSync(path.join(contentDir, c)).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)) : [];
const frontMatter = (text) => {
  const m = /^---\n([\s\S]*?)\n---/.exec(text);
  return m ? parseYaml(m[1]) ?? {} : {};
};

// Blog posts: one folder per post, src/content/blog/<slug>/index.md.
const blogDir = path.join(contentDir, 'blog');
const posts = (fs.existsSync(blogDir) ? fs.readdirSync(blogDir, { withFileTypes: true }) : [])
  .filter((e) => e.isDirectory() && fs.existsSync(path.join(blogDir, e.name, 'index.md')))
  .map((e) => {
    const file = path.join('src/content/blog', e.name, 'index.md');
    const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const fm = frontMatter(text);
    const live = fm.publishedAt ? isPublished({ data: { draft: !!fm.draft, publishedAt: new Date(fm.publishedAt) } }) : false;
    return { slug: e.name, file, text, inDevelopment: fm.inDevelopment === true, live, series: fm.series };
  });

const pages = new Set(['/', '/about/', '/ecosystem/', '/get/', '/get/run/self-host/', '/developers/', '/security/', '/changelog/', '/features/templates/', '/learn/library/switch/', '/features/', '/learn/', '/learn/library/', '/get/', '/feed.xml', '/blog/', '/blog/feed.xml']);
for (const p of ['iphone-ipad', 'android', 'windows', 'mac', 'linux', 'chromeos']) pages.add(`/get/${p}/`);
// Methods catalogue, quiz and topics (website-templates-and-methods): filter pages and topics are static routes.
for (const a of TEMPLATE_AUDIENCES) pages.add(`/features/templates/for/${slugify(a)}/`);
for (const l of TEMPLATE_LAYOUTS) pages.add(`/features/templates/layout/${l}/`);
// The Academy's library (academy D1, formerly Learn): one page per type and per topic.
for (const t of ['setup', 'switch', 'methods', 'how-tos', 'templates']) pages.add(`/learn/library/${t}/`);
for (const t of TOPICS) pages.add(`/learn/library/topic/${t.slug}/`);
pages.add('/learn/library/methods/');
for (const n of NEEDS) pages.add(needHref(n)); // Learn by need
// The German path (german-pages): its pages, so German content may link them.
for (const p of (await import('../src/i18n/index.mjs')).GERMAN_PAGES) pages.add(`/de${p}`);
for (const p of ['/get/apps/', '/get/run/self-host/', '/features/capture/', '/accessibility/', '/privacy/', '/status/', '/features/playground/', '/get/run/plan/', '/support/', '/get/run/']) pages.add(p);
// The community directory and its projects, read from their list (src/lib/community.ts).
pages.add('/get/community/');
for (const m of fs.readFileSync(path.join(ROOT, 'src/lib/community.ts'), 'utf8').matchAll(/^ {4}slug: '([\w-]+)'/gm)) pages.add(`/get/community/${m[1]}/`);
for (const c of COLLECTIONS) for (const s of slugs(c)) pages.add(entryHref(c, s));
for (const s of slugs('templates')) pages.add(`/features/templates/${s}.json`);
for (const c of BLOG_CATEGORIES) pages.add(`/blog/category/${c}/`);
for (const p of posts) if (p.live) pages.add(`/blog/${p.slug}/`);
pages.add('/blog/opentodo-2026-in-numbers/story/');
// A series page exists once one of its parts is published (website-blog-series D3).
for (const p of posts) if (p.live && p.series) pages.add(`/blog/series/${p.series}/`);
// The Academy (academy D1, D3): its paths and lessons, from the content folders.
const academyDir = path.join(contentDir, 'academy');
const lessons = [];
for (const p of slugs('academy/paths')) {
  pages.add(`/learn/${p}/`);
  pages.add(`/learn/${p}.json`);
  for (const l of slugs(`academy/${p}`)) {
    const file = path.join('src/content/academy', p, `${l}.md`);
    pages.add(`/learn/${p}/${l}/`);
    lessons.push({ id: `${p}/${l}`, file, text: fs.readFileSync(path.join(ROOT, file), 'utf8') });
  }
}
// Ideas (academy D4): their pages and topic pages.
const ideaFiles = slugs('ideas').map((slug) => ({ slug, file: path.join('src/content/ideas', `${slug}.md`) }));
if (ideaFiles.length) pages.add('/learn/ideas/');
for (const i of ideaFiles) {
  pages.add(`/learn/ideas/${i.slug}/`);
  const topic = frontMatter(fs.readFileSync(path.join(ROOT, i.file), 'utf8')).topic;
  if (topic) pages.add(`/learn/ideas/topic/${String(topic).toLowerCase()}/`);
}
const pageExists = (href) => pages.has(href.split('#')[0]);
const docExists = (h) => docExistsIn(bundle.dir, h);

const problems = [];
// German twins of switch guides live in switch/de/ (german-pages D4) and are held to the same claim rules.
for (const c of [...COLLECTIONS, 'switch/de']) {
  for (const s of slugs(c)) {
    const file = path.join('src/content', c, `${s}.md`);
    problems.push(...lint(fs.readFileSync(path.join(ROOT, file), 'utf8'), { docExists, pageExists, file }));
  }
}
// Lessons: the claim lint, their length, and no run of steps copied from a how-to (academy D3).
const howtos = slugs('howto').map((slug) => ({ slug, source: fs.readFileSync(path.join(contentDir, 'howto', `${slug}.md`), 'utf8') }));
for (const l of lessons) {
  problems.push(...lint(l.text, { docExists, pageExists, file: l.file }));
  problems.push(...lintLesson(l.text, { file: l.file, howtos }));
}
// Ideas: the claim lint and at most 250 words (an idea that needs more is a lesson).
for (const i of ideaFiles) {
  const text = fs.readFileSync(path.join(ROOT, i.file), 'utf8');
  problems.push(...lint(text, { docExists, pageExists, file: i.file }));
  problems.push(...lintLesson(text, { file: i.file, howtos, min: 0, max: 250 }));
}
// Posts about unreleased work describe things not in the docs yet: their links are
// still checked, the feature-keyword rule is not (website-blog spec "Sourced claims").
for (const p of posts) problems.push(...lint(p.text, { docExists, pageExists, file: p.file, claims: !p.inDevelopment }));

if (problems.length) {
  console.error(`Content check failed:\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`content check: ${[...COLLECTIONS, 'switch/de'].map((c) => `${slugs(c).length} ${c}`).join(', ')}, ${lessons.length} lessons, ${ideaFiles.length} ideas, ${posts.length} blog posts ok`);
