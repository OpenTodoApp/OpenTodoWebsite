## 0. Before building

- [x] 0.1 The owner approves the proposal, the map (D1), the merges (D2), the lesson list (D3), the first 15 ideas (D4) and the sample lesson (D9). Check: a "yes" on the board task, with any changes to the lists.
- [x] 0.2 Confirm the pinned release can be recorded with an assistant model in CI, or agree that the assistant lessons are recorded locally (D7). Check: the decision written on the board task.
  - Approved by the owner on 2 December 2026 ("approve automatically"). Decision for 0.2: the assistant lessons are recorded on a local server of the pinned release unless CI has a model; the release check applies either way.

## 1. Structure (pull request 1)

- [x] 1.1 Move `src/pages/learn/` to `src/pages/academy/library/`, retitle it "Library", and change the breadcrumbs of library articles to "Academy / Library / <type>". Check: `npm run build`, then `grep -r 'href="/learn/' dist` finds nothing and `npm run check:links` passes.
- [x] 1.2 Rename "Learn" to "Academy" in the site constants (header, phone menu, footer group, 404 page), and mark it current under `/academy/`. Check: `npm run test:browser` at 1280 px and 360 px without JavaScript shows "Academy" in the header and the menu, marked current on `/academy/library/`.
- [x] 1.3 `/academy/` with the search box, the library section and "Something is wrong" (no map yet). Check: the browser test opens it at 360 px without JavaScript, every link works, and axe passes in light and dark.
- [x] 1.4 Redirects in `nginx.conf`: `/learn/…` to the Academy, and every existing rule that targets `/learn/` rewritten to its final address, each with an `# e.g.` sample. Teach `scripts/checks/redirects.mjs` to fail on a chain. Check: `npm run check:redirects` passes, and a new unit test with a redirect to a redirect fails.
- [x] 1.5 Add `query` to the how-to and guide schemas, fill it on every existing how-to and guide, and add `scripts/checks/search-intent.mjs` to `npm run check`. Check: `npm run check` passes, and a fixture with two equal queries fails naming both files.
- [x] 1.6 Catalog search covers the Academy home and the library, with the new kinds, and the index limit is raised to 150 KB. Check: the browser test types "repeat" on `/academy/` and sees how-tos and docs; `npm run check:dist` reports the index size.

## 2. Recorder and media (pull request 2)

- [x] 2.1 Split `scripts/record-post.mjs` into `scripts/lib/recorder.mjs` and the two entry points `record-post.mjs` and `record-academy.mjs`, with `npm run academy:record`. Check: `node scripts/record-post.mjs chores-that-come-back` against 1.13.3 writes the same files as before, within their budgets.
- [x] 2.2 Fixed clock, locale and example people, plus the release check against `bundle.json`, and a fresh Docker server per entry when `OPENTODO_URL` is not set. Check: recording the same scene twice gives identical screenshots, and a server of another version makes the recorder exit with both versions named.
- [x] 2.3 The recording-only overlay (pointer, click ripple, keys pressed) and the typing pace. Check: a frame from the chores clip shows the pointer and "Shift + S"; `grep` finds no overlay code under `src/` or `dist/`.
- [x] 2.4 Caption cues from `clip.step()`, the `.en.vtt` writer with the 2 × 42 characters and 1.2 s rules, and the transcript text in the media manifest. Check: a unit test turns a three-step fixture into the expected WebVTT, and a 110-character step fails naming it.
- [x] 2.5 (moved to pull request 3, where the first lesson uses them) Components `Clip`, `Shot` and `Diagram` for MDX lessons: the video with track, poster, figure caption and transcript `<details>`, and the light/dark picture with alt from the manifest. Check: the browser test plays a clip without JavaScript and finds a `track[kind=captions][default]`, and opens the transcript.
- [x] 2.6 `scripts/test/academy-media.test.mjs`: the budgets of D7, the release against `bundle.json`, alt text on every screenshot, no autoplay, poster and captions on every clip. Check: it passes on recorded media, and fails naming the file on a fixture clip of 2 MB and on a manifest with another release.
- [x] 2.7 (moved to pull request 3, where the first clip is published) VideoObject JSON-LD and `/sitemap-video.xml` in the sitemap index, leaving out `noindex` pages. Check: a build with one published fixture lesson lists its clip with its duration in seconds; `npm run check:dist` validates the XML.

## 3. Get started (pull request 3)

- [x] 3.1 The `academy` collection and schema (paths and lessons: `need`, `query`, `seoTitle`, `description`, `minutes`, `sources`, `reuses`, `merges`, `datePublished`, `lastReviewed`, `order`), with build errors for a missing `reuses` slug, a path naming a missing lesson, and a path with the wrong number of lessons. Check: new cases in `scripts/test/schemas.test.mjs` pass.
- [x] 3.2 Path page, lesson page and the map on `/academy/`, showing only complete paths, with `noindex` and sitemap exclusion for lessons of incomplete paths. Check: the browser test covers one of each at 360 px without JavaScript with axe in light and dark, and a fixture path with one lesson missing has no page and no sitemap entry.
- [x] 3.3 Content check rules for lessons: claims linked to docs of the pinned bundle, 300 to 700 words, no three consecutive steps copied from a how-to, and `lastReviewed` within 180 days. Check: fixtures for each rule fail naming the lesson.
- [x] 3.4 Write the six Get started lessons and their scene files, merging In practice parts 1 and 3 (text, media and publish date), with the posts' 301s. Check: `npm run academy:record get-started --all` against 1.13.3 passes, `npm run check` passes, and `curl -I` on `/blog/a-today-that-stops/` in the Docker image answers 301 to `/academy/get-started/a-today-you-can-finish/`.
- [x] 3.5 `/academy/get-started.json`, built with `templateExport`. Check: `OPENTODO_URL=… npm run templates:check` imports it into 1.13.3, and the preview has six tasks in order.
- [x] 3.6 The facts column of how-tos, guides and toolkit pieces lists the lessons that reuse them. Check: the built how-to "Sign in and add your first task" links lesson 1.
- [x] 3.7 First-load weight at 360 px for every lesson. Check: the browser test reports each lesson at most 350 KB, and the pull request states the numbers and the build time before and after.

- [ ] 3.8 Some screenshots differ slightly between two recordings of the same release (Today, the start guide, the reminder in the corner), so the scenario "Same release, same pictures" holds for most but not all scenes. Find the moving part (relative times, animations) and settle it in the scenes. Check: two runs of `npm run academy:record -- get-started` report "no file changed" for every screenshot.

## 4. Ideas (pull request 4)

- [x] 4.1 The `ideas` collection and schema (`trigger`, `query`, `seoTitle`, `description`, `topic`, `sources`, `startFrom`, `lastReviewed`), the topic list, and the 250-word limit. Check: schema tests for an unknown topic and a long body fail naming the idea.
- [x] 4.2 `/academy/ideas/`, the topic pages, the idea page with the "New in <version>" label from the features data, and six ideas on the Academy home. Check: the browser test chooses Work at 360 px without JavaScript and sees only Work ideas; a fixture feature first released in the pinned version shows the label.
- [x] 4.3 Write the 15 ideas of D4 and record their screenshots, dropping any whose docs page does not support it. Check: `npm run academy:record ideas --all` and `npm run check` pass, and the pull request lists any idea dropped and why.

## 5. Home and family, then Work and projects (pull requests 5 and 6)

- [x] 5.1 Home and family: six lessons with scenes, merging In practice part 6 (its scene moves to `scripts/academy/home-and-family/recurring-chores.mjs`), the path file and the post's 301 (the series page stays until 7.1 merges its last part). Check: as 3.4 and 3.5 for this path, and `curl -I /blog/chores-that-come-back/` answers 301 to the lesson.
- [x] 5.2 Work and projects: six lessons with scenes and the path file. Check: as 3.4 and 3.5, and the search-intent check passes with the weekly review guide and lesson both present.

## 6. Go further (pull request 7)

- [x] 6.1 Six lessons with scenes and the path file. The "Try it here" links to the filter and quick-add playgrounds go where D3 says. Check: as 3.4 and 3.5, and the browser test follows "Try it here" on the filters lesson to `/playground/`.

## 7. Work with an assistant (pull request 8)

- [x] 7.1 Five lessons with scenes, merging In practice part 14, the path file, and the "needs a model" line on the path page. Recording follows the decision of 0.2. Check: as 3.4 and 3.5, and `/blog/series/in-practice/` now redirects to `/academy/` with no series page built.

## 8. Last

- [x] 8.1 Replace the "In practice" items in `content/BACKLOG.md` with lessons or ideas, and add one line to `content/VOICE.md` on lessons and ideas (the need in the reader's words, outcome titles, no copied how-to steps). Check: the diff in the last pull request.
- [x] 8.2 Open the follow-up in the app repository to rename the docs header's "Learn" link to "Academy". Check: the issue link on the board task.
  - https://github.com/OpenTodoApp/OpenTodo/issues/2457
- [x] 8.3 Every website check: `npm run check`, `npm test`, `npm run build`, `npm run check:dist`, `npm run test:browser:full`, and `openspec validate --all --strict`. Check: all green on the last pull request.
- [x] 8.4 The owner reviews each path's preview before it merges. Check: the approval on each pull request. Done 2026-12-04: every path's pull request (#179–#184) was merged by the owner after its preview.
