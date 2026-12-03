// The theme library at build time (theme-library D2): the pinned commit of
// OpenTodoApp/themes, read and coloured with the pinned release's theme kit.
import { bundle } from './bundle';
import { loadKit, loadLibrary } from '../../scripts/lib/themes.mjs';
import { themesDir } from '../../scripts/fetch-themes.mjs';

export type Side = 'light' | 'dark';
export interface ThemeSide { doc: { id: string; name: string; kind: Side }; text: string; tokens: Record<string, string>; font?: string }
export interface LibraryTheme {
  slug: string; name: string; author: string; licence: string; source?: string; added: string;
  featured: number; kinds: Side[]; sides: Partial<Record<Side, ThemeSide>>; payload: string;
}

export const themes = (await loadLibrary(themesDir(), await loadKit(bundle.dir))) as LibraryTheme[];

/** The filter pages: /themes/kind/<kind>/. */
export const KINDS = [
  { kind: 'light', label: 'Light', has: (t: LibraryTheme) => t.kinds.includes('light') },
  { kind: 'dark', label: 'Dark', has: (t: LibraryTheme) => t.kinds.includes('dark') },
  { kind: 'both', label: 'Light and dark', has: (t: LibraryTheme) => t.kinds.length === 2 },
] as const;

export const kindLabel = (t: LibraryTheme) => (t.kinds.length === 2 ? 'Light and dark' : t.kinds[0] === 'light' ? 'Light' : 'Dark');
