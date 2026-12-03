// The five hubs of the site (site-hubs D1): the header's destinations, the address prefixes each
// one owns, and so which header item a page marks current and where its breadcrumb starts. One
// table, read by the header (src/lib/site.ts), the breadcrumbs and the structure checks.

/** @typedef {{ id: string, label: string, href: string, prefixes: string[] }} Hub */

/** @type {Hub[]} */
export const HUBS = [
  { id: 'features', label: 'Features', href: '/features/', prefixes: ['/features/', '/themes/'] },
  { id: 'learn', label: 'Learn', href: '/learn/', prefixes: ['/learn/'] },
  { id: 'get', label: 'Get OpenTodo', href: '/get/', prefixes: ['/get/'] },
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

/** The hub that owns `pathname`, or null (the home page, About, Support and the other project pages). */
export function currentHub(pathname) {
  const p = englishPath(pathname);
  return HUBS.find((h) => h.prefixes.some((pre) => p.startsWith(pre))) ?? null;
}
