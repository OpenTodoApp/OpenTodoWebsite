// Record a blog post's pictures (blog-video): screenshots and at most one short video, from a
// real OpenTodo server of the pinned release with an example account, never from a mock-up.
//
//   OPENTODO_URL=http://127.0.0.1:8080 node scripts/record-post.mjs <slug>
//
// Start the pinned release on a fresh data folder first, for example:
//   docker run --rm -p 8080:8080 ghcr.io/opentodoapp/opentodo:<version>
// The post's scenes are scripts/posts/<slug>.mjs: `seed(api)` creates the example data through
// the REST API and `scenes({ shot, video, page })` takes the pictures. Files are written next to
// the post: screenshots as WebP in src/content/blog/<slug>/, the video as MP4 (H.264, which every
// browser plays) with a JPEG poster in public/media/blog/<slug>/, embedded with <video> in a <figure>.
// The recorder itself is scripts/lib/recorder.mjs, shared with the Academy (academy D6).
import path from 'node:path';
import { createRecorder } from './lib/recorder.mjs';

const slug = process.argv[2];
if (!slug) throw new Error('usage: node scripts/record-post.mjs <slug>');
const recorder = await createRecorder({
  base: process.env.OPENTODO_URL ?? 'http://127.0.0.1:8080',
  images: path.resolve('src/content/blog', slug),
  // Astro processes a post's images, not its videos: those are served as they are.
  media: path.resolve('public/media/blog', slug),
});
console.log(`recording ${slug} against OpenTodo ${recorder.version}`);
try {
  await recorder.record(await import(path.resolve('scripts/posts', `${slug}.mjs`)));
} finally {
  await recorder.close();
}
