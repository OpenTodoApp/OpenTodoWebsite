// The Docs as content (docs-in-site-layout D1, app change docs-content-bundle): the bundle's
// docs-content/ read and checked once, so every Docs page is drawn in the site's own layout.
// Pages the bundle marks for contributors, and the HTTP API guide, live under /developers/docs/;
// everything else stays at /docs/<slug>/. A bundle without docs-content/ gives null, and the
// site then serves the bundle's docs/ as shipped.
import fs from 'node:fs';
import path from 'node:path';

export const AUDIENCES = ['users', 'contributors'];
/** Pages for developers that the bundle files under user help: built under /developers/docs/ too. */
export const DEVELOPER_PAGES = ['api'];
export const DOCS_BASE = '/docs/';
export const DEV_BASE = '/developers/docs/';

/**
 * @typedef {{ slug: string, title: string, summary: string, children?: Row[] }} Row
 * @typedef {{ title: string, audience: string, items: Row[] }} Group
 * @typedef {{ key: string, title: string, line: string, href: string, featured: string[], groups: Group[] }} Entry
 * @typedef {{ slug: string, href: string, title: string, summary: string, audience: string, entry: string, group: string, html: string, headings: { id: string, text: string, depth: number }[], edit: string, updated: string | null }} Page
 * @typedef {{ release: string, index: { title: string, summary: string }, entries: Entry[], pages: Map<string, Page>, developer: Set<string>, order: { users: string[], developers: string[] } }} DocsContent
 */

/** Reads and checks `<bundleDir>/docs-content/`; null when the bundle has none. Throws naming the page on a broken tree. */
export function readDocsContent(bundleDir) {
  const root = path.join(bundleDir, 'docs-content');
  if (!fs.existsSync(path.join(root, 'nav.json'))) return null;
  const nav = JSON.parse(fs.readFileSync(path.join(root, 'nav.json'), 'utf8'));
  if (nav.schema !== 1) throw new Error(`docs-content/nav.json: schema ${nav.schema} is not 1`);
  /** @type {Map<string, Page>} */
  const pages = new Map();
  const developer = new Set();
  const users = [];
  const developers = [];
  for (const entry of nav.entries) {
    for (const group of entry.groups) {
      if (!AUDIENCES.includes(group.audience)) throw new Error(`docs-content/nav.json: group "${group.title}" has an unknown audience "${group.audience}"`);
      for (const item of group.items) {
        for (const row of [item, ...(item.children ?? [])]) {
          if (pages.has(row.slug)) throw new Error(`docs-content/nav.json: ${row.slug} is listed twice`);
          const file = path.join(root, 'pages', `${row.slug}.json`);
          if (!fs.existsSync(file)) throw new Error(`docs-content: ${row.slug} is in nav.json but pages/${row.slug}.json is missing`);
          const page = JSON.parse(fs.readFileSync(file, 'utf8'));
          if (page.slug !== row.slug) throw new Error(`docs-content: pages/${row.slug}.json names ${page.slug}`);
          pages.set(row.slug, page);
          const dev = group.audience === 'contributors' || DEVELOPER_PAGES.includes(row.slug);
          if (dev) developer.add(row.slug);
          (dev ? developers : users).push(row.slug);
        }
      }
    }
  }
  const files = walk(path.join(root, 'pages')).map((f) => f.slice(0, -'.json'.length));
  for (const slug of files) if (!pages.has(slug)) throw new Error(`docs-content: pages/${slug}.json is not in nav.json`);
  return { release: nav.release, index: nav.index, entries: nav.entries, pages, developer, order: { users, developers } };
}

/** @param {string} dir */
function walk(dir, base = '') {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name), `${base}${e.name}/`) : e.name.endsWith('.json') ? [`${base}${e.name}`] : []));
}

/** The site address of a Docs page: /developers/docs/<slug>/ for developer pages, /docs/<slug>/ otherwise. */
export function docsHref(slug, developer) {
  return `${developer.has(slug) ? DEV_BASE : DOCS_BASE}${slug}/`;
}

/**
 * A page body with its links to moved pages pointing at their new address: /docs/<slug>/ of a
 * developer page becomes /developers/docs/<slug>/ (fragment kept). Nothing else changes.
 */
export function rewriteBody(html, developer) {
  return labelChecklists(html).replace(/href="\/docs\/([^"#?]+?)\/?((?:#[^"]*)?)"/g, (m, slug, frag) => (developer.has(slug) ? `href="${DEV_BASE}${slug}/${frag}"` : m));
}

/**
 * A Markdown checklist's boxes are disabled inputs without a label, which fails WCAG 1.3.1 and
 * 4.1.2 (axe "label"): each gets one that says its state, "Done" or "Not done". Nothing else changes.
 */
export function labelChecklists(html) {
  return html.replace(/<input\b(?![^>]*\baria-label=)([^>]*\btype="checkbox"[^>]*)>/g, (m, attrs) =>
    /\bdisabled\b/.test(attrs) ? `<input${attrs} aria-label="${/\bchecked\b/.test(attrs) ? 'Done' : 'Not done'}">` : m);
}

/**
 * The tree for one side of the Docs: the entries and groups whose pages are for users (or for
 * developers), each row with its address. Entries left empty are dropped.
 */
export function treeFor(content, side) {
  const want = (slug) => content.developer.has(slug) === (side === 'developers');
  const row = (r) => ({ slug: r.slug, title: r.title, summary: r.summary, href: docsHref(r.slug, content.developer), children: (r.children ?? []).filter((c) => want(c.slug)).map((c) => ({ slug: c.slug, title: c.title, summary: c.summary, href: docsHref(c.slug, content.developer), children: [] })) });
  return content.entries
    .map((e) => ({
      key: e.key, title: e.title, line: e.line,
      href: side === 'users' ? e.href : DEV_BASE,
      featured: e.featured.filter(want),
      groups: e.groups.map((g) => ({ title: g.title, audience: g.audience, items: g.items.filter((it) => want(it.slug)).map(row) })).filter((g) => g.items.length),
    }))
    .filter((e) => e.groups.length);
}

/** The /docs/ addresses that move to /developers/docs/, for the redirects (nginx) and the link rewrite. */
export function movedDocs(content) {
  return [...content.developer].map((slug) => ({ from: `${DOCS_BASE}${slug}/`, to: `${DEV_BASE}${slug}/` }));
}
