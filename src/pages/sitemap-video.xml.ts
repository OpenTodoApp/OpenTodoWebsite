// The video sitemap (academy D8): one entry per clip of a lesson whose path is live, with its
// title, description, poster, address and duration, read from the recorder's manifests.
import { clipOf, indexableLessons, lessonHref } from '../lib/academy';
import { SITE } from '../lib/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function GET() {
  const urls = [];
  for (const l of await indexableLessons()) {
    const videos = l.data.clips.map((c) => {
      const v = clipOf(l.id, c.name);
      return `    <video:video>
      <video:thumbnail_loc>${SITE.url}${v.poster}</video:thumbnail_loc>
      <video:title>${esc(`${l.data.title}: ${c.caption.replace(/\.$/, '')}`.slice(0, 100))}</video:title>
      <video:description>${esc(c.caption)}</video:description>
      <video:content_loc>${SITE.url}${v.src}</video:content_loc>
      <video:duration>${Math.round(v.duration)}</video:duration>
      <video:publication_date>${v.recordedOn}</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`;
    });
    urls.push(`  <url>\n    <loc>${SITE.url}${lessonHref(l.id)}</loc>\n${videos.join('\n')}\n  </url>`);
  }
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
