#!/usr/bin/env node
// Fetches the theme library pinned in themes.json into .themes/ (theme-library D1):
//
//   { "commit": "<40-hex sha>" }   github.com/OpenTodoApp/themes at that commit
//
// once per commit. THEMES_DIR=/path uses a local checkout instead (a preview).
// THEMES_BASE_URL overrides GitHub for tests.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/bundle.mjs';

export const THEMES_OUT = path.join(ROOT, '.themes');
const STAMP = '.commit';

export function readThemesPin(file = path.join(ROOT, 'themes.json')) {
  const pin = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (typeof pin.commit !== 'string' || !/^[0-9a-f]{40}$/.test(pin.commit)) throw new Error(`${path.basename(file)} must hold { "commit": "<40-hex sha of OpenTodoApp/themes>" } (found ${JSON.stringify(pin)})`);
  return pin;
}

/** The folder holding the library (themes/, featured.json): THEMES_DIR, else .themes/ at the pinned commit. */
export async function fetchThemes({ env = process.env, pinFile = path.join(ROOT, 'themes.json'), out = THEMES_OUT } = {}) {
  if (env.THEMES_DIR) return { dir: path.resolve(env.THEMES_DIR), label: `local folder ${path.resolve(env.THEMES_DIR)}` };
  const { commit } = readThemesPin(pinFile);
  const stamp = path.join(out, STAMP);
  if (fs.existsSync(stamp) && fs.readFileSync(stamp, 'utf8') === commit) return { dir: out, commit, label: `themes ${commit.slice(0, 7)}` };
  const url = `${env.THEMES_BASE_URL ?? 'https://codeload.github.com/OpenTodoApp/themes/tar.gz'}/${commit}`;
  let res;
  try { res = await fetch(url, { redirect: 'follow' }); } catch (err) { throw new Error(`could not reach ${url}: ${err.cause?.message ?? err.message}`); }
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'themes-'));
  fs.writeFileSync(path.join(tmp, 't.tar.gz'), Buffer.from(await res.arrayBuffer()));
  execFileSync('tar', ['-xzf', path.join(tmp, 't.tar.gz'), '-C', tmp]);
  const top = fs.readdirSync(tmp).map((d) => path.join(tmp, d)).find((d) => fs.statSync(d).isDirectory() && fs.existsSync(path.join(d, 'themes')));
  if (!top) throw new Error(`${url} holds no themes/ folder`);
  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(top, out, { recursive: true });
  fs.writeFileSync(stamp, commit);
  return { dir: out, commit, label: `themes ${commit.slice(0, 7)}` };
}

/** Where the build reads the library from, without fetching. */
export const themesDir = (env = process.env) => (env.THEMES_DIR ? path.resolve(env.THEMES_DIR) : THEMES_OUT);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fetchThemes()
    .then((s) => console.log(`theme library ready: ${s.label}`))
    .catch((err) => { console.error(`fetch-themes: ${err.message}`); process.exit(1); });
}
