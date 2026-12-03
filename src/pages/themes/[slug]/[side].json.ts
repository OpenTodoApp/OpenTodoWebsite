// A theme side's document as written in the library, for Download and Import (theme-library D4).
import type { APIRoute } from 'astro';
import { themes } from '../../../lib/themes';

export function getStaticPaths() {
  return themes.flatMap((t) => t.kinds.map((side) => ({ params: { slug: t.slug, side }, props: { text: t.sides[side]!.text } })));
}

export const GET: APIRoute = ({ props }) => new Response((props as { text: string }).text, { headers: { 'Content-Type': 'application/json' } });
