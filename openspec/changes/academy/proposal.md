## Why

"Learn" becomes the **OpenTodo Academy**. Today `/learn/` is a catalogue of about 60 entries in five types. It answers "what is there?", but not "where do I start?" or "what else could I do with it?". The Academy has five jobs:

1. Help a new person take their first steps.
2. Keep the people who already use OpenTodo.
3. Turn an everyday user into a power user.
4. Give people ideas they had not thought of.
5. Show the features that are easy to miss.

Two sites set the pattern:
- **Zapier's Academy:** numbered stages on one map. Each course shows its length, who it is for and what you will learn, says where to start instead if you already know the basics, and ends with "Next on the path".
- **Todoist's resources:** "Try this if…" openings, recipes that pair a filter query with what it shows, template cards labelled with their layout, and links that run from a method to a template and back.

The Academy takes those patterns. It leaves out what makes them heavy: four separate hubs, an upgrade or newsletter box on every page, accounts and certificates, and screenshots from three versions ago.

It is also the site's best chance at search traffic from people with a concrete problem ("recurring chores shared list", "plant watering reminder"). That only works if each problem has exactly one page. Today the same topic can have a how-to, an "In practice" post and a guide, which compete with each other in search. This change sorts that out.

## What Changes

- **One map, four stages** (design D1, D3):
  1. **Get started**
  2. **Your life or your work**: two tracks, *Home and family* and *Work and projects*
  3. **Go further**
  4. **Work with an assistant**

  Each stage is a path of 5 or 6 lessons. Each lesson starts from a need in the reader's words and ends with what you have when you are done. Together that is 29 lessons, about 4 hours.
- **Ideas** (design D4): one-screen recipes, "Use OpenTodo for…", each with a trigger line, at most three steps, the result in a picture, and the line to type, the query or the template to start from. 15 ideas ship with this change, and more follow as ordinary content.
- **Video and screenshots in every lesson, made by the recorder** (design D6, D7):
  - Every lesson has at least one short clip of the real app with English captions. Every idea and every lesson has light and dark screenshots.
  - Everything is recorded by a script against the pinned release, with a fixed clock and seeded example data, so the agent that writes a lesson also produces its media.
  - Captions are written from the same scene steps that drive the recording, as a WebVTT track and as a transcript under the clip.
  - A release bump cannot merge until the media has been recorded again against that release.
- **Built for search** (design D8):
  - Every lesson and idea targets one search phrase, declared in its front matter and checked to be unique across the Academy, the how-tos and the guides.
  - Each page has its own search title and description, structured data (Article, BreadcrumbList, VideoObject for each clip, ItemList for paths), a video sitemap, transcripts as page text, and two-way internal links with the how-tos, templates and docs.
  - Nothing thin is published: a path page goes live only with all its lessons, and there are no "coming soon" pages.
- **Content reorganised to remove overlap** (design D2):
  - The four "OpenTodo in practice" posts are folded into the lessons that teach the same thing, and their addresses redirect there. The series stops, because the Academy continues it.
  - The Learn library moves to `/academy/library/`.
  - "Something is wrong" moves to the Academy's home.
  - How-tos, method guides, toolkit pieces, switch guides and templates stay where they are with their addresses. A lesson links them instead of copying their steps.
- **A path in the app:** each path downloads as a template file. In OpenTodo it becomes a project with one task per lesson, so the app is where a person keeps track of their progress (design D5).
- **Navigation:** "Learn" becomes "Academy" in the header, the footer, the phone menu and the 404 page.
- **English only.** The German pages keep linking the English Academy, as they link Learn today.

## Out of scope

- Translations.
- Accounts, badges, points, streaks, quizzes, certificates, comments, and progress kept on the site. Progress lives in the path's project in the app (D5).
- A narrated soundtrack. Clips have no audio, and the captions carry the words.
- Any change to the app repository. The docs header's "Learn" link (from the app's docs build) is renamed in a follow-up change there. Until then, `/learn/` redirects.
- New how-tos, guides or templates beyond what a lesson or idea needs. If a lesson needs a fact that no docs page states, the lesson does not state it.
- A "What's new in <version>" lesson per release. Release posts and the changelog page already cover it. Ideas that rely on a feature new in the pinned release are marked "New in <version>" instead.
- A "Run your own server" path. The toolkit pieces cover it, and it is the natural next path.

## Pages and sections affected

- **New:**
  - `/academy/`
  - `/academy/<path>/` and `/academy/<path>/<lesson>/`
  - `/academy/<path>.json`
  - `/academy/ideas/`, `/academy/ideas/topic/<topic>/` and `/academy/ideas/<idea>/`
  - `/sitemap-video.xml`
- **Moved:** `/learn/…` → `/academy/library/…`.
- **Folded into lessons:** the four "In practice" posts and `/blog/series/in-practice/`.
- **Changed:**
  - The header, the footer, the phone menu and the 404 page.
  - `/search.json`, which gains lessons and ideas.
  - The facts column of how-tos, guides and toolkit pieces, which lists the lessons and ideas that use them.
  - The breadcrumbs of library articles.
  - `/sitemap-index.xml`.

## ROADMAP / BACKLOG

This change replaces the earlier `academy` draft of 20 November, which had three parallel paths and no ideas, SEO rules or captions requirement. It also replaces the "In practice" entries in `content/BACKLOG.md`: new "In practice" topics become lessons or ideas.

## Capabilities

### New Capabilities
- `website-academy`: the map, paths, lessons, ideas, the path template file, generated media with captions, and the Academy's search rules.

### Modified Capabilities
- `website-content`: Content navigation, Learn library, Methods catalogue, Topic pages, Article layout, Catalog search (the library moves into the Academy, and articles list the lessons that use them).
- `website-help`: How-to collection (the index address).
- `website-community`: Where to ask a question ("Something is wrong" moves to `/academy/`).
- `marketing-website`: Five-destination navigation (Academy instead of Learn).
- `website-platform`: Shared layout and navigation, Moved pages keep their addresses, Structured data, Sitemap and robots.

## Impact

- **Content:**
  - New collections `academy` (paths and lessons) and `ideas`, with schemas in `src/content/schemas.mjs`.
  - Four blog folders removed after their text is merged into lessons.
- **Pages:** `src/pages/academy/…`, with the library pages moved from `src/pages/learn/`.
- **Scripts:**
  - `scripts/record-post.mjs` is split into `scripts/lib/recorder.mjs` plus the entry points `record-post.mjs` and `record-academy.mjs`. The recorder gains a fixed clock, a visible pointer and keystroke overlay, caption cues and WebVTT output, and a media manifest.
  - New `scripts/checks/search-intent.mjs` (unique search phrases).
  - New `scripts/test/academy-media.test.mjs` (budgets, release, captions).
- **Server configuration:** redirects in `nginx.conf` for `/learn/…`, the four posts and the series page.
- **New build dependency:** none. Recording needs ffmpeg and Playwright, which the post recorder already uses, and the build does not need either.
- **Size and time:**
  - A lesson page stays at most 350 KB at 360 px before its clip is played. A clip is loaded only when played.
  - All Academy media in the repository stays at most 60 MB.
  - Build time grows by the image variants of about 90 screenshot pairs. The first pull request measures it and states the number (D7).
