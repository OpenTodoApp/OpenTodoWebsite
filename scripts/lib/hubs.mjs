// The hubs of the site (site-hubs D1): the header's destinations, the address prefixes each
// one owns, and so which header item a page marks current and where its breadcrumb starts. One
// table, read by the header (src/lib/site.ts), the breadcrumbs and the structure checks.

/** @typedef {{ id: string, label: string, href: string, prefixes: string[] }} Hub */

/** @type {Hub[]} */
export const HUBS = [
  { id: 'features', label: 'Features', href: '/features/', prefixes: ['/features/', '/themes/'] },
  { id: 'learn', label: 'Learn', href: '/learn/', prefixes: ['/learn/'] },
  { id: 'get', label: 'Get OpenTodo', href: '/get/', prefixes: ['/get/'] },
  // Where to run OpenTodo (hosting-in-header): inside Get OpenTodo's addresses, current by the longer prefix.
  { id: 'hosting', label: 'Hosting', href: '/get/run/', prefixes: ['/get/run/'] },
  // The community directory (community-directory): inside Get OpenTodo's addresses too, current by the longer prefix.
  { id: 'community', label: 'Community', href: '/get/community/', prefixes: ['/get/community/'] },
  { id: 'blog', label: 'Blog', href: '/blog/', prefixes: ['/blog/', '/changelog/'] },
  { id: 'docs', label: 'Docs', href: '/docs/', prefixes: ['/docs/', '/developers/'] },
];

/** The languages whose prefix is stripped before matching ("/de/get/" is under Get OpenTodo). */
const LANG = /^\/(de|fr|it|es|pt|zh|nl)(?=\/)/;

/** The English path of `pathname`, without a language prefix and with a trailing slash. */
export function englishPath(pathname) {
  let p = pathname.replace(LANG, '') || '/';
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

/**
 * The hub that owns `pathname`, or null (the home page, About, Support and the other project pages).
 * When two hubs own it (Hosting inside Get OpenTodo), the longer prefix wins.
 */
export function currentHub(pathname) {
  const p = englishPath(pathname);
  let best = null, len = -1;
  for (const h of HUBS) for (const pre of h.prefixes) if (p.startsWith(pre) && pre.length > len) { best = h; len = pre.length; }
  return best;
}
