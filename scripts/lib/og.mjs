// Social preview images (website-seo design D2): one PNG per built page, drawn
// from the page's own <title> and description with the app's typeface, so every
// link shared from the site carries its page's name rather than one generic card.
// Pure helpers here (unit-tested); scripts/og.mjs renders with sharp.
import fs from 'node:fs';
import path from 'node:path';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** The image path a page's social card is served at: / -> /og/index.png, /vs/things/ -> /og/vs/things.png. */
export function ogPathFor(pathname) {
  const clean = pathname.replace(/index\.html$/, '').replace(/\/+$/, '');
  return clean === '' ? '/og/index.png' : `/og${clean}.png`;
}

/** The dist file for a page's card. */
export const ogFileFor = (dist, pathname) => path.join(dist, ...ogPathFor(pathname).split('/').filter(Boolean));

/** Greedy word wrap for the title: at most `max` characters per line, at most `lines` lines (the last gets an ellipsis). */
export function wrap(text, max = 26, lines = 3) {
  const words = text.trim().split(/\s+/);
  const out = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w;
    else { out.push(cur); cur = w; }
  }
  if (cur) out.push(cur);
  if (out.length > lines) {
    const kept = out.slice(0, lines);
    kept[lines - 1] = kept[lines - 1].replace(/[\s.,;:]+$/, '') + '…';
    return kept;
  }
  return out;
}

/** The section word under the title, from the first path segment. */
export function sectionOf(pathname) {
  // The section a card names follows the hubs (site-hubs): the library type inside Learn, the
  // templates inside Features, otherwise the first segment.
  const segs = pathname.split('/').filter(Boolean);
  const seg = segs[0] ?? '';
  const library = { methods: 'Methods', 'how-tos': 'How-to', setup: 'Setup', switch: 'Moving from another app', topic: 'Topics' };
  if (seg === 'learn' && segs[1] === 'library') return library[segs[2]] ?? 'Library';
  if (seg === 'features' && segs[1] === 'templates') return 'Templates';
  if (seg === 'get' && segs[1] === 'run') return 'Run it';
  const names = {
    '': 'open-todo.app', features: 'Features', themes: 'Themes', learn: 'Learn', get: 'Get OpenTodo', blog: 'Blog',
    changelog: 'Changelog', developers: 'Developers', about: 'About', support: 'Support', security: 'Security',
  };
  return names[seg] ?? 'open-todo.app';
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The card as SVG. Colours are the app's slate and emerald (the bundle's tokens, light theme); the mark is the bundle's. */
export function cardSvg({ title, description, section, mark }) {
  // The bundle's colour mark (brand-from-bundle D2), nested at 44 px.
  const m = /<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>\s*$/.exec(mark ?? '');
  if (!m) throw new Error('cardSvg needs the bundle\'s colour mark (brand/mark-colour.svg) as `mark`');
  const lines = wrap(title);
  const size = lines.length >= 3 ? 56 : lines.length === 2 ? 64 : 72;
  const lineHeight = size * 1.15;
  const top = 250 - ((lines.length - 1) * lineHeight) / 2;
  const descLines = description ? wrap(description, 64, 2) : [];
  const descTop = top + lines.length * lineHeight + 18;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="#f8fafc"/>
  <rect x="0" y="0" width="${OG_WIDTH}" height="10" fill="#059669"/>
  <svg x="80" y="76" width="44" height="44" viewBox="${m[1]}">${m[2]}</svg>
  <g transform="translate(80 76)">
    <text x="60" y="31" font-family="Inter" font-weight="600" font-size="28" fill="#0f172a">OpenTodo</text>
    <text x="206" y="31" font-family="Inter" font-size="24" fill="#64748b">· ${esc(section)}</text>
  </g>
  ${lines.map((l, i) => `<text x="80" y="${(top + i * lineHeight).toFixed(1)}" font-family="Inter" font-weight="600" font-size="${size}" letter-spacing="-1" fill="#0f172a">${esc(l)}</text>`).join('\n  ')}
  ${descLines.map((l, i) => `<text x="80" y="${(descTop + i * 38).toFixed(1)}" font-family="Inter" font-size="27" fill="#475569">${esc(l)}</text>`).join('\n  ')}
  <text x="80" y="574" font-family="Inter" font-size="24" fill="#64748b">open-todo.app · free, open source, on your own server</text>
</svg>`;
}

/** The brand kit's default social card in the bundle (from app 0.23.0, bundle-brand-kit). */
export const KIT_CARD = 'brand/kit/png/og-default-1200x630.png';

/**
 * The site's default card, /assets/og.png (default-card-from-kit D1): the pinned bundle's
 * brand kit card when the bundle has one, else the home page's own card; null when neither exists.
 */
export function defaultCardSource(bundleDir, dist) {
  const kit = path.join(bundleDir, KIT_CARD);
  if (fs.existsSync(kit)) return kit;
  const home = ogFileFor(dist, '/');
  return fs.existsSync(home) ? home : null;
}
