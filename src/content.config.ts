import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { docExists, releases } from './lib/bundle';
import authors from './content/authors.json';
import series from './content/series.json';
import { academyPathSchema, articleSchema, blogSchema, blogSlugProblem, howtoSchema, ideaSchema, lessonSchema, switchSchema, templateSchema } from './content/schemas.mjs';

const md = (base: string) => glob({ pattern: '**/[^_]*.md', base: `./src/content/${base}` });

// One folder per post (website-blog D1): src/content/blog/<slug>/index.md, images beside it.
const blogLoader = glob({
  pattern: '*/index.md',
  base: './src/content/blog',
  generateId: ({ entry }) => {
    const slug = entry.split('/')[0];
    const problem = blogSlugProblem(slug);
    if (problem) throw new Error(problem);
    return slug;
  },
});
const releaseExists = (v: string) => releases.some((r) => r.version === v);
// A key of src/content/authors.json; checked here so a typo fails the build (Astro's reference() only logs).
const authorKey = z.string().refine((k) => k in authors, { error: (iss) => `"author" ${iss.input} is not in src/content/authors.json` });

export const collections = {
  templates: defineCollection({ loader: md('templates'), schema: templateSchema({ docExists }) }),
  guides: defineCollection({ loader: md('guides'), schema: articleSchema({ docExists, needsQuery: true }) }),
  toolkit: defineCollection({ loader: md('toolkit'), schema: articleSchema({ docExists }) }),
  howto: defineCollection({ loader: md('howto'), schema: howtoSchema({ docExists }) }),
  switch: defineCollection({ loader: md('switch'), schema: switchSchema({ docExists }) }),
  // The Academy (academy D3): paths in academy/paths/, lessons in academy/<path>/<lesson>.md with the
  // id "<path>/<lesson>". The recorder's *.media.json manifests beside them are not entries.
  academyPaths: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/academy/paths' }), schema: academyPathSchema() }),
  lessons: defineCollection({
    loader: glob({ pattern: ['*/[^_]*.md', '!paths/**'], base: './src/content/academy', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
    schema: lessonSchema({ docExists }),
  }),
  ideas: defineCollection({ loader: md('ideas'), schema: ideaSchema({ docExists }) }),
  authors: defineCollection({
    loader: file('src/content/authors.json'),
    // url is optional: a community author may give only a name (blog-community-stories).
    schema: z.object({ name: z.string().min(1), bio: z.string().min(1), url: z.url().optional() }),
  }),
  blog: defineCollection({
    loader: blogLoader,
    schema: ({ image }) => blogSchema({ releaseExists, seriesIds: Object.keys(series), image, author: authorKey }),
  }),
};
