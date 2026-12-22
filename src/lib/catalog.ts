// The rails of the two catalogs (website-catalog D1): Features by group, the Academy's library by type and topic.
import { featureGroups } from './features';
import { integrationsMap } from './integrations';
import { p as strings, href as hrefIn } from '../i18n/path/index.mjs';
import { ACADEMY, LEARN_TYPES, LIBRARY, inTopic, libraryTopic, libraryType, type LearnEntry } from './learn';
import { TOPICS } from './topics.mjs';
import type { RailSection } from '../components/catalog/Catalog.astro';

export const featuresRail = (lang: 'en' | 'de' = 'en'): RailSection[] => {
  const s = strings(lang).features;
  const to = hrefIn(lang);
  return [
    { items: [{ label: s.overview, href: to('/features/') }, ...featureGroups(lang).map((g) => ({ label: g.title, href: to(`/features/${g.key}/`), count: g.key === 'integrations' ? integrationsMap(lang).length : g.items.length }))] },
    { title: s.also, items: [{ label: 'Themes', href: '/themes/' }, { label: lang === 'de' ? 'Vorlagen' : 'Templates', href: '/features/templates/' }, { label: s.learn, href: ACADEMY }, { label: s.underTheHood, href: '/developers/' }] },
  ];
};

export const learnRail = (all: LearnEntry[]): RailSection[] => [
  { items: [{ label: 'Learn', href: ACADEMY }, { label: 'Library', href: LIBRARY }, ...LEARN_TYPES.map((t) => ({ label: t.title, href: libraryType(t.key), count: all.filter((e) => e.type === t.key).length }))] },
  { title: 'Topics', items: TOPICS.map((t) => ({ label: t.title, href: libraryTopic(t.slug), count: inTopic(all, t.slug).length })) },
  { title: 'Also', items: [{ label: 'Which method fits you?', href: '/learn/library/methods/' }, { label: 'Features', href: '/features/' }, { label: 'Docs', href: '/docs/' }] },
];
