#!/usr/bin/env node
// Structure check over dist/ (website-platform "Structure checks", structure-checks D1-D4): the
// site keeps the shape site-hubs gave it. Seven rules, each failing with the page, the rule and
// what to fix: top-level sections (read from the spec, D1), the header and its current item
// (against HUBS, D2), the shared header and footer, repeated <h1>s (unless declared in
// structure-pairs.json, D4), depth from the home page and the Docs/API section navigation (D3),
// breadcrumbs that start at the page's hub, and links between languages. Offline, built HTML only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { htmlFiles, isDocs, load, report, urlOf } from './lib.mjs';
import { HUBS, currentHub, englishPath } from '../lib/hubs.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DEFAULT_SPECS = [
  path.join(ROOT, 'openspec/specs/website-platform/spec.md'),
  // Until structure-checks is archived, its requirement lives in the change's spec delta.
  path.join(ROOT, 'openspec/changes/structure-checks/specs/website-platform/spec.md'),
];
export const MAX_HEADER_LINKS = 6;
export const MAX_DEPTH = 3;

/**
 * The allowed top-level sections: the backticked names of rule 1 of the requirement
 * "Structure checks" (D1). Throws when the requirement or its list is missing.
 * @param {string} text the spec's markdown
 */
export function allowedSections(text) {
  const start = text.search(/^#{2,4} Requirement: Structure checks\s*$/m);
  if (start < 0) throw new Error('Structure checks requirement not found');
  const rest = text.slice(start).split('\n').slice(1);
  const end = rest.findIndex((l) => /^#{2,4} /.test(l));
  const body = (end < 0 ? rest : rest.slice(0, end)).join('\n');
  const rule = body.match(/^1\.[^\n]*(?:\n(?!\d+\.)[^\n]+)*/m);
  const names = rule ? [...rule[0].matchAll(/`([^`]+)`/g)].map((m) => m[1].trim()) : [];
  if (!names.length) throw new Error('Structure checks requirement lists no top-level sections (rule 1)');
  return new Set(names);
}

function readSections(specFile) {
  const files = Array.isArray(specFile) ? specFile : [specFile];
  let lastError = new Error('Structure checks requirement not found');
  for (const f of files) {
    if (!f || !fs.existsSync(f)) continue;
    try { return allowedSections(fs.readFileSync(f, 'utf8')); } catch (err) { lastError = err; }
  }
  throw lastError;
}

function readPairs(pairsFile, problems) {
  if (!pairsFile || !fs.existsSync(pairsFile)) return [];
  let list;
  try { list = JSON.parse(fs.readFileSync(pairsFile, 'utf8')); } catch (err) {
    problems.push(`${path.basename(pairsFile)}: headings: not valid JSON (${err.message})`);
    return [];
  }
  if (!Array.isArray(list)) {
    problems.push(`${path.basename(pairsFile)}: headings: must be a list of { "pages": [a, b], "reason": "..." }`);
    return [];
  }
  const pairs = [];
  for (const [i, p] of list.entries()) {
    const pages = p?.pages;
    if (!Array.isArray(pages) || pages.length !== 2 || !pages.every((x) => typeof x === 'string')) {
      problems.push(`${path.basename(pairsFile)}: headings: entry ${i + 1} needs "pages" with exactly two paths`);
      continue;
    }
    if (typeof p.reason !== 'string' || !p.reason.trim()) {
      problems.push(`${path.basename(pairsFile)}: headings: the pair ${pages[0]} + ${pages[1]} has no reason; say why both pages keep the same <h1>`);
      continue;
    }
    pairs.push(pages);
  }
  return pairs;
}

/** A link's target path on this site, normalised like urlOf ("/a" -> "/a/"), or null. */
function target(href, page) {
  if (!href || /^(mailto|tel|javascript|data):/i.test(href)) return null;
  let url;
  try { url = new URL(href, new URL(page, 'http://site.invalid')); } catch { return null; }
  if (url.origin !== 'http://site.invalid') return null;
  let p;
  try { p = decodeURIComponent(url.pathname); } catch { p = url.pathname; }
  if (p.endsWith('/index.html')) p = p.slice(0, -'index.html'.length);
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

const langOf = (url) => (englishPath(url) !== url && /^\/[a-z]{2}\//.test(url) ? url.split('/')[1] : null);
const inLangSwitch = (el) => !!el.closest('.lang-switch, nav[aria-label="Languages"]');
const textOf = (el) => el.text.replace(/\s+/g, ' ').trim();

/** The header's main navigation: the first labelled <nav> of the site header that isn't the language switch. */
function headerNav(root) {
  const header = root.querySelector('header.site-header');
  if (!header) return null;
  return header.querySelectorAll('nav[aria-label]').find((n) => !inLangSwitch(n)) ?? null;
}

function breadcrumbLists(root) {
  const out = [];
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return;
    const type = node['@type'];
    if (type === 'BreadcrumbList' || (Array.isArray(type) && type.includes('BreadcrumbList'))) out.push(node);
    for (const v of Object.values(node)) visit(v);
  };
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    try { visit(JSON.parse(s.text)); } catch { /* malformed JSON-LD is the SEO check's business */ }
  }
  return out;
}

function crumbPath(item) {
  const raw = typeof item?.item === 'string' ? item.item : item?.item?.['@id'] ?? item?.item?.url ?? item?.['@id'];
  if (!raw) return null;
  try { return new URL(raw, 'http://site.invalid').pathname; } catch { return null; }
}

/**
 * @param {string} distDir the built site
 * @param {{ specFile?: string | string[], pairsFile?: string, docsShipped?: boolean }} [opts]
 * @returns {string[]} problems, each "page: rule: what to fix"
 */
/** Whether the bundle the build used carries docs-content/ (BUNDLE_DIR or the pinned .bundle/). */
function bundleHasDocsContent() {
  const dir = process.env.BUNDLE_DIR ? path.resolve(process.env.BUNDLE_DIR) : path.join(ROOT, '.bundle');
  return fs.existsSync(path.join(dir, 'docs-content/nav.json'));
}

export function checkStructure(distDir, opts = {}) {
  const {
    specFile = DEFAULT_SPECS,
    pairsFile = path.join(ROOT, 'structure-pairs.json'),
    docsShipped = !bundleHasDocsContent(),
  } = opts;
  const dir = path.resolve(distDir);
  const problems = [];

  // The built pages: every HTML file, by the address it is served at.
  const pages = new Map();
  for (const file of htmlFiles(dir)) {
    const url = urlOf(dir, file);
    const root = load(file);
    const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
    pages.set(url, {
      url, root,
      noindex: /noindex/i.test(robots),
      redirect: !!root.querySelector('meta[http-equiv="refresh"], meta[http-equiv="Refresh"]'),
    });
  }
  const shippedDocs = (url) => docsShipped && isDocs(englishPath(url));
  const isPage = (url) => url.endsWith('/');

  // 1. Top-level sections (D1).
  let sections = null;
  try { sections = readSections(specFile); } catch (err) {
    problems.push(`openspec: top-level sections: ${err.message}; the allowed list must be in the requirement "Structure checks" of openspec/specs/website-platform/spec.md`);
  }
  if (sections) {
    const reported = new Set();
    for (const { url } of pages.values()) {
      const segs = url.split('/').filter(Boolean);
      if (segs.length < 2 && !isPage(url)) continue; // root files: /404.html, /google….html
      const lang = langOf(url);
      if (lang && !sections.has(lang) && !reported.has(lang) && reported.add(lang)) problems.push(`/${lang}/: top-level sections: the language prefix "${lang}" is not in the allowed list; add it to rule 1 of the "Structure checks" requirement`);
      const first = englishPath(url).split('/').filter(Boolean)[0]; // /de/learn/ sits under learn
      const where = lang ? `/${lang}/${first}/` : `/${first}/`;
      if (!first || sections.has(first) || reported.has(where)) continue;
      reported.add(where);
      problems.push(`${where}: top-level sections: "${first}" is not an allowed top-level section; move its pages under a hub or add it to rule 1 of the "Structure checks" requirement`);
    }
  }

  // 2. Header (D2).
  for (const p of pages.values()) {
    if (p.redirect) continue;
    const nav = headerNav(p.root);
    if (!nav) continue; // no shared header: rule 3's business
    const links = nav.querySelectorAll('a[href]');
    if (links.length > MAX_HEADER_LINKS) problems.push(`${p.url}: header: the main navigation has ${links.length} links; keep it to ${MAX_HEADER_LINKS} (the hubs in HUBS)`);
    const current = links.filter((a) => a.getAttribute('aria-current') === 'page');
    if (current.length > 1) problems.push(`${p.url}: header: ${current.length} items are marked current (${current.map(textOf).join(', ')}); mark only one`);
    const hub = currentHub(p.url);
    if (!hub) continue;
    if (!current.length) { problems.push(`${p.url}: header: marks no item as current; expected ${hub.label}`); continue; }
    const ok = current.some((a) => textOf(a) === hub.label || target(a.getAttribute('href'), p.url) && englishPath(target(a.getAttribute('href'), p.url)) === hub.href);
    if (!ok) problems.push(`${p.url}: header: marks ${current.map(textOf).join(', ')} as current; expected ${hub.label}`);
  }

  // 3. Shared chrome.
  for (const p of pages.values()) {
    if (p.redirect || shippedDocs(p.url)) continue;
    if (!p.root.querySelector('header.site-header')) problems.push(`${p.url}: shared chrome: no header.site-header; render the page in the site layout (Base.astro)`);
    if (!p.root.querySelector('footer.site-footer')) problems.push(`${p.url}: shared chrome: no footer.site-footer; render the page in the site layout (Base.astro)`);
  }

  // 4. Headings (D4).
  const pairs = readPairs(pairsFile, problems);
  const declared = (a, b) => pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  const byHeading = new Map();
  for (const p of pages.values()) {
    if (p.redirect) continue;
    const h1 = p.root.querySelector('h1');
    const key = h1 && textOf(h1).toLowerCase();
    if (!key) continue;
    if (!byHeading.has(key)) byHeading.set(key, { text: textOf(h1), urls: [] });
    byHeading.get(key).urls.push(p.url);
  }
  for (const { text, urls } of byHeading.values()) {
    const clash = new Set();
    for (let i = 0; i < urls.length; i++) {
      for (let j = i + 1; j < urls.length; j++) {
        const [a, b] = [urls[i], urls[j]];
        if (englishPath(a) === englishPath(b)) continue; // one page in two languages
        if (!declared(a, b)) { clash.add(a); clash.add(b); }
      }
    }
    if (clash.size) problems.push(`${[...clash].join(', ')}: headings: share the <h1> "${text}"; retitle one or declare the pair with a reason in structure-pairs.json`);
  }

  // 5. Depth (D3): breadth-first from the home pages. Links inside <main> count, and so do the
  // header's and footer's: every page carries them, so what they link is one click from home.
  const mainLinks = (p) => {
    const scopes = ['main', 'header.site-header', 'footer.site-footer'].map((sel) => p.root.querySelector(sel)).filter(Boolean);
    return scopes.flatMap((el) => el.querySelectorAll('a[href]').map((a) => target(a.getAttribute('href'), p.url))).filter((t) => t && pages.has(t));
  };
  const skip = (p) => p.noindex || p.redirect;
  const homes = [...pages.keys()].filter((u) => englishPath(u) === '/' && isPage(u));
  const parent = new Map(homes.map((h) => [h, null]));
  const depth = new Map(homes.map((h) => [h, 0]));
  const queue = [...homes];
  while (queue.length) {
    const u = queue.shift();
    const p = pages.get(u);
    if (skip(p)) continue;
    for (const t of mainLinks(p)) {
      if (depth.has(t)) continue;
      depth.set(t, depth.get(u) + 1);
      parent.set(t, u);
      queue.push(t);
    }
  }
  const trail = (u) => { const out = []; for (let x = u; x != null; x = parent.get(x)) out.unshift(x); return out.join(' → '); };
  for (const p of pages.values()) {
    if (!isPage(p.url) || skip(p) || shippedDocs(p.url)) continue;
    if (!depth.has(p.url)) problems.push(`${p.url}: depth: not reachable from the home page through links; link it from its hub or a page at most ${MAX_DEPTH - 1} links deep`);
    else if (depth.get(p.url) > MAX_DEPTH) problems.push(`${p.url}: depth: ${depth.get(p.url)} links from the home page (${trail(p.url)}); link it from a page at most ${MAX_DEPTH - 1} links deep`);
  }

  // 5b. Section navigation (D3): a Docs or API page is linked from its section's sidebar or rail,
  // a <nav> outside the header and footer on a page of the same section.
  const docsHub = HUBS.find((h) => h.id === 'docs');
  const sectionOf = (u) => {
    const e = englishPath(u);
    if (!docsHub.prefixes.some((pre) => e.startsWith(pre))) return null;
    const segs = e.split('/').filter(Boolean);
    return segs.length >= 2 ? `/${segs[0]}/${segs[1]}/` : null;
  };
  const bySection = new Map();
  for (const p of pages.values()) {
    if (!isPage(p.url) || skip(p) || shippedDocs(p.url)) continue;
    const s = sectionOf(p.url);
    if (!s) continue;
    if (!bySection.has(s)) bySection.set(s, []);
    bySection.get(s).push(p);
  }
  for (const [section, members] of bySection) {
    if (members.length < 2) continue;
    const inRail = new Set();
    for (const p of members) {
      for (const nav of p.root.querySelectorAll('nav')) {
        if (nav.closest('header, footer') || inLangSwitch(nav)) continue;
        for (const a of nav.querySelectorAll('a[href]')) { const t = target(a.getAttribute('href'), p.url); if (t) inRail.add(t); }
      }
    }
    for (const p of members) {
      if (englishPath(p.url) === section || inRail.has(p.url)) continue;
      problems.push(`${p.url}: section navigation: missing from the navigation of ${section}; add it to the section's sidebar or rail`);
    }
  }

  // 6. Breadcrumbs: the first crumb after the home page is the page's hub.
  for (const p of pages.values()) {
    const hub = currentHub(p.url);
    if (!hub || p.redirect) continue;
    for (const list of breadcrumbLists(p.root)) {
      const items = [...(list.itemListElement ?? [])].sort((a, b) => (a?.position ?? 0) - (b?.position ?? 0));
      const crumbs = items.map(crumbPath).filter(Boolean).filter((c) => englishPath(c) !== '/');
      if (!crumbs.length) continue;
      if (!hub.prefixes.some((pre) => englishPath(crumbs[0]).startsWith(pre))) problems.push(`${p.url}: breadcrumbs: the BreadcrumbList starts at ${crumbs[0]}; start it at its hub, ${hub.label} (${hub.href})`);
    }
  }

  // 7. Languages: a translated page links its own language where it can, and marks English-only links.
  for (const p of pages.values()) {
    const lang = langOf(p.url);
    if (!lang || p.redirect) continue;
    const seen = new Set();
    for (const a of p.root.querySelectorAll('a[href]')) {
      if (inLangSwitch(a)) continue;
      const t = target(a.getAttribute('href'), p.url);
      if (!t || !isPage(t) || !pages.has(t) || langOf(t) || seen.has(t)) continue;
      seen.add(t);
      const twin = `/${lang}${t}`;
      if (pages.has(twin)) problems.push(`${p.url}: languages: links the English ${t}; link ${twin} instead`);
      else if ((a.getAttribute('hreflang') ?? '').toLowerCase() !== 'en') problems.push(`${p.url}: languages: links the English-only ${t} without hreflang="en"; add it`);
    }
  }

  return problems;
}

/** The rule name of a problem string ("page: rule: …"). */
export const ruleOf = (problem) => problem.match(/: (top-level sections|header|shared chrome|headings|depth|section navigation|breadcrumbs|languages): /)?.[1] ?? 'other';

if (import.meta.url === `file://${process.argv[1]}`) {
  const dir = path.resolve(process.argv[2] ?? 'dist');
  const problems = checkStructure(dir);
  const counts = {};
  for (const p of problems) counts[ruleOf(p)] = (counts[ruleOf(p)] ?? 0) + 1;
  report('structure', problems, '8 rules, no structure problems');
  if (problems.length) console.error(`structure: by rule ${Object.entries(counts).map(([r, n]) => `${r} ${n}`).join(', ')}`);
}
