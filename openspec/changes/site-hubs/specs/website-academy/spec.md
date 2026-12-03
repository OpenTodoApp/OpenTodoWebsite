# Spec Delta

## MODIFIED Requirements

### Requirement: Academy home
The site SHALL have an English page at `/learn/` titled "Learn OpenTodo", opened by the header's Learn link, showing in this order:
- the catalog search;
- the map of the stages, each published path with its stage number, title, one line, lesson count and minutes, and stage 2 showing its two paths together;
- six ideas and a link to all ideas;
- the library's types with their counts and a link to the method quiz;
- the "Something is wrong" section.

The map SHALL be built from the paths' front matter, so it follows what is published, and SHALL show a path only when every lesson it lists is published. The page SHALL read and link at 360 px wide without JavaScript, with the search box hidden and the stages one under the other.

#### Scenario: A path being written
- **WHEN** "Go further" lists six lessons and four are published
- **THEN** `/learn/` shows every complete path but not "Go further", and the sitemap has no `/learn/go-further/`

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/learn/` at 360 px wide with JavaScript disabled
- **THEN** the stages, ideas, library types and "Something is wrong" are shown one column wide, every link works, no search box is shown, and the page does not scroll sideways

### Requirement: Path pages
Each published path SHALL have a page at `/learn/<path>/` with:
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
- **WHEN** a visitor who already uses OpenTodo opens `/learn/get-started/`
- **THEN** "Already doing this?" links `/learn/home-and-family/` and `/learn/work-and-projects/`

#### Scenario: A missing lesson
- **WHEN** `paths/home-and-family.md` lists `whose-turn` and no such lesson exists
- **THEN** the build fails and names the path and the slug

#### Scenario: Minutes follow the lessons
- **WHEN** a lesson's `minutes` changes from 6 to 8
- **THEN** the path page and the map show a total two minutes higher with no other edit

### Requirement: Lesson pages
Each lesson SHALL have a page at `/learn/<path>/<lesson>/` with, in order:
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
The site SHALL have ideas, each a page at `/learn/ideas/<idea>/` with:
- a title;
- a "Try this if…" line;
- a light and dark screenshot pair of the result;
- at most three steps, each linking its documentation section of the pinned release;
- where the idea is a quick-add line or a filter query, that line as code with what it does in plain words;
- what to start from (a template, lesson or how-to) where one exists;
- its topic.

An idea SHALL be at most 250 words. Ideas SHALL be listed at `/learn/ideas/`, grouped by topic, with each topic a static page at `/learn/ideas/topic/<topic>/`. An idea that relies on a feature whose first release in the features data is the pinned release SHALL be labelled "New in <version>". An unknown topic SHALL fail the build. The pages SHALL read at 360 px wide without JavaScript.

#### Scenario: Filter without JavaScript
- **WHEN** a visitor at 360 px wide without JavaScript chooses the topic Work on `/learn/ideas/`
- **THEN** `/learn/ideas/topic/work/` opens and lists only the Work ideas, with Work marked as current

#### Scenario: New in this release
- **WHEN** the pin moves to a release that first ships the feature an idea relies on
- **THEN** that idea shows "New in <version>", and the label goes away when the pin moves to the next release

#### Scenario: An idea grows too long
- **WHEN** an idea's body is 320 words
- **THEN** the content check fails, names the idea, and says to make it a lesson or shorten it

### Requirement: Path as a template file
Each published path SHALL be downloadable at `/learn/<path>.json` as a template file of the pinned release's export format. The file SHALL hold one project titled "Academy: <path title>" and one task per lesson, in order, each with the lesson's need and full address in its description, and no dates or labels. It SHALL be built from the same data as the path page and imported into a server of the pinned release by the template check. The site SHALL keep no record of a visitor's progress.

#### Scenario: Opening a path in the app
- **WHEN** a visitor downloads `/learn/get-started.json` and opens it in OpenTodo with Upload a file…
- **THEN** a project "Academy: Get started" is created with six tasks in lesson order, each linking its lesson

#### Scenario: A release that no longer accepts the file
- **WHEN** the pin moves to a release whose importer rejects a path file
- **THEN** `npm run templates:check` fails and names the path and the import error

#### Scenario: Nothing stored on the site
- **WHEN** a visitor reads every lesson of a path
- **THEN** no cookie, `localStorage` entry or request records it

### Requirement: Academy content stays true
Every lesson and idea SHALL follow the voice guide and SHALL link every statement about OpenTodo to a documentation page of the pinned release. It SHALL carry a `lastReviewed` date, which fails the content check when older than 180 days at build time. A `reuses` slug that names no published entry SHALL fail the build. Posts merged into a lesson SHALL redirect permanently to it and keep their publish date as the lesson's.

#### Scenario: A claim without a source
- **WHEN** a lesson says "reminders stay personal in shared projects" without a docs link
- **THEN** the content check fails and names the lesson and the line

#### Scenario: A merged post
- **WHEN** a visitor opens `/blog/chores-that-come-back/`
- **THEN** one permanent redirect takes them to `/learn/home-and-family/recurring-chores/`, whose Article states the post's original publish date
