# website-content Specification

## Purpose
Defines the content around the product (template gallery, method guides, toolkit, essays, what's new and the feed) and the rules that keep every published piece useful, truthful and reviewed, so the site earns trust and search traffic without a content team.

## Requirements

### Requirement: Template gallery
The site SHALL offer a gallery of ready-made templates. Each SHALL have a page with a description, a real screenshot in light and dark, and a downloadable file that the pinned release's importer accepts as-is. The page SHALL say how to import the file. Every template file SHALL be imported into a server of the pinned release by the website checks, and a template that fails to import SHALL fail the build.

#### Scenario: Use a template today
- **WHEN** a visitor downloads the "Weekly review" template and imports it in Settings → Import
- **THEN** the projects, sections and tasks shown on the template page are created in their account

#### Scenario: Template broken by a release
- **WHEN** the pinned release changes and a template no longer imports cleanly
- **THEN** the website checks fail and name the template and the import error

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens a template page on a 360 px screen with JavaScript disabled
- **THEN** the description, screenshot, import steps and download link work

### Requirement: Guides, toolkit and essays
The site SHALL offer method guides (for example GTD, weekly review, time blocking, prioritising with filters), a toolkit for setting up OpenTodo for a household and for a small team, and a few essays on owning your data. Each guide SHALL link the templates and documentation pages it uses, and every statement about what OpenTodo can do SHALL link to a documentation page of the pinned release.

#### Scenario: Guide links its template
- **WHEN** a visitor reads the weekly review guide
- **THEN** it links the "Weekly review" template and the documentation of the filters it uses

#### Scenario: Claim without a source
- **WHEN** a guide states a product capability without a link to the documentation
- **THEN** the content check fails and names the guide and the sentence's line

### Requirement: What's new and feed
The site SHALL offer an RSS feed listing new guides, templates, essays, posts and every release of the pinned bundle's changelog, each release linking its release post when one is published and the app's release notes otherwise. Release notes SHALL NOT be republished as one page per release; they are gathered on the changelog page; the old "What's new" addresses SHALL redirect to the release post or the release notes. Neither the feed nor the posts SHALL describe features that are not in a released version.

#### Scenario: New release
- **WHEN** the pinned bundle moves to a new release
- **THEN** the feed lists it, linking its release post once that is published and its release notes until then

### Requirement: Content navigation
Every page SHALL reach the Academy, the templates and the guidance content through the Academy link in the main navigation and through the footer's Academy group, once at least one entry of each is published. Every content page except the legal and accessibility pages SHALL end with one next step: a short title and one action chosen for the page (try the demo, get started, install with Docker, import, read the source, or follow the blog), never more than one button. At 360 px wide and without JavaScript these links SHALL work as on a laptop.

#### Scenario: Navigation appears with content
- **WHEN** the first template and the first guide are published
- **THEN** every page's footer shows Templates and Guides and how-tos under Academy, the Academy page links both, and both work at 360 px without JavaScript

#### Scenario: End of a guide
- **WHEN** a visitor reaches the end of a guide at 360 px wide without JavaScript
- **THEN** the page ends with one title and one link, Try the demo, which works

### Requirement: Reviewed, sourced and fresh content
Every published piece SHALL be approved by the maintainer through a pull request before it goes live, and SHALL carry a last-reviewed date. Content drafted by an agent SHALL follow the repository's voice guide. A piece whose last-reviewed date is older than one year at build time SHALL be reported as stale by the checks.

#### Scenario: Agent draft
- **WHEN** a scheduled agent drafts a new guide
- **THEN** it opens a pull request with a rendered preview, and the guide is not published until the maintainer merges it

#### Scenario: Stale guide
- **WHEN** a guide's last-reviewed date is 13 months old at build time
- **THEN** the checks report it as stale and name it

### Requirement: Template gallery filters
Every template SHALL declare an audience and a layout (list, board or calendar), shown on its card, and the gallery SHALL offer filters by audience and by layout that lead to static pages listing the matching templates. The filters SHALL work without JavaScript at 360 px wide.

#### Scenario: Filter by layout
- **WHEN** a visitor chooses the board layout in the gallery
- **THEN** a page lists only the templates whose layout is board, with the filter marked as current

#### Scenario: Unknown layout
- **WHEN** a template declares a layout other than list, board or calendar
- **THEN** the build fails and names the template and the field

### Requirement: Template page guidance and preview
Every template page SHALL show how to use the template and how to adapt it (at least one item each, from the template's front matter), a byline from the authors file, every project, section and task the file creates rendered from the same data as the download, similar templates, and the download repeated after the preview. A template without usage notes SHALL fail the build.

#### Scenario: Preview matches the file
- **WHEN** a task is added to a template's front matter
- **THEN** the rebuilt page lists it under "What is inside" and the download contains it

#### Scenario: Missing usage notes
- **WHEN** a template has no "howToUse" entry
- **THEN** the build fails naming the template and the field

### Requirement: Methods catalogue
Guides SHALL carry tags from one vocabulary shared with templates, how-tos and posts, and the Academy library's methods page SHALL list every guide with its topic, with the topic pages as its filters. The catalogue SHALL include at least ten methods, each setting the method up with features of the pinned release, every claim linked to its documentation page. A tag outside the vocabulary SHALL fail the build.

#### Scenario: Filter by tag
- **WHEN** a visitor follows the old address of the procrastination tag, or chooses the topic that holds it
- **THEN** the "Task management" topic page under `/academy/library/topic/` lists the guides and templates carrying the tag

#### Scenario: Unknown tag
- **WHEN** a guide declares a tag that is not in the vocabulary
- **THEN** the build fails and names the guide and the tag

### Requirement: Method quiz
The site SHALL offer a short quiz under the guides that leads, through static pages where every answer is a link, to a result naming a method, its guide and a template, with a reason and an alternative. A result that names a guide or template that does not exist SHALL fail the build. The quiz SHALL work without JavaScript at 360 px wide.

#### Scenario: Two answers to a result
- **WHEN** a visitor answers the first question and the second
- **THEN** the result page names a method, links its guide and a template, and offers to start again

#### Scenario: Broken result
- **WHEN** a result names a guide slug that has no entry
- **THEN** the build fails and names the slug

### Requirement: Topic pages
The site SHALL have topic pages at `/academy/library/topic/<slug>/` that collect the guides, templates, how-tos, toolkit pieces and switch guides carrying the topic's tags, and the posts that carry them, linked from the library rail. Empty sections SHALL be left out. The former addresses `/learn/topic/<slug>/` SHALL redirect permanently to them. The pages SHALL read and link without JavaScript at 360 px wide.

#### Scenario: A tagged how-to
- **WHEN** a how-to carries the teamwork tag
- **THEN** it appears on the "Working together" topic page under how-tos

#### Scenario: Topic with no posts
- **WHEN** no post carries a topic's tags
- **THEN** the topic page shows no "From the blog" section

#### Scenario: Old topic address
- **WHEN** a visitor opens `/learn/topic/working-together/`
- **THEN** one permanent redirect takes them to `/academy/library/topic/working-together/`

### Requirement: Learn library
The site SHALL have a library inside the Academy at `/academy/library/`, titled "Library", on the catalog layout Features shares. It SHALL show:
- each type's first five entries (guides, how-tos, toolkit pieces, switch guides and templates) with the type's count and a link to the type's page at `/academy/library/<type>/`;
- one row per entry with its title, summary and length, built from the content collections so it follows what is published;
- a rail linking every type and topic page with their counts.

The fixes for common problems SHALL be on the Academy home, not on the library. The former addresses `/learn/` and `/learn/<type>/` SHALL redirect permanently to `/academy/` and `/academy/library/<type>/`, and no redirect SHALL lead to another redirect. Without JavaScript and at 360 px wide the rail SHALL work and every row SHALL keep its title and length.

#### Scenario: Filter without JavaScript
- **WHEN** a visitor on a 360 px wide screen without JavaScript chooses "How-to"
- **THEN** `/academy/library/how-tos/` opens and lists only how-tos, in their groups

#### Scenario: A new guide
- **WHEN** a guide is published
- **THEN** it appears on `/academy/library/`, on `/academy/library/methods/` and on the topic page of its tags, and the counts include it

#### Scenario: An old link
- **WHEN** a visitor opens `/learn/how-tos/` or the older `/how-to/`
- **THEN** one permanent redirect takes them to `/academy/library/how-tos/`

### Requirement: Article layout
Guides, toolkit pieces and how-tos SHALL share one article layout. It SHALL show:
- a breadcrumb through the Academy's library ("Academy / Library / <type>");
- the page's position in its library list, with links to the previous and next entry;
- the content;
- a facts column with its sections, length, topic and review date, what to read next, and the Academy lessons and ideas that reuse the article, built from their `reuses`.

The position SHALL follow the library's order. At 360 px wide and without JavaScript the facts SHALL follow the content and every link SHALL work.

#### Scenario: Next how-to
- **WHEN** a visitor on a how-to follows "next" in the bar
- **THEN** the next how-to in the library's how-to order opens, and its bar shows its own position

#### Scenario: A how-to used by a lesson
- **WHEN** the lesson "Chores that come back on their own" lists the how-to "Make a task repeat" under `reuses`
- **THEN** the how-to's facts column links that lesson, with no edit to the how-to

### Requirement: Articles name their documentation
The facts column of an article SHALL list the documentation pages the article relies on, named by their titles in the pinned bundle, each linking that page.

#### Scenario: Docs titles follow the release
- **WHEN** the pinned bundle renames a documentation page that a guide relies on
- **THEN** the guide's facts column shows the new title with no edit in this repository

### Requirement: AI on your terms guide
The toolkit SHALL include a guide that explains in plain words how AI works in OpenTodo: off until turned on, the models that can be used, changes proposed for review and undo, a person's own AI tools and their limits, and end-to-end encryption. Every statement SHALL link its documentation page of the pinned release, and an illustration of the review card SHALL be labelled as one. The guide SHALL read at 360 px wide without JavaScript.

#### Scenario: Encrypted account
- **WHEN** a visitor whose account uses end-to-end encryption reads the guide
- **THEN** it says the in-app assistant is not available for that account and links the documentation that explains why

#### Scenario: Linked from the home page
- **WHEN** a visitor follows "AI on your terms" on the home page
- **THEN** the guide opens

### Requirement: Changelog page
The site SHALL have a page at `/changelog/` listing every released version in the pinned bundle's changelog (the app's CHANGELOG.md, carried as `changelog.json`), newest first, each as a section with the id `v<major>-<minor>-<patch>`, its version as a heading linking that anchor, its date, its summary and a link to the release on GitHub. The newest release's sections (upgrade notes, security, added, changed, fixed) SHALL be shown open on it with every item. Every release with changes SHALL also have a page of its own at `/changelog/v<major>-<minor>-<patch>/` with its date, summary, GitHub link and every item of every section, linking the release before and after it; on `/changelog/` each older release SHALL link that page, naming the number of changes, instead of carrying them. From 900 px wide a list of versions SHALL stay beside the releases; below that a closed disclosure SHALL offer the same jumps. Nothing on these pages SHALL be written by hand: a new pin changes them with no edit in this repository. The footer's Product group SHALL link `/changelog/` as "Changelog", and a release post SHALL link its version's anchor.

#### Scenario: A new release is pinned
- **WHEN** `bundle.json` moves to a release whose changelog has a new version and the site is rebuilt
- **THEN** `/changelog/` shows that version first, open, with its date and summary, `/changelog/#v<version>` lands on it, and the release before it now links its own page

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/changelog/` at 360 px wide with JavaScript disabled
- **THEN** the jump list opens, every version link reaches its section, an older release's link opens the page with all its changes, and neither page scrolls sideways

#### Scenario: From a release post
- **WHEN** a visitor reads the 0.22.0 release post
- **THEN** its release notice links `/changelog/#v0-22-0`

#### Scenario: Every change is still on the site
- **WHEN** the site is built
- **THEN** each release's page holds as many items as the bundle's changelog has for that version, and `/changelog/` stays under 250 KB

### Requirement: Catalog search
The Features, Academy and library pages SHALL offer one search box over:
- every feature of the pinned release;
- every Academy lesson and idea;
- every library entry;
- every docs page of the pinned bundle.

The index SHALL be built with the site (`/search.json`, with title, summary, address and kind) and fetched on first use; no request SHALL leave the site while typing. Results SHALL replace the page's content while the box has text, show each entry's kind (feature and its group, Lesson and its path, Idea, the library type, or Docs) and summary, rank title matches above summary matches, announce their count to assistive technology, and clear with Escape; `/` SHALL focus the box. Without JavaScript the box SHALL be hidden and the page's links SHALL reach the same pages. The index SHALL stay under 150 KB, every address in it SHALL be a built page, and lessons with `noindex` SHALL be left out.

#### Scenario: Searching a word
- **WHEN** a visitor types "repeat" into the search on `/academy/`
- **THEN** results include the lesson "Chores that come back on their own", the how-to "Make a task repeat", features and docs pages about repeating tasks, and the Academy's sections are hidden until the box is cleared

#### Scenario: A new docs page
- **WHEN** the bundle pin brings a new docs page and the site is rebuilt
- **THEN** the index lists it with its summary, with no edit in this repository

#### Scenario: Without JavaScript
- **WHEN** a visitor opens `/features/` with JavaScript disabled
- **THEN** no search box is shown and every group page is reachable from the rail
