# website-academy Specification

## Purpose
Teaches OpenTodo one need at a time, in the real app: paths of short lessons with captioned clips recorded on the pinned release, ideas, and their place in the site's search and structured data.

## Requirements

### Requirement: Academy home
The site SHALL have an English page at `/academy/` titled "OpenTodo Academy", opened by the header's Academy link, showing in this order:
- the catalog search;
- the map of the stages, each published path with its stage number, title, one line, lesson count and minutes, and stage 2 showing its two paths together;
- six ideas and a link to all ideas;
- the library's types with their counts and a link to the method quiz;
- the "Something is wrong" section.

The map SHALL be built from the paths' front matter, so it follows what is published, and SHALL show a path only when every lesson it lists is published. The page SHALL read and link at 360 px wide without JavaScript, with the search box hidden and the stages one under the other.

#### Scenario: A path being written
- **WHEN** "Go further" lists six lessons and four are published
- **THEN** `/academy/` shows every complete path but not "Go further", and the sitemap has no `/academy/go-further/`

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/academy/` at 360 px wide with JavaScript disabled
- **THEN** the stages, ideas, library types and "Something is wrong" are shown one column wide, every link works, no search box is shown, and the page does not scroll sideways

### Requirement: Path pages
Each published path SHALL have a page at `/academy/<path>/` with:
- its stage;
- who it is for;
- four or five points under "What you'll learn";
- its total minutes, summed from its lessons;
- an "Already doing this?" line linking the next stage;
- its lessons in order, each with number, title, need and minutes;
- the path's template download with the three steps to open it in OpenTodo, and "Try it in the demo";
- "Next on the map", linking the next stage.

A path SHALL list five or six lessons, except the assistant path, which MAY list five. A path whose lesson list names a lesson that does not exist SHALL fail the build. The page SHALL read at 360 px wide without JavaScript.

#### Scenario: Skipping the basics
- **WHEN** a visitor who already uses OpenTodo opens `/academy/get-started/`
- **THEN** "Already doing this?" links `/academy/home-and-family/` and `/academy/work-and-projects/`

#### Scenario: A missing lesson
- **WHEN** `paths/home-and-family.md` lists `whose-turn` and no such lesson exists
- **THEN** the build fails and names the path and the slug

#### Scenario: Minutes follow the lessons
- **WHEN** a lesson's `minutes` changes from 6 to 8
- **THEN** the path page and the map show a total two minutes higher with no other edit

### Requirement: Lesson pages
Each lesson SHALL have a page at `/academy/<path>/<lesson>/` with, in order:
1. the breadcrumb and its position in the path;
2. the outcome as its heading;
3. the need as a "Try this if…" line;
4. at least one clip with its captions and transcript;
5. what you need;
6. numbered steps, each ending with a link to the documentation section of the pinned release it relies on;
7. at least one light and dark screenshot pair or a diagram;
8. "Good to know";
9. "Next level";
10. "Take it further";
11. the next lesson and the way back to the path.

The facts column SHALL give the sections, the minutes, the review date, the release the media was recorded on, and the documentation pages the lesson relies on, named by their titles in the pinned bundle. A lesson SHALL be 300 to 700 words. When a step is the same task as a how-to, the lesson SHALL link the how-to instead of repeating its steps. At 360 px wide the facts SHALL follow the content, and without JavaScript everything SHALL read and the clip SHALL play with the browser's controls.

#### Scenario: A step that is a how-to
- **WHEN** a lesson contains three consecutive numbered steps that also appear in the how-to "Make a task repeat"
- **THEN** the content check fails, names the lesson and the how-to, and asks for a link instead

#### Scenario: Docs renamed in a release
- **WHEN** the pinned bundle renames the documentation page "Repeat rules"
- **THEN** the lesson's facts column shows the new title with no edit in this repository

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens a lesson at 360 px wide with JavaScript disabled
- **THEN** the clip plays with its English captions, the transcript opens, the steps and screenshots read in one column, and the next-lesson link works

### Requirement: Ideas
The site SHALL have ideas, each a page at `/academy/ideas/<idea>/` with:
- a title;
- a "Try this if…" line;
- a light and dark screenshot pair of the result;
- at most three steps, each linking its documentation section of the pinned release;
- where the idea is a quick-add line or a filter query, that line as code with what it does in plain words;
- what to start from (a template, lesson or how-to) where one exists;
- its topic.

An idea SHALL be at most 250 words. Ideas SHALL be listed at `/academy/ideas/`, grouped by topic, with each topic a static page at `/academy/ideas/topic/<topic>/`. An idea that relies on a feature whose first release in the features data is the pinned release SHALL be labelled "New in <version>". An unknown topic SHALL fail the build. The pages SHALL read at 360 px wide without JavaScript.

#### Scenario: Filter without JavaScript
- **WHEN** a visitor at 360 px wide without JavaScript chooses the topic Work on `/academy/ideas/`
- **THEN** `/academy/ideas/topic/work/` opens and lists only the Work ideas, with Work marked as current

#### Scenario: New in this release
- **WHEN** the pin moves to a release that first ships the feature an idea relies on
- **THEN** that idea shows "New in <version>", and the label goes away when the pin moves to the next release

#### Scenario: An idea grows too long
- **WHEN** an idea's body is 320 words
- **THEN** the content check fails, names the idea, and says to make it a lesson or shorten it

### Requirement: Path as a template file
Each published path SHALL be downloadable at `/academy/<path>.json` as a template file of the pinned release's export format. The file SHALL hold one project titled "Academy: <path title>" and one task per lesson, in order, each with the lesson's need and full address in its description, and no dates or labels. It SHALL be built from the same data as the path page and imported into a server of the pinned release by the template check. The site SHALL keep no record of a visitor's progress.

#### Scenario: Opening a path in the app
- **WHEN** a visitor downloads `/academy/get-started.json` and opens it in OpenTodo with Upload a file…
- **THEN** a project "Academy: Get started" is created with six tasks in lesson order, each linking its lesson

#### Scenario: A release that no longer accepts the file
- **WHEN** the pin moves to a release whose importer rejects a path file
- **THEN** `npm run templates:check` fails and names the path and the import error

#### Scenario: Nothing stored on the site
- **WHEN** a visitor reads every lesson of a path
- **THEN** no cookie, `localStorage` entry or request records it

### Requirement: Generated lesson media
Every screenshot, clip, poster and caption file of a lesson or idea SHALL be produced by the repository's recorder from a scene file kept beside the content, against a server of the pinned release, with a fixed clock, a fixed locale and example people only. Screenshots SHALL be taken in light and in dark. Clips SHALL have no audio track, last at most 20 seconds, never autoplay, show the pointer and the keys pressed, be offered as MP4 (H.264) and WebM (VP9), and show their length before they play. Each entry's media manifest SHALL name the release recorded, and the media test SHALL fail when that release differs from `bundle.json`, when a file exceeds its budget, or when a screenshot has no alt text. A lesson's first load at 360 px wide before its clip plays SHALL stay within 350 KB.

#### Scenario: A release bump
- **WHEN** `bundle.json` moves to a new release and the media has not been recorded again
- **THEN** the media test fails and names each entry whose manifest names the old release

#### Scenario: Wrong server
- **WHEN** the recorder is run against a server that reports a version other than the pin
- **THEN** it records nothing and exits with an error naming both versions

#### Scenario: A scene broken by the app
- **WHEN** a button a scene clicks is renamed in the pinned release
- **THEN** the recording fails and names the entry and the step

#### Scenario: A browser without H.264
- **WHEN** a lesson is opened in a browser that cannot play H.264
- **THEN** the clip plays from its WebM source and the player shows its length, not 0:00

#### Scenario: Same release, same pictures
- **WHEN** the media of an entry is recorded twice against the same release
- **THEN** the screenshot files are identical and the recorder reports no change

### Requirement: Captions and transcripts
Every clip SHALL have an English WebVTT captions track marked as default, written by the recorder from the scene's named steps with their recorded times. Each cue SHALL be at most two lines of at most 42 characters and shown for at least 1.2 seconds. The same text SHALL be shown under the clip as a transcript in a disclosure that opens without JavaScript, and SHALL be the transcript of the clip's structured data. A step text that cannot fit a cue SHALL fail the recording.

#### Scenario: Captions follow the scene
- **WHEN** a scene step is renamed from "Tick it" to "Tick it on Wednesday" and recorded again
- **THEN** the captions file, the transcript on the page and the structured data all show the new text

#### Scenario: A long step
- **WHEN** a scene names a step with 110 characters
- **THEN** the recording fails and names the step and the limit

#### Scenario: Without sound or JavaScript
- **WHEN** a visitor with JavaScript disabled plays a clip
- **THEN** the browser shows the English captions, and the transcript below opens and reads the same steps

### Requirement: One page per search phrase
Every lesson and idea SHALL declare the search phrase it is written for (`query`), a search title of at most 50 characters, to which the page title adds " · OpenTodo Academy", and a description of at most 155 characters. How-tos and guides SHALL declare a `query` too. The search-intent check SHALL fail when two lessons, ideas, how-tos or guides share a phrase, or when one phrase contains another of the same type, naming both pages. The page's heading SHALL remain its outcome title.

#### Scenario: Two pages for one need
- **WHEN** a new idea declares `query: recurring chores list`, already declared by a lesson
- **THEN** `npm run check` fails and names the idea and the lesson

#### Scenario: Title and heading
- **WHEN** the lesson "Chores that come back on their own" is built
- **THEN** its `<title>` is "Recurring chores list for the whole household · OpenTodo Academy" and its `<h1>` is "Chores that come back on their own"

### Requirement: Academy structured data
Lessons and ideas SHALL carry inline JSON-LD with:
- an Article with author and dates;
- a BreadcrumbList;
- one VideoObject per clip with name, description, poster, recording date, duration, content address and transcript.

Path pages and the Academy home SHALL carry an ItemList of their lessons or paths in order, and a BreadcrumbList. The build SHALL write `/sitemap-video.xml`, listed in the sitemap index, with an entry for every clip. No rating, learner count, price or provider SHALL be stated, and no structured data script SHALL have a `src`.

#### Scenario: A clip in the video sitemap
- **WHEN** a lesson with one clip is published
- **THEN** `/sitemap-video.xml` lists its page with the clip's title, description, poster, address and duration in seconds, with no edit to the sitemap configuration

#### Scenario: Incomplete path
- **WHEN** a lesson's path is not yet complete
- **THEN** the lesson carries `noindex`, and neither the sitemap nor the video sitemap lists it

### Requirement: Academy content stays true
Every lesson and idea SHALL follow the voice guide and SHALL link every statement about OpenTodo to a documentation page of the pinned release. It SHALL carry a `lastReviewed` date, which fails the content check when older than 180 days at build time. A `reuses` slug that names no published entry SHALL fail the build. Posts merged into a lesson SHALL redirect permanently to it and keep their publish date as the lesson's.

#### Scenario: A claim without a source
- **WHEN** a lesson says "reminders stay personal in shared projects" without a docs link
- **THEN** the content check fails and names the lesson and the line

#### Scenario: A merged post
- **WHEN** a visitor opens `/blog/chores-that-come-back/`
- **THEN** one permanent redirect takes them to `/academy/home-and-family/recurring-chores/`, whose Article states the post's original publish date
