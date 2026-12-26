// The needs of Learn (learn-by-need D1) joined with what is published: each entry with its kind,
// title, line, address, minutes and card picture. Throws when the table and the content differ.
import type { ImageMetadata } from 'astro';
import { CARD_SHOTS, FIRST_READS, NEEDS, needHref, needProblems, type Need } from '../../scripts/lib/learn-needs.mjs';
import { indexableLessons, lessonHref, shotOf } from './academy';
import { ideaHref, ideas } from './ideas';
import { learnEntries, type LearnType } from './learn';
import { templateShots } from './templates';

export { NEEDS, needHref };
export type EntryKind = 'lesson' | 'idea' | 'template' | 'method' | 'how-to' | 'setup' | 'switch';
export interface NeedEntry {
  key: string; kind: EntryKind; title: string; line: string; href: string;
  /** "Lesson · 6 min": the kind, and the minutes where the entry states them. */
  meta: string;
  minutes?: number;
  /** Written in the first person: a lesson's need or an idea's trigger. */
  spoken: boolean;
}

const KIND: Record<EntryKind, string> = { lesson: 'Lesson', idea: 'Idea', template: 'Template', method: 'Method', 'how-to': 'How-to', setup: 'Guide', switch: 'Switch guide' };
const LIBRARY_KIND: Record<LearnType, EntryKind> = { setup: 'setup', switch: 'switch', methods: 'method', 'how-tos': 'how-to', templates: 'template' };
const slugOf = (href: string) => href.split('/').filter(Boolean).at(-1)!;

let cache: Promise<Map<string, NeedEntry>> | undefined;
function entries() {
  cache ??= (async () => {
    const all: NeedEntry[] = [
      ...(await indexableLessons()).map((l) => ({ key: `lesson:${l.id}`, kind: 'lesson' as const, title: l.data.title, line: l.data.need, href: lessonHref(l.id), meta: `Lesson · ${l.data.minutes} min`, minutes: l.data.minutes, spoken: true })),
      ...(await ideas()).map((i) => ({ key: `idea:${i.id}`, kind: 'idea' as const, title: i.data.title, line: i.data.trigger, href: ideaHref(i.id), meta: 'Idea', spoken: true })),
      ...(await learnEntries()).map((e) => {
        const kind = LIBRARY_KIND[e.type];
        const time = /^\d+ min/.exec(e.length)?.[0];
        return { key: `${kind}:${slugOf(e.href)}`, kind, title: e.title, line: e.summary, href: e.href, meta: time ? `${KIND[kind]} · ${time}` : KIND[kind], spoken: false };
      }),
    ];
    const problems = needProblems(all.map((e) => e.key));
    if (problems.length) throw new Error(`Learn by need:\n${problems.join('\n')}`);
    return new Map(all.map((e) => [e.key, e]));
  })();
  return cache;
}

export const entry = async (key: string): Promise<NeedEntry> => {
  const e = (await entries()).get(key);
  if (!e) throw new Error(`Learn by need: "${key}" is not published`);
  return e;
};
export const entriesOf = async (need: Need) => Promise.all(need.entries.map(entry));
export const firstReads = async () => Promise.all(FIRST_READS.map(entry));

/** The need that holds the entry at `href`, and three others from it: with a picture first, of different kinds first. */
export async function moreFor(href: string) {
  const me = [...(await entries()).values()].find((e) => e.href === href);
  if (!me) return undefined;
  // Someone who has just moved goes on with the first steps.
  const need = me.kind === 'switch' ? NEEDS.find((n) => n.slug === 'start')! : NEEDS.find((n) => n.entries.includes(me.key))!;
  const list = await entriesOf(need);
  const at = list.findIndex((e) => e.key === me.key);
  const rest = [...list.slice(at + 1), ...list.slice(0, Math.max(at, 0))];
  const pictured = rest.filter((e) => hasShot(e));
  const pool = pictured.length >= 3 ? pictured : rest;
  const kinds = new Set<EntryKind>();
  const varied = pool.filter((e) => !kinds.has(e.kind) && kinds.add(e.kind));
  return { need, entries: [...varied, ...pool.filter((e) => !varied.includes(e))].slice(0, 3) };
}

export const hasShot = (e: NeedEntry) => e.kind === 'lesson' || e.kind === 'idea' || e.kind === 'template';

/** The card picture of an entry and the part of it to show (left, top and width as shares). */
export async function cardShot(e: NeedEntry): Promise<{ light: ImageMetadata; dark: ImageMetadata; crop: [number, number, number] } | undefined> {
  const id = e.key.slice(e.key.indexOf(':') + 1);
  // Template captures show the whole app: the card starts right of its sidebar.
  if (e.kind === 'template') return { ...templateShots(id), crop: [0.19, 0, 0.5] };
  if (!hasShot(e)) return undefined;
  const card = CARD_SHOTS[e.key];
  const name = card?.name ?? (await firstShot(e, id));
  const s = shotOf(e.kind === 'idea' ? `ideas/${id}` : id, name);
  return { light: s.light, dark: s.dark, crop: card?.crop ?? [0, 0, Math.min(1, 1300 / s.light.width)] };
}
async function firstShot(e: NeedEntry, id: string) {
  if (e.kind === 'idea') return (await ideas()).find((i) => i.id === id)!.data.shot.name;
  return (await indexableLessons()).find((l) => l.id === id)!.data.shots[0].name;
}
