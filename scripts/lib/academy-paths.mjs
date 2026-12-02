// Which Academy pages are live (academy D8), read from the content files so that the sitemap
// configuration, which runs outside Astro's content layer, agrees with the pages: a path is live
// once every lesson it lists exists and is not a draft; the lessons of other paths carry noindex.
import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';

const fm = (file) => parseYaml(/^---\n([\s\S]*?)\n---/.exec(fs.readFileSync(file, 'utf8'))?.[1] ?? '') ?? {};

/** { path, lessons, live } for every path under src/content/academy/paths. */
export function academyPaths(root = process.cwd()) {
  const dir = path.join(root, 'src/content/academy');
  const pathsDir = path.join(dir, 'paths');
  if (!fs.existsSync(pathsDir)) return [];
  return fs.readdirSync(pathsDir).filter((f) => f.endsWith('.md')).map((f) => {
    const id = f.slice(0, -3);
    const lessons = fm(path.join(pathsDir, f)).lessons ?? [];
    const published = lessons.filter((l) => { const file = path.join(dir, id, `${l}.md`); return fs.existsSync(file) && !fm(file).draft; });
    return { path: id, lessons, published, live: lessons.length > 0 && published.length === lessons.length };
  });
}

/** Addresses of lessons whose path is not live: built with noindex, kept out of the sitemaps. */
export function academyHidden(root = process.cwd()) {
  const out = new Set();
  for (const p of academyPaths(root)) if (!p.live) for (const l of p.published) out.add(`/academy/${p.path}/${l}/`);
  return out;
}
