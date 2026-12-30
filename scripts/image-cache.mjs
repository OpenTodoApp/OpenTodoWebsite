#!/usr/bin/env node
// The optimised pictures of the last build of main, so a deploy does not encode them again
// (openspec faster-deploys D1). Astro names each one by its source and options, so an older
// copy is safe to reuse: a new picture is encoded, the rest are copied.
//
//   node scripts/image-cache.mjs fetch         fills node_modules/.astro/assets from the release `image-cache`
//   node scripts/image-cache.mjs pack <file>   packs the ones dist/ uses, after a build
//
// fetch never fails a build: without the archive every picture is encoded, only slower.
// IMAGE_CACHE_URL overrides GitHub for tests.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib/bundle.mjs';

const URL_DEFAULT = 'https://github.com/OpenTodoApp/OpenTodoWebsite/releases/download/image-cache/astro-assets.tar';
const CACHE = path.join(ROOT, 'node_modules/.astro/assets');
const names = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []);

export async function fetchCache({ url = process.env.IMAGE_CACHE_URL ?? URL_DEFAULT, out = CACHE } = {}) {
  if (names(out).length) return `${names(out).length} pictures already here`;
  const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(120_000) });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'image-cache-'));
  try {
    const tar = path.join(tmp, 'assets.tar');
    const dir = path.join(tmp, 'assets');
    fs.writeFileSync(tar, Buffer.from(await res.arrayBuffer()));
    fs.mkdirSync(dir);
    // A cut-off archive fails here, before anything reaches the cache.
    execFileSync('tar', ['-xf', tar, '-C', dir], { stdio: 'pipe' });
    fs.mkdirSync(out, { recursive: true });
    fs.cpSync(dir, out, { recursive: true });
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
  return `${names(out).length} pictures fetched`;
}

/** Packs only what the build used, so the archive does not grow with pictures long gone. */
export function packCache(file, { cache = CACHE, built = path.join(ROOT, 'dist/_astro') } = {}) {
  const used = new Set(names(built));
  const keep = names(cache).filter((n) => used.has(n)).sort();
  if (!keep.length) throw new Error(`no picture of ${cache} is in ${built}: build first`);
  const list = `${file}.list`;
  fs.writeFileSync(list, keep.join('\n') + '\n');
  // Same pictures, same bytes: the workflow uploads only an archive that changed.
  execFileSync('tar', ['--mtime=@0', '--owner=0', '--group=0', '--numeric-owner', '--mode=644', '-cf', file, '-C', cache, '-T', list]);
  fs.rmSync(list);
  return keep.length;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, file] = process.argv.slice(2);
  if (cmd === 'fetch') {
    await fetchCache().then((s) => console.log(`image cache: ${s}`)).catch((err) => console.warn(`image cache: ${err.message}; every picture is encoded again`));
  } else if (cmd === 'pack' && file) {
    console.log(`image cache: ${packCache(path.resolve(file))} pictures packed`);
  } else {
    console.error('usage: image-cache.mjs fetch | pack <file>');
    process.exit(2);
  }
}
