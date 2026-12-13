// The Academy's media rules (academy D6, D7), shared by the media test and the pages: budgets,
// the release the media was recorded on, alt text, captions and posters.
import fs from 'node:fs';
import path from 'node:path';

export const BUDGETS = {
  screenshot: 120 * 1024,
  clip: 1.5 * 1024 * 1024,
  clipSeconds: 20,
  poster: 60 * 1024,
  captions: 4 * 1024,
  diagram: 12 * 1024,
  total: 60 * 1024 * 1024,
};

/** Every media manifest of the Academy, as { id, file, manifest }. */
const readIf = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');

export function manifests(root = process.cwd()) {
  const out = [];
  const walk = (dir, group) => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !group) walk(path.join(dir, e.name), e.name);
      else if (e.isFile() && e.name.endsWith('.media.json')) {
        const slug = e.name.replace(/\.media\.json$/, '');
        // A draft lesson is not published, so its media may wait for a later recording.
        if (/^draft:\s*true\s*$/m.test(/^---\n([\s\S]*?)\n---/.exec(readIf(path.join(dir, `${slug}.md`)))?.[1] ?? '')) continue;
        out.push({ id: `${group}/${slug}`, file: path.join(dir, e.name), manifest: JSON.parse(fs.readFileSync(path.join(dir, e.name), 'utf8')) });
      }
    }
  };
  walk(path.join(root, 'src/content/academy'), null);
  const ideas = path.join(root, 'src/content/ideas');
  if (fs.existsSync(ideas)) for (const f of fs.readdirSync(ideas).filter((f) => f.endsWith('.media.json'))) {
    out.push({ id: `ideas/${f.replace(/\.media\.json$/, '')}`, file: path.join(ideas, f), manifest: JSON.parse(fs.readFileSync(path.join(ideas, f), 'utf8')) });
  }
  return out.filter((m) => !m.id.startsWith('paths/'));
}

/** Where an entry's files are on disk. */
export const mediaDirs = (id, root = process.cwd()) => ({
  images: path.join(root, 'src/assets/academy', ...id.split('/')),
  media: path.join(root, 'public/media/academy', ...id.split('/')),
});

/** The problems of one entry's manifest against the pin, the budgets and the files on disk. */
export function checkManifest({ id, manifest }, { pin, root = process.cwd() }) {
  const problems = [];
  const where = mediaDirs(id, root);
  if (manifest.release !== pin) problems.push(`${id}: recorded on OpenTodo ${manifest.release}, but bundle.json pins ${pin}; run npm run academy:record -- ${id}`);
  const names = new Set(manifest.files.map((f) => f.name));
  for (const f of manifest.files) {
    const dir = f.kind === 'screenshot' ? where.images : where.media;
    const file = path.join(dir, f.name);
    if (!fs.existsSync(file)) { problems.push(`${id}: ${f.name} is in the manifest but not on disk`); continue; }
    const bytes = fs.statSync(file).size;
    const limit = { screenshot: BUDGETS.screenshot, clip: BUDGETS.clip, webm: BUDGETS.clip, poster: BUDGETS.poster, captions: BUDGETS.captions }[f.kind];
    if (limit && bytes > limit) problems.push(`${id}: ${f.name} is ${Math.round(bytes / 1024)} KB, over the ${Math.round(limit / 1024)} KB budget`);
    if (f.kind === 'screenshot' && !f.alt) problems.push(`${id}: ${f.name} has no alt text`);
    if (f.kind === 'clip') {
      const base = f.name.replace(/\.mp4$/, '');
      if (!(f.duration > 0) || f.duration > BUDGETS.clipSeconds) problems.push(`${id}: ${f.name} lasts ${f.duration ?? '?'} s; a clip lasts at most ${BUDGETS.clipSeconds} s`);
      if (!names.has(`${base}-poster.jpg`)) problems.push(`${id}: ${f.name} has no poster`);
      if (!names.has(`${base}.en.vtt`)) problems.push(`${id}: ${f.name} has no English captions`);
      if (!names.has(`${base}.webm`)) problems.push(`${id}: ${f.name} has no WebM twin; run npm run academy:webm`);
      if (!f.cues?.length || !f.transcript) problems.push(`${id}: ${f.name} has no caption cues or transcript`);
    }
  }
  return problems;
}

/** The size of every file under the Academy's media folders. */
export function totalBytes(root = process.cwd()) {
  let n = 0;
  for (const dir of [path.join(root, 'src/assets/academy'), path.join(root, 'public/media/academy')]) {
    if (!fs.existsSync(dir)) continue;
    for (const e of fs.readdirSync(dir, { withFileTypes: true, recursive: true })) if (e.isFile()) n += fs.statSync(path.join(e.parentPath ?? e.path, e.name)).size;
  }
  return n;
}
