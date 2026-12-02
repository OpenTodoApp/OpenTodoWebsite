// A path as a template file (academy D5): one project, one task per lesson in order, each with the
// lesson's need and address, no dates and no labels. Built with the template downloads' exporter,
// so the pinned release opens it with Upload a file….
import type { APIRoute } from 'astro';
import { toExport } from '../../../scripts/lib/template-export.mjs';
import { lessonHref, lessonsOf, livePaths, type AcademyPath } from '../../lib/academy';
import { SITE } from '../../lib/site';

export async function getStaticPaths() {
  return (await livePaths()).map((p) => ({ params: { path: p.id }, props: { p } }));
}

export async function pathExport(p: AcademyPath) {
  const lessons = await lessonsOf(p);
  return toExport(`academy-${p.id}`, {
    projects: [{
      name: `Academy: ${p.data.title}`,
      tasks: lessons.map((l) => ({ title: l.data.title, description: `${l.data.need}\n\n${SITE.url}${lessonHref(l.id)}` })),
    }],
  }, { today: new Date() });
}

export const GET: APIRoute = async ({ props }) =>
  new Response(JSON.stringify(await pathExport((props as { p: AcademyPath }).p), null, 2) + '\n', { headers: { 'Content-Type': 'application/json' } });
