// Adds the WebM (VP9) twin to every Academy clip that has none (academy D6), from its MP4, and
// records it in the entry's manifest. New recordings make both; this covers older ones.
//   npm run academy:webm
import fs from 'node:fs';
import path from 'node:path';
import { manifests, mediaDirs } from './lib/academy-media.mjs';
import { encodeWebm, sha256 } from './lib/recorder.mjs';

let added = 0;
for (const { id, file, manifest } of manifests()) {
  const { media } = mediaDirs(id);
  const names = new Set(manifest.files.map((f) => f.name));
  for (const clip of manifest.files.filter((f) => f.kind === 'clip')) {
    const name = clip.name.replace(/\.mp4$/, '.webm');
    if (names.has(name)) continue;
    const out = path.join(media, name);
    encodeWebm(path.join(media, clip.name), out);
    manifest.files.push({ name, kind: 'webm', bytes: fs.statSync(out).size, sha256: sha256(out) });
    added++;
    console.log(`  ${id}/${name} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
  }
  fs.writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
}
console.log(`${added} WebM file(s) added`);
