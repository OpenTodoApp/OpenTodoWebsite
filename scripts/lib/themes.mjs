// The theme library as the pages show it (theme-library D2, D3, D5): every theme of
// the pinned commit, read, derived and encoded with the pinned release's theme kit,
// in gallery order. Anything the kit refuses fails the build, naming the file.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export const SIDES = ['light', 'dark'];

/** The bundle's theme kit, or an error that says the release has none. */
export async function loadKit(bundleDir) {
  const file = path.join(bundleDir, 'theme-kit', 'theme-kit.mjs');
  if (!fs.existsSync(file)) throw new Error(`the site bundle (${bundleDir}) has no theme-kit/: the theme pages need an OpenTodo release that ships the theme kit`);
  return import(pathToFileURL(file).href);
}

/** `Harbour Light` + `Harbour Dark` → `Harbour`; one document keeps its name. */
export function familyName(docs) {
  if (docs.length === 1) return docs[0].name;
  const bare = docs.map((d) => d.name.replace(/\s+(light|dark)$/i, '').trim());
  return bare.every((n) => n === bare[0]) ? bare[0] : docs[0].name;
}

/** Every theme of the library at `dir`, featured first, then newest, then by name. */
export async function loadLibrary(dir, kit) {
  const root = path.join(dir, 'themes');
  const featuredFile = path.join(dir, 'featured.json');
  const featured = fs.existsSync(featuredFile) ? JSON.parse(fs.readFileSync(featuredFile, 'utf8')) : [];
  const themes = [];
  for (const slug of fs.readdirSync(root).filter((s) => !s.startsWith('.')).sort()) {
    const folder = path.join(root, slug);
    if (!fs.statSync(folder).isDirectory()) continue;
    const sides = {};
    for (const side of SIDES) {
      const file = path.join(folder, `${side}.json`);
      if (!fs.existsSync(file)) continue;
      const rel = `themes/${slug}/${side}.json`;
      const text = fs.readFileSync(file, 'utf8');
      const r = kit.parseTheme(text);
      if (!r.ok) throw new Error(`${rel}: the theme kit refuses it (${r.error}${r.path ? ` at ${r.path}` : ''})`);
      if (r.doc.kind !== side) throw new Error(`${rel}: "kind" is "${r.doc.kind}"`);
      const resolved = kit.deriveTheme(r.doc);
      const failures = kit.checkTheme(resolved);
      if (failures.length) throw new Error(`${rel}: contrast below the app's minimum (${failures.slice(0, 3).map((f) => `${f.fg} on ${f.bg} ${f.ratio.toFixed(2)}`).join(', ')})`);
      sides[side] = { doc: r.doc, text, tokens: resolved.tokens, font: resolved.font };
    }
    const docs = SIDES.filter((s) => sides[s]).map((s) => sides[s].doc);
    if (!docs.length) throw new Error(`themes/${slug}: no light.json or dark.json`);
    const payload = await kit.encodeThemePayload(docs);
    const back = await kit.decodeThemePayload(payload);
    if (!back.ok) throw new Error(`themes/${slug}: its theme link does not open (${back.error})`);
    const meta = JSON.parse(fs.readFileSync(path.join(folder, 'meta.json'), 'utf8'));
    const first = docs[0];
    themes.push({
      slug,
      name: familyName(docs),
      author: first.author,
      licence: first.licence,
      source: first.source,
      added: meta.added,
      featured: featured.indexOf(slug),
      kinds: SIDES.filter((s) => sides[s]),
      sides,
      payload,
    });
  }
  return themes.sort((a, b) => {
    const fa = a.featured < 0 ? Infinity : a.featured, fb = b.featured < 0 ? Infinity : b.featured;
    return fa - fb || (b.added > a.added ? 1 : b.added < a.added ? -1 : 0) || a.name.localeCompare(b.name);
  });
}

/** The inline style that colours a preview: the derived tokens as `--ot-*` custom properties. */
export function tokenStyle(tokens, font) {
  const vars = Object.entries(tokens).map(([k, v]) => `--ot-${k}: ${v}`);
  if (font) vars.push(`--pv-font: ${font}`);
  return vars.join('; ');
}
