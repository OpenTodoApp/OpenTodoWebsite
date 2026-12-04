// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { assertDeployable, resolveBundle } from './scripts/lib/bundle.mjs';
import { brandIcons, touchIconPng } from './scripts/lib/brand.mjs';
import { academyHidden } from './scripts/lib/academy-paths.mjs';
import { themesDir } from './scripts/fetch-themes.mjs';

const bundle = resolveBundle();
assertDeployable(bundle);
// Handed to src/lib/bundle.ts, which runs from the prerender chunks where paths differ.
process.env.OPENTODO_BUNDLE = JSON.stringify(bundle);
// The theme library, for src/lib/themes.ts, for the same reason.
process.env.THEMES_DIR = themesDir();

/** @type {Record<string, string>} */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.md': 'text/markdown; charset=utf-8' };

/** Whether the bundle carries the Docs as content (docs-in-site-layout): the site then builds /docs/ itself. */
const docsAsContent = fs.existsSync(path.join(bundle.dir, 'docs-content', 'nav.json'));
/** Files of the bundle's docs/ the site still serves when it builds the pages: images and linked files, never the shipped chrome. */
const docsAsset = (/** @type {string} */ rel) => !rel.endsWith('.html') && !['docs.css', 'docs.js', 'search.json'].includes(rel);

/**
 * The bundle's docs site. Without docs-content/ it is served under /docs/ exactly as shipped
 * (spec "Documentation served as shipped"): copied byte for byte into dist/docs/ after the build,
 * and served from the bundle folder by the dev server. With docs-content/ the site builds the
 * pages (src/pages/docs/) and copies only the images and other linked files.
 */
/** @returns {import('astro').AstroIntegration} */
function bundleDocs() {
  const docs = path.join(bundle.dir, 'docs');
  return {
    name: 'opentodo:bundle-docs',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((/** @type {import('node:http').IncomingMessage} */ req, /** @type {import('node:http').ServerResponse} */ res, /** @type {() => void} */ next) => {
          const url = decodeURIComponent((req.url ?? '').split('?')[0]);
          if (!url.startsWith('/docs/') && url !== '/docs') return next();
          let file = path.join(docs, url.slice('/docs'.length));
          if (!file.startsWith(docs)) return next();
          if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
          if (!fs.existsSync(file) || (docsAsContent && !docsAsset(path.relative(docs, file)))) return next();
          res.setHeader('Content-Type', MIME[path.extname(file)] ?? 'application/octet-stream');
          fs.createReadStream(file).pipe(res);
        });
      },
      'astro:build:done': ({ dir }) => {
        const out = path.join(new URL(dir).pathname, 'docs');
        if (docsAsContent) {
          fs.cpSync(docs, out, { recursive: true, filter: (src) => fs.statSync(src).isDirectory() || docsAsset(path.relative(docs, src)) });
          return;
        }
        if (fs.existsSync(out)) throw new Error('dist/docs/ already exists: no page may live under /docs/ while the bundle ships the Docs as pages');
        fs.cpSync(docs, out, { recursive: true });
      },
    },
  };
}

/**
 * Links to Docs pages that moved to /developers/docs/ (docs-in-site-layout D4) point at their new
 * address in every built page: the changelog, the API reference and the Docs bodies name the old
 * /docs/ address, which now redirects. Only when the bundle carries docs-content/.
 */
function docsMovedLinks() {
  return {
    name: 'opentodo:docs-moved-links',
    hooks: {
      'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => {
        if (!docsAsContent) return;
        const { readDocsContent, rewriteBody } = await import('./scripts/lib/docs-content.mjs');
        const content = readDocsContent(bundle.dir);
        if (!content) return;
        const root = new URL(dir).pathname;
        /** @type {(d: string) => string[]} */
        const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
        for (const file of walk(root)) {
          const html = fs.readFileSync(file, 'utf8');
          const out = rewriteBody(html, content.developer);
          if (out !== html) fs.writeFileSync(file, out);
        }
      },
    },
  };
}

/**
 * Links from a translated page to a page that exists only in English say so (site-hubs, structure
 * check "languages"): after the build, every <a href="/..."> in a translated page whose target has
 * no version in that language gets hreflang="en", unless it already names a language. One rule for
 * every component, from the one list of translated pages (src/i18n/index.mjs).
 */
function hreflangLinks() {
  return {
    name: 'opentodo:hreflang',
    hooks: {
      'astro:build:done': async (/** @type {{ dir: URL }} */ { dir }) => {
        const { hreflangOf, LANGS } = await import('./src/i18n/index.mjs');
        const root = new URL(dir).pathname;
        for (const lang of Object.keys(LANGS).filter((l) => l !== 'en')) {
          const base = path.join(root, lang);
          if (!fs.existsSync(base)) continue;
          /** @type {(d: string) => string[]} */
          const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
          for (const file of walk(base)) {
            const html = fs.readFileSync(file, 'utf8');
            const out = html.replace(/<a\b([^>]*?)\shref="(\/[^"]*)"([^>]*)>/g, (tag, before, href, after) => {
              if (/\shreflang=/.test(tag) || hreflangOf(href, lang) !== 'en') return tag;
              return `<a${before} href="${href}" hreflang="en"${after}>`;
            });
            if (out !== html) fs.writeFileSync(file, out);
          }
        }
      },
    },
  };
}

/**
 * The site's mark comes from the bundle (brand-from-bundle D1): the favicon is the
 * bundle's brand/mark-colour.svg byte for byte and the touch icon a 180 px render of
 * it, written to dist/assets/ after the build and served from the bundle in dev. The
 * whole brand/ folder is copied to dist/brand/ for the press kit's downloads (press-kit D1).
 */
/** @returns {import('astro').AstroIntegration} */
function bundleBrand() {
  const { favicon, touchSvg } = brandIcons(bundle.dir);
  const brandDir = path.join(bundle.dir, 'brand');
  /** Rendered once, on first use. @type {Promise<Buffer> | undefined} */
  let touchPng;
  const touch = () => (touchPng ??= touchIconPng(touchSvg));
  return {
    name: 'opentodo:bundle-brand',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((/** @type {import('node:http').IncomingMessage} */ req, /** @type {import('node:http').ServerResponse} */ res, /** @type {(err?: unknown) => void} */ next) => {
          const url = decodeURIComponent((req.url ?? '').split('?')[0]);
          if (url === '/assets/favicon.svg') { res.setHeader('Content-Type', MIME['.svg']); res.end(favicon); return; }
          // The press kit's downloads: the bundle's brand/ folder at /brand/ (press-kit D1).
          if (url.startsWith('/brand/')) {
            const file = path.join(brandDir, url.slice('/brand/'.length));
            if (!file.startsWith(brandDir + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next();
            res.setHeader('Content-Type', MIME[path.extname(file)] ?? 'application/octet-stream');
            fs.createReadStream(file).pipe(res);
            return;
          }
          if (url !== '/assets/apple-touch-icon.png') return next();
          touch().then((png) => { res.setHeader('Content-Type', MIME['.png']); res.end(png); }, next);
        });
      },
      'astro:build:done': async ({ dir }) => {
        const out = path.join(new URL(dir).pathname, 'assets');
        if (fs.existsSync(path.join(out, 'favicon.svg'))) throw new Error('dist/assets/favicon.svg already exists: the mark comes from the bundle, remove the copy in public/');
        fs.mkdirSync(out, { recursive: true });
        fs.writeFileSync(path.join(out, 'favicon.svg'), favicon);
        fs.writeFileSync(path.join(out, 'apple-touch-icon.png'), await touch());
        const brandOut = path.join(new URL(dir).pathname, 'brand');
        if (fs.existsSync(brandOut)) throw new Error('dist/brand/ already exists: it belongs to the bundle, no page or file may live under /brand/');
        fs.cpSync(brandDir, brandOut, { recursive: true });
      },
    },
  };
}

/**
 * Social preview cards (website-seo D2): after the build, one PNG per page from
 * its title and description, rendered by scripts/og.mjs in its own process so the
 * bundled Inter files are picked up by fontconfig on every machine.
 */
/** @returns {import('astro').AstroIntegration} */
function socialCards() {
  return {
    name: 'opentodo:social-cards',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = new URL(dir).pathname;
        const r = spawnSync(process.execPath, [path.join(process.cwd(), 'scripts/og.mjs'), out], { stdio: 'inherit' });
        if (r.status !== 0) throw new Error('social cards: scripts/og.mjs failed');
      },
    },
  };
}

/** The docs come from the bundle, outside Astro's routes, so the sitemap lists them explicitly (website-seo D1). */
function docsUrls() {
  const docs = path.join(bundle.dir, 'docs');
  /** @type {string[]} */
  const out = [];
  /** @param {string} d @param {string} rel */
  const walk = (d, rel) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) walk(path.join(d, e.name), `${rel}${e.name}/`);
      else if (e.name === 'index.html') out.push(`https://open-todo.app/docs/${rel}`);
    }
  };
  if (!docsAsContent && fs.existsSync(docs)) walk(docs, '');
  return out.sort();
}

export default defineConfig({
  site: 'https://open-todo.app',
  output: 'static',
  // The site is English; the home page also exists in the other languages (website-languages D1).
  i18n: { defaultLocale: 'en', locales: ['en', 'de', 'fr', 'it', 'es', 'pt', 'zh', 'nl'], routing: { prefixDefaultLocale: false } },
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    bundleDocs(),
    bundleBrand(),
    docsMovedLinks(),
    hreflangLinks(),
    // Preview builds are noindex, so they get no sitemap entries beyond the structure.
    sitemap({
      customPages: docsUrls(),
      // Lessons of a path that is not complete yet carry noindex and stay out (academy D8);
      // the clips are listed in their own video sitemap.
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404.html') && !academyHidden().has(new URL(page).pathname),
      customSitemaps: ['https://open-todo.app/sitemap-video.xml'],
      i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de', fr: 'fr', it: 'it', es: 'es', pt: 'pt', zh: 'zh-Hans', nl: 'nl' } },
    }),
    socialCards(),
  ],
  // Pictures in posts and articles come in several widths, so a phone does not download the
  // 2560 px capture (site-polish D6). Components that build their own <picture> are unaffected.
  image: { layout: 'constrained', breakpoints: [640, 960, 1280, 1920, 2560] },
  // Code in posts is highlighted at build time (website-blog D4): inline colours for
  // both themes, switched by the visitor's colour-scheme preference in site.css.
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false } },
  vite: {
    resolve: {
      alias: {
        '@bundle': bundle.dir,
        // ScreenshotFrame globs this alias, not `@bundle/shots`. Vite 8 splits an
        // alias glob where the pattern and the path share a suffix; `@bundle` and
        // `.bundle` share `bundle`, so the leftover `/.` is normalised away and the
        // search path becomes `…Websitebundle/shots/`. `@shot` stops on the `/`.
        '@shot': path.join(bundle.dir, 'shots'),
      },
    },
    server: { fs: { allow: ['.', bundle.dir] } },
  },
});
