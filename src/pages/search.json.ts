// The search index Features and the Academy share (website-catalog D2), built with the site: every
// feature of the pinned release (linking its docs page), every library entry, and every docs page
// of the pinned bundle with its summary, and the hosting page. t: title, s: summary, u: address, k: kind.
import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '../lib/bundle';
import { docs, hrefOf, sideOf } from '../lib/docs';
import { featureGroups } from '../lib/features';
import { LEARN_TYPES, learnEntries } from '../lib/learn';
import { MANAGED_HOSTS } from '../lib/hosting';
import { academy, indexableLessons, lessonHref } from '../lib/academy';
import { NEEDS, needHref } from '../lib/needs';
import { ideaHref, ideas } from '../lib/ideas';

const decode = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

function docsPages(): { t: string; s: string; u: string; k: string }[] {
  // Docs as content (docs-in-site-layout): every page at the address the site builds it.
  if (docs) return [...docs.pages.values()].map((p) => ({ t: p.title, s: p.summary, u: hrefOf(p.slug), k: sideOf(p.slug) === 'users' ? 'Docs' : 'Developers docs' }));
  const index = JSON.parse(fs.readFileSync(path.join(bundle.dir, 'docs', 'search.json'), 'utf8')) as { pages: { t: string; u: string }[] };
  return index.pages.map((p) => {
    const file = path.join(bundle.dir, p.u.replace(/^\//, ''), 'index.html');
    const html = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const s = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
    return { t: p.t, s: decode(s), u: p.u, k: 'Docs' };
  });
}

export async function GET() {
  const features = featureGroups().flatMap((g) => g.items.map((f) => ({ t: f.name, s: f.line, u: f.doc, k: `Feature · ${g.title}` })));
  const label = Object.fromEntries(LEARN_TYPES.map((t) => [t.key, t.label]));
  const learn = (await learnEntries()).map((e) => ({ t: e.title, s: e.summary, u: e.href, k: label[e.type] }));
  // Lessons of live paths (academy D8), with their path as the kind.
  const { paths } = await academy();
  const lessons = (await indexableLessons()).map((l) => ({ t: l.data.title, s: l.data.need, u: lessonHref(l.id), k: `Lesson · ${paths.find((p) => p.id === l.id.split('/')[0])?.data.title ?? ''}` }));
  const ideaEntries = (await ideas()).map((i) => ({ t: i.data.title, s: i.data.trigger, u: ideaHref(i.id), k: `Idea · ${i.data.topic}` }));
  // Site pages people search for by name (hosting-page).
  const needs = NEEDS.filter((n) => !n.href).map((n) => ({ t: n.title, s: `${n.line}.`, u: needHref(n), k: 'Learn' }));
  const pages = [{ t: 'Where to run OpenTodo', s: `${[...MANAGED_HOSTS.map((h) => h.name), 'your own server'].join(', ')}: cost, setup, updates, backups and leaving with your data.`, u: '/get/run/', k: 'Page' }];
  return new Response(JSON.stringify([...features, ...needs, ...lessons, ...ideaEntries, ...learn, ...pages, ...docsPages()]), { headers: { 'Content-Type': 'application/json' } });
}
