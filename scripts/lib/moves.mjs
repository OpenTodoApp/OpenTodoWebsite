// Where pages moved (site-hubs D2): one table of address prefixes, old to new, longest first. It
// writes the redirects in nginx.conf (scripts/moves.mjs), retargets older redirects so none leads
// to another, and rewrites the site's own links so pages link the final address.

/** [old prefix, new prefix]; the remainder of the path is kept. An entry with `exact` drops it. */
export const MOVES = [
  { from: '/guides/quiz/', to: '/learn/library/methods/', exact: true },
  { from: '/academy/', to: '/learn/' },
  { from: '/guides/', to: '/learn/library/methods/' },
  { from: '/how-to/', to: '/learn/library/how-tos/' },
  { from: '/toolkit/', to: '/learn/library/setup/' },
  { from: '/switch/', to: '/learn/library/switch/' },
  { from: '/templates/', to: '/features/templates/' },
  { from: '/start/', to: '/get/', exact: true },
  { from: '/install/', to: '/get/' },
  { from: '/apps/', to: '/get/apps/' },
  { from: '/self-host/plan/', to: '/get/run/plan/' },
  { from: '/self-host/', to: '/get/run/self-host/' },
  { from: '/hosting/', to: '/get/run/' },
  { from: '/ecosystem/', to: '/get/run/self-host/', exact: true },
  { from: '/capture/', to: '/features/capture/', exact: true },
  { from: '/playground/', to: '/features/playground/' },
  { from: '/under-the-hood/', to: '/developers/', exact: true },
  { from: '/build/', to: '/developers/build/' },
  { from: '/api-reference/', to: '/developers/api/' },
];

/** Where each content collection's entries live, by collection name (site-hubs D3). */
export const ENTRY_BASE = {
  guides: '/learn/library/methods/',
  howto: '/learn/library/how-tos/',
  toolkit: '/learn/library/setup/',
  switch: '/learn/library/switch/',
  templates: '/features/templates/',
};
/** The address of entry `slug` of `collection`. */
export const entryHref = (collection, slug) => `${ENTRY_BASE[collection]}${slug}/`;

/** Language prefixes whose pages moved with the English ones (German path, translated apps pages). */
export const LANGS = ['de', 'fr', 'it', 'es', 'pt', 'zh', 'nl'];

/**
 * The final address of `href` (a site path, with an optional language prefix, query or fragment),
 * or `href` itself when it did not move. Paths without a trailing slash count as directories.
 */
export function moveHref(href) {
  const m = href.match(/^(\/(?:de|fr|it|es|pt|zh|nl))?(\/[^?#]*)([?#].*)?$/);
  if (!m) return href;
  const [, lang = '', p0, rest = ''] = m;
  const p = /\.[a-z0-9]+$/i.test(p0) || p0.endsWith('/') ? p0 : `${p0}/`;
  for (const mv of MOVES) {
    if (p === mv.from || p.startsWith(mv.from)) {
      const tail = mv.exact ? '' : p.slice(mv.from.length);
      // A fragment that named a part of the old page stays only where the page kept its content.
      return `${lang}${mv.to}${tail}${mv.exact && p !== mv.from ? '' : rest}`;
    }
  }
  return href;
}

/** The nginx location lines for MOVES, each with samples for the redirect check. */
export function nginxMoves() {
  const lang = `(/(?:${LANGS.join('|')}))?`;
  const out = ['    # Five hubs (site-hubs D2): every moved address, in every language it exists in, leads straight to its new place.'];
  for (const mv of MOVES) {
    const base = mv.from.slice(0, -1);
    const target = mv.exact ? `$1${mv.to}` : `$1${mv.to}$3`;
    const tail = mv.exact ? '(/.*)?' : '(/(.*))?';
    const samples = [mv.from, base];
    if (['/start/', '/install/', '/self-host/', '/switch/'].includes(mv.from)) samples.push(`/de${mv.from}`);
    if (mv.from === '/apps/') samples.push('/it/apps/');
    out.push(`    location ~ ^${lang}${base}${tail}$ { return 301 ${target}; } # e.g. ${samples.join(' ')}`);
  }
  return out;
}

/**
 * The redirect for Docs pages that moved to /developers/docs/ (docs-in-site-layout D4): one rule
 * naming every such slug, read from the bundle's docs-content/, so it exists only while the
 * pinned bundle carries the Docs as content. Empty for a bundle without it.
 * @param {{ developer: Set<string> } | null} content readDocsContent() of the bundle
 */
export function nginxDocsMoves(content) {
  if (!content || content.developer.size === 0) return [];
  const slugs = [...content.developer].sort();
  const alt = slugs.map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('|');
  return [
    '    # Docs for developers (docs-in-site-layout D4): built under /developers/docs/ from the bundle\'s docs-content/.',
    `    location ~ ^/docs/(${alt})/?$ { return 301 /developers/docs/$1/; } # e.g. ${slugs.map((s) => `/docs/${s}/`).join(' ')}`,
  ];
}
