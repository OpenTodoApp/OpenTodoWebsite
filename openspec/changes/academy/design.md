# Design: academy

## D1. The map and its addresses

### The Academy home, `/academy/`

From top to bottom:

1. **Heading and search.** "OpenTodo Academy" with one line under it ("Learn OpenTodo one need at a time, in the real app."), then the catalog search box (website-content "Catalog search"), which now also finds lessons and ideas.
2. **The map.** The four stages as numbered rows, in order. Each row shows:
   - the number;
   - the path's title (an outcome, not a feature);
   - one line;
   - lessons and minutes.

   Stage 2 holds two paths side by side (one under the other below 640 px), headed "Pick the one that fits, or do both".

   | Stage | Path | Slug | Lessons |
   | --- | --- | --- | --- |
   | 1 | Get started | `get-started` | 6 |
   | 2 | Run the household from one list | `home-and-family` | 6 |
   | 2 | Keep work under control | `work-and-projects` | 6 |
   | 3 | Go further | `go-further` | 6 |
   | 4 | Work with an assistant | `assistant` | 5 |

3. **Ideas.** Six ideas as cards (picture, title, trigger line) and "All ideas", which links `/academy/ideas/`.
4. **Library.** The five library types with their counts (Setup, Switch, Methods, How-tos, Templates), each linking its library page, plus "Not sure which method? Take the quiz", which links the existing method quiz.
5. **Something is wrong.** The "Fix it" how-tos, the Discord link and button, and the issue tracker. This is the section `/learn/` has today, moved unchanged (website-community).

There is no question as the heading, no hero image and no second call to action. The page ends with the content navigation's one next step (Try the demo).

### Addresses

| Address | What it shows |
| --- | --- |
| `/academy/` | The home above |
| `/academy/<path>/` | A path page (D3) |
| `/academy/<path>/<lesson>/` | A lesson (D3) |
| `/academy/<path>.json` | The path as a template file (D5) |
| `/academy/ideas/` | All ideas, grouped by topic, with topic links as static filters |
| `/academy/ideas/topic/<topic>/` | The ideas of one topic |
| `/academy/ideas/<idea>/` | One idea (D4) |
| `/academy/library/`, `/academy/library/<type>/`, `/academy/library/topic/<slug>/` | Today's `/learn/` pages, retitled "Library" and with the breadcrumb "Academy / Library" |

- **Slugs:**
  - A lesson slug is built from its search phrase, short and without stop words (`recurring-chores`, not `chores-that-come-back-on-their-own`).
  - An idea slug is the same kind of phrase (`plant-watering-reminders`).
  - Slugs never change once published. A rename needs a redirect, which the redirect check enforces.
- **Navigation:** "Learn" becomes "Academy" in the header, the phone menu, the footer group and the 404 page. The header link goes to `/academy/`.

## D2. What moves, what stays, what merges

The rule: **one page per need.**
- A **lesson** teaches an outcome that combines features, in context.
- A **how-to** is one task in numbered steps, or one fix. It is the page a person lands on with a precise question.
- A **method guide** explains a way of working.
- A **toolkit piece** is for the person who runs the server.
- A **template** is a file to import.
- An **idea** is a use the reader had not thought of.

When two pages answer the same need, one of them goes.

| Today | Decision | Why |
| --- | --- | --- |
| "In practice" part 1, *Write it the way you'd say it* (`/blog/write-it-the-way-you-say-it/`) | Merged into Get started 2; 301 to it | Same need, same feature, same example |
| "In practice" part 3, *A Today that stops* | Merged into Get started 3; 301 | Same |
| "In practice" part 6, *Chores that come back on their own* | Merged into Home and family 2; 301 | Same; its clip and screenshots move with it |
| "In practice" part 14, *An assistant that asks first* | Merged into Assistant 3; 301 | Same |
| `/blog/series/in-practice/` | 301 to `/academy/` | The series ends; the Academy carries it on |
| `/learn/` and its type and topic pages | Moved to `/academy/library/…`; 301 | Renamed, same content |
| How-tos (24) | Stay at `/how-to/<slug>/` | One task each; lessons link them and do not copy their steps |
| Method guides (10) and the quiz | Stay | A way of working is not a lesson; Work lessons link them |
| Toolkit (6) | Stay | For whoever runs the server; Home 1 and Work 5 link the household and small-team pieces for that part |
| Switch guides, templates | Stay | Different need; ideas and lessons link templates |
| `/start/` | Stays | The ways in (demo, join, run your own); Get started 1 links it for someone without an account |
| Quick-add and filter playgrounds | Stay | Lessons link them as "Try it here" where they fit |

- **No copied steps:** when a lesson step is the same as a how-to, the lesson says it in one sentence and links the how-to. The content check reports a lesson that has three or more consecutive steps also found in a how-to.
- **Search phrases:** every lesson, idea, how-to and guide declares the one phrase it is written for (`query`). No two pages may share a phrase (D8).
- **Merged posts:**
  - Their text and media become the lesson's.
  - The posts' publish dates are kept as the lesson's `datePublished`.
  - The blog keeps the release posts and the essays. A post written later about a way of working becomes a lesson or an idea, and the BACKLOG says so.

## D3. Paths and lessons

### A path page, `/academy/<path>/`

In this order:
- breadcrumb and stage ("Academy · Stage 2");
- title;
- a "Who it's for" line;
- **What you'll learn**: 4 or 5 points, each an outcome;
- the total minutes;
- **Already doing this?**: one line that links the next stage, so nobody repeats the basics;
- the lessons in order: number, title, need, minutes;
- **Open this path in OpenTodo** (D5);
- **Next on the map**: the next stage.

At 360 px the lessons are a single column, and everything reads without JavaScript.

### A lesson page, `/academy/<path>/<lesson>/`

In this order:
1. Breadcrumb and position: "Academy / Home and family · Lesson 2 of 6".
2. The title is the outcome ("Chores that come back on their own"). Under it, the need in one or two sentences in the reader's words, as a "Try this if…" line.
3. **Watch it:** the lesson's clip with its caption track, poster and figure caption. Under the clip, a closed "Transcript" disclosure with the caption text, which opens without JavaScript.
4. **What you need:** at most three lines.
5. **Steps:** numbered. Each step ends with its docs link, as the how-tos do. A step that is a how-to is one sentence linking it. Where a playground fits, a "Try it here" link follows the step.
6. **Pictures:** one or two light/dark screenshot pairs, or a diagram where the idea is a rule rather than a screen.
7. **Good to know:** two to four points, each with its docs link.
8. **Next level:** one thing to try once this works, linking the lesson, idea or docs page that covers it. This is how a person moves towards power use without a separate course.
9. **Take it further:** the reused how-to, guide, template and idea, named by type.
10. **Next:** the next lesson, and "Back to the path".

- **Length:** 300 to 700 words, and 5 to 10 minutes to do.
- **Facts column:** sections, minutes, review date, "Recorded on OpenTodo <version>", and the docs pages the lesson relies on, by their bundle titles.
- **At phone width:** the facts follow the content, and the clip fills the column width.
- **Without JavaScript:** everything reads and the clip plays with native controls. Only the search box is missing.

### The lessons

Each line gives: slug, title, the need, the search phrase (`query`), and what it reuses. Docs are pages of the 1.13.3 bundle. The search phrases are first drafts; task 2.1 checks them for uniqueness and the writer may sharpen them.

**1. Get started** (`get-started`, 6 lessons, about 40 minutes). For someone who has just signed in, or is trying the demo.
1. `first-tasks`, *Get it out of your head*: "I keep a list in my head and it keeps me awake." Query: "start a to-do list". Reuses: how-to *Sign in and add your first task*; `/start/`. Docs: getting-started, your-first-task.
2. `quick-add`, *Say it in one line*: "Typing a date, a project and a label takes longer than the task." Query: "add tasks with natural language". Merges: In practice part 1. Reuses: how-to *Add a task with everything in one line*; the quick-add playground. Docs: quick-add.
3. `a-today-you-can-finish`, *A today you can finish*: "My Today list has fourteen things and I stop reading it." Query: "limit today's tasks". Merges: In practice part 3. Reuses: how-to *Plan your day*. Docs: today-limit, today-and-upcoming.
4. `reminders`, *Don't miss the ones that matter*: "I forgot the dentist again." Query: "task reminders". Reuses: how-to *Set a reminder*. Docs: reminders, default-reminders.
5. `on-your-phone`, *On your phone too*: "The list is on my laptop, and I'm in the shop." Query: "to-do list on phone and computer". Reuses: how-tos *Install on your phone* and *Reminders on your phone*; `/install/`. Docs: install-app, push-notifications. Phone screenshots (390 × 844).
6. `find-anything`, *Find anything again*: "I know I wrote it down somewhere." Query: "find a task". Reuses: how-tos *Save a filter as a view*, *Find a missing task* and *Restore from the trash*. Docs: search, saved-views, trash-and-history.

**2a. Run the household from one list** (`home-and-family`, 6 lessons, about 45 minutes). For a household that shares a server, or wants to.
1. `shared-household-list`, *One list for the whole household*: "We each have our own list, and the same job ends up on both." Query: "shared family to-do list". Reuses: toolkit *Household*; how-tos *Share a project* and *Invite someone with a link*. Docs: sharing, invite-people.
2. `recurring-chores`, *Chores that come back on their own* (written in full in D9): "The bins go out every Tuesday, and every Tuesday someone asks." Query: "recurring chores list". Merges: In practice part 6. Reuses: how-to *Make a task repeat*; template *Household chores*. Docs: recurring-and-reminders, repeat-rules.
3. `shopping-list`, *A shopping list you never write again*: "Every week I type milk, bread and eggs." Query: "reusable shopping list". Reuses: template *Meal planning*. Docs: reusable-lists, reusable-list-aisles.
4. `whose-turn`, *Whose turn is it*: "The dishwasher is always mine." Query: "chore rotation". Reuses: template *Household chores*. Docs: roles-and-assignments, take-turns.
5. `home-maintenance`, *The house looks after itself*: "The boiler service was due in March. It is October." Query: "home maintenance schedule". Reuses: template *Home maintenance*. Docs: recurrence, reminders.
6. `family-project`, *A big family project*: "We're moving in eight weeks, and nobody knows what comes first." Query: "moving house checklist". Reuses: templates *Moving house*; how-to *Turn a project into a board*. Docs: sections-and-boards, templates.

**2b. Keep work under control** (`work-and-projects`, 6 lessons, about 50 minutes). For someone who uses OpenTodo for their job, alone or in a small team.
1. `inbox`, *One place for everything that comes in*: "Ideas arrive by email, in meetings and in the shower." Query: "task inbox". Reuses: guides *Inbox zero for tasks* and *Getting Things Done*; template *GTD setup*. Docs: capture, process-the-inbox, email.
2. `project-at-a-glance`, *A project you can see at a glance*: "The launch is a list of forty lines." Query: "project board with sections". Reuses: how-to *Turn a project into a board*; guide *Kanban*; template *Product launch*. Docs: sections-and-boards, project-flows.
3. `what-first`, *What first*: "Everything is urgent." Query: "prioritise tasks". Reuses: guides *Eisenhower matrix* and *Eat the frog*. Docs: priorities, urgency-order, filters.
4. `time-for-the-work`, *Give the work a place in the day*: "I had a free afternoon and did nothing on the report." Query: "time blocking tasks". Reuses: guides *Time blocking* and *Pomodoro*. Docs: time-blocking, place-tasks-on-the-calendar, focus.
5. `small-team`, *Work with a small team*: "We track tasks in a chat thread." Query: "small team task manager". Reuses: toolkit *Small team*; how-tos *Share a project* and *Invite people to your server*. Docs: sharing, roles-and-assignments, comments-and-activity.
6. `weekly-review`, *Look back once a week*: "Friday comes and I can't say what I did." Query: "weekly review". Reuses: guide *Weekly review*; template *Weekly review*. Docs: review-and-statistics, review-intervals.

   This lesson and the guide *How to do a weekly review* are close. The guide keeps the method ("weekly review method", the GTD framing), and the lesson keeps doing it in OpenTodo. Task 2.1 checks that their search phrases differ.

**3. Go further** (`go-further`, 6 lessons, about 50 minutes). For someone who uses OpenTodo every day and wants it to do more. The path page's "Already doing this?" line on stages 1 and 2 points here.
1. `keyboard`, *Hands on the keyboard*: "I reach for the mouse twenty times an hour." Query: "keyboard shortcuts to-do app". Docs: keyboard. Also links the printable shortcut sheet if the bundle carries one, and the keyboard docs otherwise.
2. `filters`, *Lists that answer a question*: "I want to see only what I can do from home in under 15 minutes." Query: "custom task filters". Reuses: guide *Eisenhower matrix*; the filter playground ("Try it here"). Docs: filters, labels-and-filters, saved-views.
3. `views`, *A view that fits the work*: "The list is right for errands and wrong for the launch." Query: "custom views list board calendar". Docs: views, group-and-order, row-layouts, custom-fields.
4. `automations`, *Let rules do the routine*: "Every time I finish a design task I add the review task by hand." Query: "task automation rules". Docs: automations.
5. `notes-and-tasks`, *Notes next to the work*: "The meeting notes are in one app and the follow-ups in another." Query: "notes linked to tasks". Docs: notes, note-links, notes-to-tasks, daily-notes.
6. `connect`, *Connect it to the rest*: "I want a task when the washing machine finishes." Query: "to-do list integrations". Docs: integrate, home-assistant, n8n, webhooks, cli.

**4. Work with an assistant** (`assistant`, 5 lessons, about 35 minutes). For someone whose server has an assistant set up, or who wants to use their own AI tool. The path page says first, in one line, that the assistant needs a model chosen by whoever runs the server, and links the toolkit piece *AI on your terms*.
1. `assistant-setup`, *What the assistant can and cannot do*: "I don't want an AI changing my list behind my back." Query: "AI task manager privacy". Reuses: toolkit *AI on your terms*. Docs: assistant, assistant-privacy, ai-limits.
2. `capture-by-describing`, *Say what's on your mind*: "I have a paragraph in my head, not a list." Query: "AI turn notes into tasks". Docs: assistant-capture.
3. `review-before-change`, *Changes you approve*: "I want help, but I want the last word." Query: "AI assistant approve changes". Merges: In practice part 14. Docs: assistant-proposals.
4. `ask-your-list`, *Ask your list*: "What did I promise Sam last week?" Query: "ask questions about my tasks". Docs: assistant-ask, assistant-answers.
5. `claude-and-mcp`, *Your own AI tool, with your list*: "I already use Claude every day." Query: "Claude MCP to-do list". Docs: mcp, claude, mcp-oauth.

   A lesson that needs a model shows the recorder's example server with a model the recorder configures. When the pinned release cannot be recorded with a model (no key in CI), that lesson's clip is recorded locally by the maintainer's agent and the release check still applies (D7).

## D4. Ideas

### An idea page, `/academy/ideas/<idea>/`

One screen at laptop width:
- **title**: "Use OpenTodo for <thing>" style, but phrased naturally ("Plants watered on their own rhythm");
- **the trigger**: one sentence, "Try this if…";
- **the result**: one light/dark screenshot pair (a clip is optional);
- **set it up**: at most three steps, each with its docs link. Where the idea is one line of quick add or one filter query, that line is shown as code with what it does under it ("Shows you: …"), the recipe pattern;
- **start from**: a template, a lesson or a how-to, if one exists;
- **topic** and, when the feature is new in the pinned release, a "New in <version>" label, derived from the features data module's first release.

Length: at most 250 words. An idea that needs more is a lesson.

### The first 15

Each line gives: slug, title, query, docs. A writer drops an idea whose docs page does not support it in the pinned release, and does not bend it.

| Slug | Title | Topic | Docs |
| --- | --- | --- | --- |
| `plant-watering-reminders` | Plants watered on their own rhythm | Home | repeat-rules |
| `birthdays-with-time-to-buy-a-present` | Birthdays with a week to buy a present | Home | recurrence, reminders |
| `remind-me-at-the-shop` | A reminder when you reach the shop | Home | location-reminders |
| `packing-list-for-every-trip` | One packing list for every trip | Home | reusable-lists |
| `printed-shopping-list` | A shopping list on paper | Home | print-a-list |
| `babysitter-list` | A read-only list for the babysitter | Family | public-links |
| `school-week-board` | The school week on one board | Family | sections-and-boards, roles-and-assignments |
| `email-to-task` | Forward an email, get a task | Work | email |
| `waiting-for-list` | Everything you're waiting on | Work | filters, saved-views |
| `fifteen-minute-tasks` | A list for low-energy evenings | Work | filters, saved-views |
| `client-time-tracking` | Time spent per client | Work | time-tracking |
| `quarterly-goals` | A goal for the quarter, with its tasks | Goals | objectives |
| `running-habit` | Run three times a week | Health | habits, habit-targets |
| `daily-journal` | A journal in daily notes | Notes | daily-notes |
| `washing-machine-done` | A task when the washing machine finishes | Connected | home-assistant |

- **Topics:** Home, Family, Work, Goals, Health, Notes, Connected. They come from one list in `src/lib/ideas.ts`, and an unknown topic fails the build.
- The idea topics are separate from the library topics: they are life areas, not features.

## D5. The path in the app

`/academy/<path>.json` is a template file: OpenTodo's own export format with the `"template"` key, which 1.13.3 opens with Upload a file… ([Templates from the website](/docs/templates/#templates-from-the-website)). It is built by `templateExport` (`scripts/lib/template-export.mjs`), as the template downloads are.

- **It holds:**
  - one project, "Academy: <path title>", with the path's summary as its note;
  - one task per lesson, in order, titled with the lesson title, with a description holding the need and the lesson's full address;
  - no dates and no labels, so it does not fill Today.
- **On the path page:** three steps (download, + next to Projects → From a template… → Upload a file…, choose a start day), "Starting it twice makes a second project", and "Try it in the demo".
- **Progress is ticking the task in the app.** The site keeps no state: no `localStorage`, no done marks, no script on Academy pages except the search box.
- **The template check** (`npm run templates:check`) imports every path file into the pinned release.

## D6. Media: how it is made

### The recorder

- `scripts/record-post.mjs` is split into `scripts/lib/recorder.mjs` (sign-in, REST seeding, screenshots, video, poster, captions, manifest) and two entry points:
  - `node scripts/record-post.mjs <slug>`, as today;
  - `node scripts/record-academy.mjs [<path>/<lesson> | ideas/<idea> | --all]`, also run as `npm run academy:record`.
- **Scene files:**
  - `scripts/academy/<path>/<lesson>.mjs` and `scripts/academy/ideas/<idea>.mjs` export `seed(api)` and `scenes({ shot, clip, page })`.
  - The agent writing a lesson writes its scene file in the same pull request. That is how the media is "made by the agent": the scene is code, and the pictures are its output.
- **Against the pinned release only.** The recorder reads `bundle.json`.
  - Without `OPENTODO_URL`, it starts the pinned image with Docker on a fresh volume for each entry and removes it afterwards, so no entry sees another's data.
  - With `OPENTODO_URL`, it records against that server, and refuses when the server reports another version than the pin, naming both.
- **Deterministic:**
  - A fixed clock: Playwright's clock is installed at Monday 3 March 2031, 09:30 UTC (`CLOCK` in `scripts/lib/recorder.mjs`), and runs from there. Scenes seed dates with `day(offset)`, counted from it. The date lies after any real recording date, so the browser's changes always win over the data seeded through the API.
  - A fixed locale (`en-GB`) and viewport.
  - Example people only: "Sam" and "Alex" on a fresh data folder.

  Recording the same release twice gives the same pictures, so a re-record after a bump shows only what really changed.
- **Readable on screen:**
  - In the recording context only, the recorder injects a small overlay with a visible pointer, a click ripple, and the keys pressed shown in the corner (<kbd>Shift</kbd> + <kbd>S</kbd>).
  - Each captioned step stays on screen long enough to read: at least 1.5 seconds, and about 15 characters a second for longer captions.
  - Nothing of the overlay ships to the site or the app.

### Screenshots

- 1280 × 800 at 2× for laptop scenes and 390 × 844 at 3× for phone scenes, each taken in light and in dark.
- Saved as WebP under `src/assets/academy/<path>/<lesson>/<name>-light.webp` and `-dark.webp`, and shown with `ShotPicture` (AVIF/WebP at 480, 800 and 1200 px, with the dark pair under `prefers-color-scheme: dark`).
- Every screenshot has alt text, written in the scene beside the shot (`shot('repeat-tab', { alt: 'The Repeat tab with "every tuesday" and the next three dates' })`), and a test fails when it is missing.

### Clips

- At least one per lesson, at most two. Ideas may have one.
- Light theme, 1280 × 800, H.264, no audio track, at most 20 seconds.
- Saved in `public/media/academy/…` with a JPEG poster.
- Encoded twice: MP4 (H.264), which Safari and most browsers play, and a WebM (VP9) twin for browsers without H.264, such as many Chromium builds on Linux. `npm run academy:webm` adds the twin to older recordings.
- Embedded as `<video controls muted playsinline preload="metadata" poster>` with both sources, in a `<figure>` with a `<figcaption>`. There is no autoplay. `preload="metadata"` reads only the file's header, so the player shows the clip's length instead of 0:00.
- Served with a content hash in the address (`?v=` from the manifest) and cached for a year, so the CDN keeps the files and answers the byte ranges a player asks for.

### Captions and transcript

- The scene names each step as it records it: `clip.step('Type "Put the bins out every tuesday"')`. The recorder stores the step's start and end times.
- From those it writes `<clip>.en.vtt`, which is added as `<track kind="captions" srclang="en" label="English" default>`.
  - A cue is at most two lines of at most 42 characters, shown for at least 1.2 seconds.
  - A step text that does not fit fails the recording and names the step.
- The same cues, joined into sentences, become the transcript under the clip and the `transcript` of its VideoObject (D8).
- Because captions come from the scene, they cannot fall out of step with the clip. When a step is renamed, both change.

### Diagrams

- Hand-written inline SVG in `src/components/academy/diagrams/`, drawn with `currentColor` and the bundle's tokens, with real `<text>`, `<title>` and `<desc>`, and a `<figcaption>`.
- A diagram explains a rule, for example when a repeating task comes back. It never shows a screen.

### Manifest

For each lesson and idea the recorder writes `<entry>.media.json` with:
- the release it recorded;
- each file's name, size, duration and SHA-256;
- the alt texts and the caption cues.

The page reads the release from it ("Recorded on OpenTodo 1.13.3").

## D7. Media: budgets, refresh, build

### Budgets

Checked by `scripts/test/academy-media.test.mjs`:

| Item | Limit |
| --- | --- |
| Screenshot source (WebP, 1280 × 800 or 390 × 844 at its scale) | 120 KB |
| Clip | 1.5 MB and 20 s |
| Poster | 60 KB |
| Caption file | 4 KB |
| Inline diagram | 12 KB |
| First load of a lesson at 360 px, before the clip plays (HTML, CSS, images at 480 px, poster) | 350 KB, measured by the browser test |
| All Academy media in the repository | 60 MB |

The 60 MB total allows 29 lessons with two clips and two screenshot pairs each, plus 15 ideas with one pair each, with room to spare. The chores clip of 17 November is 102 KB for 12 seconds.

### Refresh on every release

1. The pull request that bumps `bundle.json` runs `npm run academy:record --all` against the new release.
2. The test fails when any `media.json` names another release than `bundle.json`, so a bump cannot merge with old pictures.
3. The recorder prints the files whose hash changed, so the reviewer looks at those only.
4. A scene that no longer runs (a button renamed) fails the recording and names the entry and the step. That is the signal that the lesson's text needs a look too.
5. The assistant lessons, if CI cannot record them (D3), are recorded by the maintainer's agent on a local server of the same release. The release check is the same.

### Build

- Lesson and idea screenshots use three widths instead of the templates' five: about 90 pairs × 2 themes × 3 widths × 2 formats, roughly 1,100 variants, processed by Astro's image pipeline with its cache.
- The first pull request measures the clean and cached build time and states both. Nothing is estimated here.
- Visitors download nothing new on other pages. Academy pages add no script beyond the existing search box island.

## D8. Search

### Titles, descriptions and addresses

- Every lesson and idea has, in its front matter:
  - `query`: the one phrase it is written for (lowercase, 2 to 6 words);
  - `seoTitle`: at most 50 characters, so the words that carry the search stay visible in a result. The `<title>` adds " · OpenTodo Academy", which a result may cut. It contains the query's words in natural order, as a person would read it ("Recurring chores list for the whole household").
  - `description`: at most 155 characters, with what the page shows and the outcome, without repeated keywords.
- The visible H1 stays the outcome title. The `<title>` serves the search, and the H1 serves the reader.
- The slug is the short form of the query (D1).

### One page per phrase

- `scripts/checks/search-intent.mjs` (part of `npm run check`) reads the `query` of every lesson, idea, how-to and guide.
- It fails when two are the same, or when one is contained in another of the same type, naming both pages.
- How-tos and guides get a `query` field in this change. Existing pages get one from their title in task 1.5, and the check runs over all of them.

### Structured data (inline JSON-LD, no script `src`)

| Page | Entities |
| --- | --- |
| Lesson | `Article` (headline, description, author from `authors.json`, `datePublished`, `dateModified` = `lastReviewed`, image = first screenshot), `BreadcrumbList`, one `VideoObject` per clip |
| Idea | `Article`, `BreadcrumbList`, `VideoObject` if it has a clip |
| Path | `ItemList` of its lessons in order, `BreadcrumbList` |
| Academy home | `ItemList` of the paths, `BreadcrumbList` |

- A `VideoObject` has `name`, `description`, `thumbnailUrl` (the poster), `uploadDate` (the recording date from `media.json`), `duration` (ISO 8601), `contentUrl` and `transcript`.
- No rating, no count of learners, and no `Course` with invented providers or prices. Course rich results are not a goal.

### Sitemaps

- Lessons, ideas and path pages appear in the sitemap like every page.
- `/sitemap-video.xml`, written by the build and listed in the sitemap index, has one `<video:video>` per clip with title, description, thumbnail, content location and duration.

### Links

- **Every lesson links:** its path, the previous and next lesson, the docs pages it uses, and the how-tos, guides, templates and ideas in "Take it further".
- **Every how-to, guide and toolkit piece** lists in its facts column the lessons and ideas that use it, built from their `reuses`.
- **Every idea links** a lesson, how-to or template where one exists, and its docs.
- **The library and the search index** include lessons and ideas.

### Speed, crawlability and freshness

- **Fast:** the 350 KB first-load budget, images with `width` and `height`, the first picture eager and the rest lazy, and clips with `preload="none"`.
- **Readable without JavaScript:** the whole page, including the transcript (a `<details>`), is HTML that crawlers read.
- **Only complete paths:**
  - A path page is built only when all its lessons are published.
  - A lesson whose path is not complete is built but left out of the map and the sitemap, and carries `noindex` until its path is complete.
  - There are no "coming soon" pages.
- **Fresh:** a `lastReviewed` date older than 180 days fails the content check, as for switch guides. The "Recorded on <version>" line and the release check keep the pictures true.

## D9. Sample lesson, written in full

Home and family, lesson 2. It merges In practice part 6 and keeps its facts. The docs anchors are in the 1.13.3 bundle.

```markdown
---
title: Chores that come back on their own
need: "The bins go out every Tuesday, and every Tuesday someone asks whether it's Tuesday."
query: recurring chores list
seoTitle: Recurring chores list for the whole household
description: Write each chore once with its rule and it comes back by itself, every Tuesday or three days after you last did it. With a 15-second clip.
minutes: 6
sources: [/docs/recurring-and-reminders/, /docs/repeat-rules/, /docs/sharing/]
reuses: { howto: [make-a-task-repeat], template: [household-chores], idea: [plant-watering-reminders] }
merges: [chores-that-come-back]
datePublished: 2026-11-17
lastReviewed: 2026-12-02
order: 2
---
<!-- no-claim -->
Some jobs are never done for good: the bins every Tuesday, the plants every few days, the rent on the 1st. A list of them either fills up with copies of the same chore or is empty the week you need it. In this lesson you write each chore once, and it comes back by itself.

<Clip name="recurring-chores" caption="Quick add with a repeat rule, then the bins ticked and back on the next Tuesday." />

## What you need

<!-- no-claim -->
- A project for the house, shared or not. Lesson 1 sets one up.
- Five minutes and three chores you do on a schedule.

## Steps

1. Type the chore with its rule in quick add: `Put the bins out every tuesday`. It is added with the rule and its first date. [Make a task repeat](/docs/recurring-and-reminders/#make-a-task-repeat) [Try it here](/playground/)
2. For a chore that counts from when you did it, add `after completion`: `Water the plants every 3 days after completion`. [Rules you can write](/docs/repeat-rules/#rules-you-can-write)
3. Open a chore and look at **Repeat**: the next three dates are under the rule, so you can check it means what you think. [Make a task repeat](/docs/recurring-and-reminders/#make-a-task-repeat)
4. When the job is done, tick it. That occurrence goes to Completed and the chore moves to its next date. [Complete, skip or split off one occurrence](/docs/recurring-and-reminders/#complete-skip-or-split-off-one-occurrence)

<Shot name="repeat-tab" />

## Calendar or completion?

<Diagram name="repeat-calendar-or-completion" caption="Bins every Tuesday: ticked late on Wednesday, the next is still Tuesday. Plants every 3 days after completion: watered on Thursday, the next is Sunday." />

If a calendar chore was overdue, it jumps to the next date from today, so missed weeks don't pile up as old copies. [Complete, skip or split off one occurrence](/docs/recurring-and-reminders/#complete-skip-or-split-off-one-occurrence)

## When a week is different

- **Skip** (<kbd>Shift</kbd> + <kbd>S</kbd>) moves to the next date without recording a completion: you're away this week. [Complete, skip or split off one occurrence](/docs/recurring-and-reminders/#complete-skip-or-split-off-one-occurrence)
- **This occurrence only** (<kbd>Shift</kbd> + <kbd>O</kbd>) splits this week off as a normal task while the series moves on. [Complete, skip or split off one occurrence](/docs/recurring-and-reminders/#complete-skip-or-split-off-one-occurrence)

## Good to know

- In a shared project, either of you can tick a chore, and reminders stay personal. [Shared projects](/docs/recurring-and-reminders/#shared-projects)
- Changing the title or time of a repeating task changes the whole series; split one week off first to change only that week. [Complete, skip or split off one occurrence](/docs/recurring-and-reminders/#complete-skip-or-split-off-one-occurrence)

## Next level

<!-- no-claim -->
Chores that rotate between people: lesson 4, [Whose turn is it](/academy/home-and-family/whose-turn/).
```

- **Its scene,** `scripts/academy/home-and-family/recurring-chores.mjs`:
  - seeds a shared "Home" project for Sam and Alex;
  - records the clip in four captioned steps ("Type 'Put the bins out every tuesday'", "Press Enter: the rule and first date are set", "Tick it on Wednesday", "It is back on Tuesday");
  - takes the Repeat tab in light and dark.

  The post's existing scene, `scripts/posts/chores-that-come-back.mjs`, is moved there.
- **Expected first load at 360 px:** HTML, CSS, one 480 px image pair (only one theme is downloaded) and the poster, about 120 KB. The browser test states the real number.

## D10. Order of delivery

Each step is one pull request. The site is complete after every step.

1. **Structure:**
   - `/learn/` → `/academy/library/`;
   - the navigation rename;
   - the Academy home with the library and "Something is wrong", without the map;
   - redirects;
   - the `query` field and the search-intent check over how-tos and guides.
2. **Recorder:** the split, the clock, the overlay, captions and transcript, the manifest, the media test, the release check, and the video sitemap. Proved on the existing post scenes.
3. **Get started** (6 lessons), with the map showing stage 1, and In practice parts 1 and 3 merged.
4. **Ideas** (the 15 of D4).
5. **Home and family** (part 6 merged), then **Work and projects**.
6. **Go further.**
7. **Work with an assistant** (part 14 merged).

The map shows a stage only once its path is complete (D8).
