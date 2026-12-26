// Record the Academy's media (academy D6, D7): light and dark screenshots, captioned clips and
// their posters, from a server of the pinned release with a fixed clock and example people only.
//
//   npm run academy:record -- <path>/<lesson> | ideas/<idea> | <path> | --all
//
// Without OPENTODO_URL it starts the pinned release (bundle.json) with Docker on a fresh volume
// for each entry and removes it afterwards, so no entry sees another's data. With OPENTODO_URL it
// records against that server instead, which must run the pinned release on a fresh data folder;
// the recorder refuses a server of another version. Each entry's scene is
// scripts/academy/<path>/<lesson>.mjs (or ideas/<idea>.mjs) and writes:
//   src/assets/academy/<entry>/<shot>-light.webp and -dark.webp
//   public/media/academy/<entry>/<clip>.mp4, <clip>-poster.jpg, <clip>.en.vtt
//   the manifest, src/content/academy/<path>/<lesson>.media.json or src/content/ideas/<idea>.media.json
// A scene that exports `realClock = true` keeps the real clock: for what the server works out on its
// own day, such as a habit partner's week. Its pictures show the day they were recorded.
// A fresh data folder per run keeps every recording of a release the same.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRecorder, pinnedRelease } from './lib/recorder.mjs';

/** Starts the pinned image on a fresh volume and waits until it answers; returns its URL and a stop function. */
async function freshServer(pin) {
  const id = execFileSync('docker', ['run', '-d', '--rm', '-p', '127.0.0.1::8080', `ghcr.io/opentodoapp/opentodo:${pin}`]).toString().trim();
  const stop = () => { try { execFileSync('docker', ['rm', '-f', id], { stdio: 'ignore' }); } catch { /* already gone */ } };
  try {
    const port = execFileSync('docker', ['port', id, '8080/tcp']).toString().trim().split('\n')[0].split(':').pop();
    const url = `http://127.0.0.1:${port}`;
    for (let i = 0; i < 60; i++) {
      try {
        // The API answers before the app shell is served; wait for both, then let it settle.
        if ((await fetch(`${url}/api/v1/auth/status`)).ok && (await fetch(`${url}/`)).ok) { await new Promise((r) => setTimeout(r, 3000)); return { url, stop }; }
      } catch { /* starting */ }
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`OpenTodo ${pin} did not start within 30 s`);
  } catch (err) { stop(); throw err; }
}

const SCENES = path.resolve('scripts/academy');

/** Every entry that has a scene, as "<path>/<lesson>" or "ideas/<idea>". */
export function sceneEntries(dir = SCENES) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((e) => e.isFile() && e.name.endsWith('.mjs'))
    .map((e) => path.relative(dir, path.join(e.parentPath ?? e.path, e.name)).replace(/\.mjs$/, '').split(path.sep).join('/'))
    .filter((id) => id.split('/').length === 2)
    .sort();
}

/** Where an entry's files go. */
export function entryPaths(id, root = process.cwd()) {
  const [group, slug] = id.split('/');
  return {
    scene: path.join(root, 'scripts/academy', `${id}.mjs`),
    images: path.join(root, 'src/assets/academy', group, slug),
    media: path.join(root, 'public/media/academy', group, slug),
    manifest: group === 'ideas' ? path.join(root, 'src/content/ideas', `${slug}.media.json`) : path.join(root, 'src/content/academy', group, `${slug}.media.json`),
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = process.argv[2];
  if (!arg) throw new Error('usage: node scripts/record-academy.mjs <path>/<lesson> | ideas/<idea> | <path> | --all');
  const all = sceneEntries();
  const ids = arg === '--all' ? all : arg.includes('/') ? [arg] : all.filter((id) => id.startsWith(`${arg}/`));
  if (!ids.length) throw new Error(`no scene for "${arg}" under scripts/academy/`);
  let failed = 0;
  for (const id of ids) {
    const where = entryPaths(id);
    if (!fs.existsSync(where.scene)) throw new Error(`no scene file ${path.relative(process.cwd(), where.scene)}`);
    const server = process.env.OPENTODO_URL ? { url: process.env.OPENTODO_URL, stop: () => {} } : await freshServer(pinnedRelease());
    let recorder;
    try {
      const scene = await import(where.scene);
      recorder = await createRecorder({ base: server.url, images: where.images, media: where.media, manifest: where.manifest, requireRelease: true, clock: scene.realClock !== true });
      console.log(`${id} on OpenTodo ${recorder.version}`);
      await recorder.record(scene, { phone: scene.phone === true });
    } catch (err) {
      failed++;
      console.error(`${id}: ${err.message}`);
    } finally {
      await recorder?.close();
      server.stop();
    }
  }
  if (failed) { console.error(`${failed} of ${ids.length} entries failed`); process.exitCode = 1; }
}
