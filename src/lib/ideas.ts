// The Academy's ideas (academy D4): one-screen uses of OpenTodo by life area, each with its
// recorded result, its recipe line, where to start from, and "New in <version>" when the feature
// it relies on first shipped in the pinned release.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { IDEA_TOPICS } from '../content/schemas.mjs';
import { featureGroups } from './features';
import { manifest } from './bundle';
import { lessonHref } from './academy';

export type Idea = CollectionEntry<'ideas'>;
export const ideaHref = (slug: string) => `/learn/ideas/${slug}/`;
export const topicSlug = (t: string) => t.toLowerCase();
export const topicHref = (t: string) => `/learn/ideas/topic/${topicSlug(t)}/`;
export const IDEA_TOPIC_LINES: Record<string, string> = {
  Home: 'Chores, upkeep and the things a house needs.',
  Family: 'Lists the people you live with can share.',
  Work: 'Small habits that keep work moving.',
  Goals: 'Bigger aims, broken into tasks.',
  Health: 'Habits that stick, a week at a time.',
  Notes: 'Thoughts kept next to the work.',
  Connected: 'OpenTodo working with the rest of your home and tools.',
};

export async function ideas() {
  const all = await getCollection('ideas', (e) => !e.data.draft);
  return all.sort((a, b) => IDEA_TOPICS.indexOf(a.data.topic) - IDEA_TOPICS.indexOf(b.data.topic) || a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** The topics that have ideas, in their fixed order, with their ideas. */
export async function ideaTopics() {
  const all = await ideas();
  return IDEA_TOPICS.map((t) => ({ topic: t, items: all.filter((i) => i.data.topic === t) })).filter((g) => g.items.length);
}

/** "New in 1.14.0" when the idea's feature first shipped in the pinned release. */
export function newIn(idea: Idea): string | undefined {
  if (!idea.data.feature) return undefined;
  const pin = String(manifest.version).replace(/^v/, '');
  const f = featureGroups().flatMap((g) => g.items).find((x) => x.doc === idea.data.feature);
  return f?.since && f.since.replace(/^v/, '') === pin ? `New in ${pin}` : undefined;
}

/** Where to start from: a template, a lesson or a how-to, with its title; throws on a missing one. */
export async function startFrom(idea: Idea) {
  const s = idea.data.startFrom;
  if (!s) return undefined;
  if (s.kind === 'lesson') {
    const l = await getEntry('lessons', s.slug);
    if (!l) throw new Error(`idea "${idea.id}" starts from lesson "${s.slug}", which does not exist`);
    return { label: 'Lesson', href: lessonHref(l.id), title: l.data.title };
  }
  const coll = s.kind === 'template' ? 'templates' : 'howto';
  const e = await getEntry(coll, s.slug);
  if (!e) throw new Error(`idea "${idea.id}" starts from ${s.kind} "${s.slug}", which does not exist`);
  return { label: s.kind === 'template' ? 'Template' : 'How-to', href: s.kind === 'template' ? `/features/templates/${s.slug}/` : `/learn/library/how-tos/${s.slug}/`, title: e.data.title };
}
