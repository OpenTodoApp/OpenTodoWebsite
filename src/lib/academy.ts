// The Academy (academy D1, D3, D6, D8): its paths in map order, their lessons, which of them are
// live, and each lesson's recorded media read from the recorder's manifest.
import { entryHref } from '../../scripts/lib/moves.mjs';
import fs from 'node:fs';
import path from 'node:path';
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from './site';
import { ACADEMY_SUFFIX } from '../content/schemas.mjs';

export type AcademyPath = CollectionEntry<'academyPaths'>;
export type Lesson = CollectionEntry<'lessons'>;

export interface ManifestFile { name: string; sha256?: string; kind: 'screenshot' | 'clip' | 'webm' | 'poster' | 'captions'; bytes: number; alt?: string; duration?: number; phone?: boolean; cues?: { start: number; end: number; text: string }[]; transcript?: string }
export interface Manifest { release: string; recordedOn: string; files: ManifestFile[] }

export const STAGE_TITLES: Record<number, string> = { 1: 'Start here', 2: 'Pick the one that fits, or do both', 3: 'Go further', 4: 'Work with an assistant' };
export const pathHref = (slug: string) => `/learn/${slug}/`;
export const lessonHref = (id: string) => `/learn/${id}/`;
export const lessonTitle = (seoTitle: string) => `${seoTitle}${ACADEMY_SUFFIX}`;

// Where a reused piece lives (site-hubs D3), by the kind a lesson names in `reuses`.
const REUSE_COLLECTION: Record<string, string> = { howto: 'howto', guide: 'guides', template: 'templates', toolkit: 'toolkit' };
export const reuseHref = (kind: string, slug: string) => (kind === 'idea' ? `/learn/ideas/${slug}/` : entryHref(REUSE_COLLECTION[kind], slug));
const REUSE_COLLECTIONS: Record<string, 'howto' | 'guides' | 'templates' | 'toolkit'> = { howto: 'howto', guide: 'guides', template: 'templates', toolkit: 'toolkit' };

let cache: Promise<{ paths: AcademyPath[]; lessons: Map<string, Lesson> }> | undefined;

/** Every path in map order and every lesson; throws, naming the entry, on a missing lesson or reused slug. */
export function academy() {
  cache ??= (async () => {
    const paths = (await getCollection('academyPaths')).sort((a, b) => a.data.stage - b.data.stage || a.data.order - b.data.order || a.id.localeCompare(b.id));
    const lessons = new Map((await getCollection('lessons', (l) => !l.data.draft)).map((l) => [l.id, l]));
    const all = new Map((await getCollection('lessons')).map((l) => [l.id, l]));
    for (const p of paths) for (const slug of p.data.lessons) {
      if (!all.has(`${p.id}/${slug}`)) throw new Error(`academy path "${p.id}" lists lesson "${slug}", which does not exist (src/content/academy/${p.id}/${slug}.md)`);
    }
    for (const l of all.values()) {
      const [pathSlug, slug] = l.id.split('/');
      const p = paths.find((x) => x.id === pathSlug);
      // A draft may wait outside its path (it is not built), so the path stays live meanwhile.
      if (!l.data.draft && (!p || !p.data.lessons.includes(slug))) throw new Error(`lesson "${l.id}" is not listed by a path in src/content/academy/paths/`);
      for (const [kind, slugs] of Object.entries(l.data.reuses)) {
        const coll = REUSE_COLLECTIONS[kind];
        if (!coll) continue;
        const ids = new Set((await getCollection(coll)).map((e) => e.id));
        for (const s of slugs ?? []) if (!ids.has(s)) throw new Error(`lesson "${l.id}" reuses ${kind} "${s}", which does not exist`);
      }
    }
    return { paths, lessons };
  })();
  return cache;
}

/** The published lessons of a path, in its order. */
export async function lessonsOf(p: AcademyPath): Promise<Lesson[]> {
  const { lessons } = await academy();
  return p.data.lessons.map((s) => lessons.get(`${p.id}/${s}`)).filter((l): l is Lesson => !!l);
}

/** A path is live once every lesson it lists is published (academy D8: nothing thin). */
export async function isComplete(p: AcademyPath) {
  return (await lessonsOf(p)).length === p.data.lessons.length;
}

export async function livePaths() {
  const { paths } = await academy();
  const out: AcademyPath[] = [];
  for (const p of paths) if (await isComplete(p)) out.push(p);
  return out;
}

/** Lessons whose path is live: listed in the map, the sitemap and the search index. */
export async function indexableLessons() {
  const out: Lesson[] = [];
  for (const p of await livePaths()) out.push(...(await lessonsOf(p)));
  return out;
}

export const minutesOf = (lessons: Lesson[]) => lessons.reduce((n, l) => n + l.data.minutes, 0);

/** The lessons and ideas that list an article under `reuses`, for its facts column (academy D8). */
export async function reusedBy(kind: 'howto' | 'guide' | 'template' | 'toolkit', slug: string) {
  return (await indexableLessons()).filter((l) => (l.data.reuses[kind] ?? []).includes(slug)).map((l) => ({ href: lessonHref(l.id), title: l.data.title }));
}

/** The recorder's manifest of an entry (academy D6). */
export function manifestOf(id: string): Manifest {
  const [group, slug] = id.split('/');
  const file = group === 'ideas' ? path.resolve('src/content/ideas', `${slug}.media.json`) : path.resolve('src/content/academy', group, `${slug}.media.json`);
  if (!fs.existsSync(file)) throw new Error(`${id} has no media: run npm run academy:record -- ${id}`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const images = import.meta.glob<ImageMetadata>('/src/assets/academy/**/*.webp', { eager: true, import: 'default' });

/** A recorded light/dark screenshot pair and its alt text. */
export function shotOf(id: string, name: string) {
  const m = manifestOf(id);
  const at = (scheme: string) => images[`/src/assets/academy/${id}/${name}-${scheme}.webp`];
  const light = at('light'), dark = at('dark');
  const alt = m.files.find((f) => f.name === `${name}-light.webp`)?.alt;
  if (!light || !dark || !alt) throw new Error(`${id}: screenshot "${name}" is not recorded in light and dark with alt text`);
  return { light, dark, alt };
}

/** A recorded clip: its files under /media/academy/, duration, cues and transcript. */
export function clipOf(id: string, name: string) {
  const m = manifestOf(id);
  const f = m.files.find((x) => x.name === `${name}.mp4` && x.kind === 'clip');
  if (!f || !f.transcript || !f.duration) throw new Error(`${id}: clip "${name}" is not recorded with captions`);
  const base = `/media/academy/${id}/${name}`;
  // Versioned by content (the manifest's SHA-256), so the files can be cached for good.
  const v = (file: string) => { const h = m.files.find((x) => x.name === file)?.sha256; return h ? `?v=${h.slice(0, 10)}` : ''; };
  return { src: `${base}.mp4${v(`${name}.mp4`)}`, webm: m.files.some((x) => x.name === `${name}.webm`) ? `${base}.webm${v(`${name}.webm`)}` : undefined, poster: `${base}-poster.jpg${v(`${name}-poster.jpg`)}`, captions: `${base}.en.vtt${v(`${name}.en.vtt`)}`, duration: f.duration, transcript: f.transcript, phone: !!f.phone, release: m.release, recordedOn: m.recordedOn };
}

/** ISO 8601 duration of a number of seconds, as VideoObject wants it. */
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${Math.round(s % 60)}S`;

/** The structured data of a clip (academy D8). */
export function videoObject(id: string, name: string, caption: string, pageTitle: string) {
  const c = clipOf(id, name);
  return {
    '@type': 'VideoObject',
    name: `${pageTitle}: ${caption.replace(/\.$/, '')}`.slice(0, 200),
    description: caption,
    thumbnailUrl: `${SITE.url}${c.poster}`,
    uploadDate: c.recordedOn,
    duration: isoDuration(c.duration),
    contentUrl: `${SITE.url}${c.src}`,
    transcript: c.transcript,
    inLanguage: 'en',
  };
}
