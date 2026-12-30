// The signed web app's official keys (website-app-signing), read from the key table of the
// pinned bundle's docs page "Signed app code" (docs/security/signed-app.md in the app
// repository), never typed in by hand. Rows look like <td>Release</td> <td><code>hex64</code></td>.
import fs from 'node:fs';
import path from 'node:path';

/** The keys in a rendered docs page: [{ role: 'release' | 'recovery', fingerprint, short }]. */
export function keysFromHtml(html) {
  const out = [];
  const row = /<td>\s*(Release|Recovery)\s*<\/td>\s*<td>\s*<code>\s*([0-9a-f]{64})\s*<\/code>\s*<\/td>/gi;
  for (const m of html.matchAll(row)) {
    const role = m[1].toLowerCase();
    if (out.some((k) => k.fingerprint === m[2])) continue;
    out.push({ role, fingerprint: m[2], short: shortFingerprint(m[2]) });
  }
  return out;
}

/** The app's short form: the first 16 characters in upper case, in four groups ("D463 E1EE 47F9 F29B"). */
export function shortFingerprint(full) {
  const s = full.slice(0, 16).toUpperCase();
  return s.match(/.{1,4}/g).join(' ');
}

/** The keys of a bundle directory, or none when it has no such page. */
export function signingKeys(dir) {
  const json = path.join(dir, 'docs-content', 'pages', 'security', 'signed-app.json');
  if (fs.existsSync(json)) return keysFromHtml(JSON.parse(fs.readFileSync(json, 'utf8')).html ?? '');
  const html = path.join(dir, 'docs', 'security', 'signed-app', 'index.html');
  if (fs.existsSync(html)) return keysFromHtml(fs.readFileSync(html, 'utf8'));
  return [];
}

export { matchFingerprint } from './match-fingerprint.mjs';
