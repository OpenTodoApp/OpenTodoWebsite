// Where the site bundle lives and what kind it is. Shared by the bundle scripts,
// astro.config.mjs and the pages (through src/lib/bundle.ts).
//
// Bundle layout v1 (app change `site-bundle`):
//   manifest.json  docs/  shots/  tokens/tokens.css  icons/icons.svg  icons/names.json  changelog.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const DEFAULT_DIR = path.join(ROOT, '.bundle');
export const SOURCE_FILE = '.source.json';

export const LAYOUT_V1 = {
  files: ['manifest.json', 'changelog.json', 'tokens/tokens.css', 'icons/icons.svg', 'icons/names.json', 'docs/index.html'],
  dirs: ['docs', 'shots', 'tokens', 'icons'],
};

/** Missing files or folders of layout v1 in `dir`, as relative paths. */
export function layoutProblems(dir) {
  const missing = [];
  for (const d of LAYOUT_V1.dirs) if (!fs.existsSync(path.join(dir, d)) || !fs.statSync(path.join(dir, d)).isDirectory()) missing.push(d + '/');
  for (const f of LAYOUT_V1.files) if (!fs.existsSync(path.join(dir, f))) missing.push(f);
  if (!missing.includes('manifest.json')) {
    const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
    if (m.layout !== 1) missing.push(`manifest.json layout 1 (found ${JSON.stringify(m.layout)})`);
    for (const key of ['version', 'importFormats', 'facts', 'screenshots']) if (!(key in m)) missing.push(`manifest.json "${key}"`);
  }
  return missing;
}

/** The pin recorded in bundle.json: { version } | { preview }. */
export function readPin(file = path.join(ROOT, 'bundle.json')) {
  const pin = JSON.parse(fs.readFileSync(file, 'utf8'));
  const kinds = ['version', 'preview'].filter((k) => pin[k]);
  if (kinds.length !== 1) throw new Error(`${path.basename(file)} must hold exactly one of "version" or "preview" (found ${JSON.stringify(pin)})`);
  return pin;
}

/**
 * The bundle the build uses. BUNDLE_DIR (a local folder) wins and is always a
 * preview; otherwise .bundle/ with the source fetch-bundle recorded.
 */
export function resolveBundle(env = process.env) {
  if (env.BUNDLE_DIR) {
    const dir = path.resolve(env.BUNDLE_DIR);
    return { dir, kind: 'local', preview: true, label: `local folder ${dir}` };
  }
  const dir = DEFAULT_DIR;
  const sourceFile = path.join(dir, SOURCE_FILE);
  if (!fs.existsSync(sourceFile)) {
    throw new Error('No site bundle in .bundle/. Run `npm run bundle` (or set BUNDLE_DIR to a bundle folder).');
  }
  const source = JSON.parse(fs.readFileSync(sourceFile, 'utf8'));
  return { dir, ...source, preview: source.kind === 'preview' || source.kind === 'local' };
}

/** Production builds (the Docker image) refuse anything that is not a release. */
export function assertDeployable(bundle, env = process.env) {
  if (env.SITE_ENV !== 'production') return;
  if (bundle.preview) {
    throw new Error(`Refusing a production build with a preview bundle (${bundle.label}). Pin a released version in bundle.json.`);
  }
}

/**
 * True when `href` (a /docs/... path, optionally with #anchor) names a page of the docs in `dir`.
 * A /developers/docs/... path names the same page, built there from docs-content/ (docs-in-site-layout).
 */
export function docExistsIn(dir, href) {
  const clean = String(href).split('#')[0].split('?')[0].replace(/^\/developers\/docs\//, '/docs/');
  if (!clean.startsWith('/docs/') && clean !== '/docs') return false;
  const rel = clean.slice('/docs'.length).replace(/^\/+/, '');
  const target = path.join(dir, 'docs', rel);
  if (rel && fs.existsSync(target) && fs.statSync(target).isFile()) return true;
  return fs.existsSync(path.join(target, 'index.html'));
}

export const IMAGE = 'ghcr.io/opentodoapp/opentodo';
/** The image name before OpenTodo moved to the OpenTodoApp organization. */
export const LEGACY_IMAGE = 'ghcr.io/pixari/opentodo';
/** The last release published only under LEGACY_IMAGE. */
export const LEGACY_LAST_RELEASE = '0.14.2';

/** The image a release (x.y.z, or an x.y line) is published under: the legacy name up to 0.14.2. */
export function imageFor(version) {
  const v = String(version).replace(/^v/, '').split('-')[0].split('.').map(Number);
  const last = LEGACY_LAST_RELEASE.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const a = v[i] ?? 0;
    if (a !== last[i]) return a < last[i] ? LEGACY_IMAGE : IMAGE;
  }
  return LEGACY_IMAGE;
}

/**
 * The manifest in the shape the pages use (website-release-bundle D1, D2). The
 * app's published manifest (schema 1: "v"-prefixed version, date, screenshots,
 * facts) is converted.
 */
export function normalizeManifest(raw) {
  const version = String(raw.version).replace(/^v/, '');
  const names = (raw.screenshots ?? []).map((p) => path.basename(p).replace(/\.[^.]+$/, ''));
  const files = Object.fromEntries((raw.screenshots ?? []).map((p, i) => [names[i], { file: path.basename(p) }]));
  const darkVariants = Object.fromEntries(names.filter((n) => files[`${n}-dark`]).map((n) => [n, `${n}-dark`]));
  const { dockerImageMB, exportFormat, exportFormatVersion, ...facts } = raw.facts ?? {};
  return {
    layout: raw.layout,
    version,
    tag: `v${version}`,
    releasedAt: raw.date,
    image: `${imageFor(version)}:${version}`,
    importFormats: raw.importFormats,
    ...(exportFormat ? { exportFormat: { format: exportFormat, version: exportFormatVersion } } : {}),
    facts: { ...facts, ...(dockerImageMB ? { imageMB: dockerImageMB } : {}) },
    shots: files,
    darkVariants,
  };
}

/** Released versions only, newest first, as { version, date, summary, sections: [{ title, items }] }. */
export function normalizeChangelog(raw) {
  if (!Array.isArray(raw)) return raw.releases;
  return raw
    .filter((r) => /^\d+\.\d+\.\d+/.test(r.version))
    .map((r) => ({
      version: r.version,
      date: r.date,
      summary: r.intro ?? '',
      sections: Object.entries(r.sections ?? {}).map(([title, items]) => ({ title, items })),
    }));
}

/**
 * The OpenTodo program for computers (desktop-downloads D1): the macOS and Windows
 * builds the pinned release publishes, in a fixed order, each with its download URL.
 * Only files the release's SHA256SUMS lists (`source.assets`, kept by fetch-bundle)
 * are returned, so a preview or local bundle, or a release without them, gives none.
 */
export const DESKTOP_BUILDS = [
  { os: 'macOS', arch: 'Apple Silicon', file: 'opentodo-darwin-arm64' },
  { os: 'macOS', arch: 'Intel', file: 'opentodo-darwin-amd64' },
  { os: 'Windows', arch: 'x64', file: 'opentodo-windows-amd64.exe' },
  { os: 'Windows', arch: 'Arm', file: 'opentodo-windows-arm64.exe' },
];
export function desktopDownloads(source, repo = 'OpenTodoApp/OpenTodo') {
  if (source?.kind !== 'release' || !source.version || !Array.isArray(source.assets)) return [];
  const listed = new Set(source.assets);
  return DESKTOP_BUILDS.filter((b) => listed.has(b.file)).map((b) => ({
    ...b,
    href: `https://github.com/${repo}/releases/download/${source.version}/${b.file}`,
  }));
}
