// The Docs of the pinned bundle as content (docs-in-site-layout), or null when the bundle serves
// them as shipped. Read once per build from scripts/lib/docs-content.mjs.
import { bundle } from './bundle';
import { readDocsContent, treeFor, docsHref, rewriteBody, DEV_BASE } from '../../scripts/lib/docs-content.mjs';

export interface TreeRow { slug: string; title: string; summary: string; href: string; children: TreeRow[] }
export interface TreeGroup { title: string; audience: string; items: TreeRow[] }
export interface TreeEntry { key: string; title: string; line: string; href: string; featured: string[]; groups: TreeGroup[] }
export interface DocPage { slug: string; href: string; title: string; summary: string; audience: string; entry: string; group: string; html: string; headings: { id: string; text: string; depth: number }[]; edit: string; updated: string | null }
export type Side = 'users' | 'developers';

export const docs = readDocsContent(bundle.dir) as null | {
  release: string;
  index: { title: string; summary: string };
  entries: TreeEntry[];
  pages: Map<string, DocPage>;
  developer: Set<string>;
  order: { users: string[]; developers: string[] };
};

export const tree = (side: Side): TreeEntry[] => (docs ? treeFor(docs, side) : []);
export const hrefOf = (slug: string): string => docsHref(slug, docs!.developer);
export const bodyOf = (page: DocPage): string => rewriteBody(page.html, docs!.developer);
export const sideOf = (slug: string): Side => (docs!.developer.has(slug) ? 'developers' : 'users');
export const sideHome = (side: Side) => (side === 'users' ? '/docs/' : DEV_BASE);
