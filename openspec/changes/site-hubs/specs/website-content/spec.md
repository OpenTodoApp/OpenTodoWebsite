# Spec Delta

## MODIFIED Requirements

### Requirement: Methods catalogue
Guides SHALL carry tags from one vocabulary shared with templates, how-tos and posts, and the Learn library's methods page SHALL list every guide with its topic, with the topic pages as its filters. The catalogue SHALL include at least ten methods, each setting the method up with features of the pinned release, every claim linked to its documentation page. A tag outside the vocabulary SHALL fail the build.

#### Scenario: Filter by tag
- **WHEN** a visitor follows the old address of the procrastination tag, or chooses the topic that holds it
- **THEN** the "Task management" topic page under `/learn/library/topic/` lists the guides and templates carrying the tag

#### Scenario: Unknown tag
- **WHEN** a guide declares a tag that is not in the vocabulary
- **THEN** the build fails and names the guide and the tag

### Requirement: Topic pages
The site SHALL have topic pages at `/learn/library/topic/<slug>/` that collect the guides, templates, how-tos, toolkit pieces and switch guides carrying the topic's tags, and the posts that carry them, linked from the library rail. Empty sections SHALL be left out. The former addresses `/learn/topic/<slug>/` and `/academy/library/topic/<slug>/` SHALL redirect permanently to them. The pages SHALL read and link without JavaScript at 360 px wide.

#### Scenario: A tagged how-to
- **WHEN** a how-to carries the teamwork tag
- **THEN** it appears on the "Working together" topic page under how-tos

#### Scenario: Topic with no posts
- **WHEN** no post carries a topic's tags
- **THEN** the topic page shows no "From the blog" section

#### Scenario: Old topic address
- **WHEN** a visitor opens `/learn/topic/working-together/`
- **THEN** one permanent redirect takes them to `/learn/library/topic/working-together/`

### Requirement: Article layout
Guides, toolkit pieces and how-tos SHALL share one article layout. It SHALL show:
- a breadcrumb through the Learn library ("Learn / Library / <type>");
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

### Requirement: Catalog search
The Features, Learn and library pages SHALL offer one search box over:
- every feature of the pinned release;
- every Academy lesson and idea;
- every library entry;
- every docs page of the pinned bundle.

The index SHALL be built with the site (`/search.json`, with title, summary, address and kind) and fetched on first use; no request SHALL leave the site while typing. Results SHALL replace the page's content while the box has text, show each entry's kind (feature and its group, Lesson and its path, Idea, the library type, or Docs) and summary, rank title matches above summary matches, announce their count to assistive technology, and clear with Escape; `/` SHALL focus the box. Without JavaScript the box SHALL be hidden and the page's links SHALL reach the same pages. The index SHALL stay under 150 KB, every address in it SHALL be a built page, and lessons with `noindex` SHALL be left out.

#### Scenario: Searching a word
- **WHEN** a visitor types "repeat" into the search on `/learn/`
- **THEN** results include the lesson "Chores that come back on their own", the how-to "Make a task repeat", features and docs pages about repeating tasks, and the Academy's sections are hidden until the box is cleared

#### Scenario: A new docs page
- **WHEN** the bundle pin brings a new docs page and the site is rebuilt
- **THEN** the index lists it with its summary, with no edit in this repository

#### Scenario: Without JavaScript
- **WHEN** a visitor opens `/features/` with JavaScript disabled
- **THEN** no search box is shown and every group page is reachable from the rail

### Requirement: Content navigation
Every page SHALL reach Learn and its library through the header's Learn link and the footer's Learn group, and the templates through Features and the footer's Product group, once at least one entry of each is published.

Every content page except the legal and accessibility pages SHALL end with one next step: a short title and one action chosen for the page, never more than one button. The action is one of: try the demo, get OpenTodo, run a server, import, read the source, or follow the blog.

At 360 px wide and without JavaScript these links SHALL work as on a laptop.

#### Scenario: Navigation appears with content
- **WHEN** the first template and the first guide are published
- **THEN** every page's footer shows Templates under Product and Learn under Learn, the Learn page links the library, and both work at 360 px without JavaScript

#### Scenario: End of a guide
- **WHEN** a visitor reaches the end of a guide at 360 px wide without JavaScript
- **THEN** the page ends with one title and one link, Try the demo, which works

### Requirement: Learn library
The site SHALL have a library inside Learn at `/learn/library/`, titled "Library", on the catalog layout Features shares. It SHALL show:
- the first five entries of each type, with the type's count and a link to the type's page at `/learn/library/<type>/`. The types are methods, how-tos, setup, switch guides and templates;
- one row per entry with its title, summary and length, built from the content collections so it follows what is published;
- a rail linking every type and topic page with their counts.

Each entry SHALL live at `/learn/library/<type>/<slug>/`, except templates, which live at `/features/templates/<slug>/`. The fixes for common problems SHALL be on the Learn home, not on the library.

These former addresses SHALL redirect permanently, and no redirect SHALL lead to another redirect:
- `/academy/library/<type>/` and `/learn/<type>/` to `/learn/library/<type>/`;
- `/guides/<slug>/`, `/how-to/<slug>/`, `/toolkit/<slug>/` and `/switch/<slug>/` to the entry's new address.

Without JavaScript and at 360 px wide the rail SHALL work and every row SHALL keep its title and length.

#### Scenario: Filter without JavaScript
- **WHEN** a visitor on a 360 px wide screen without JavaScript chooses "How-to"
- **THEN** `/learn/library/how-tos/` opens and lists only how-tos, in their groups

#### Scenario: A new guide
- **WHEN** a guide is published
- **THEN** it appears at `/learn/library/methods/<slug>/`, on `/learn/library/`, on `/learn/library/methods/` and on the topic page of its tags, and the counts include it

#### Scenario: An old link
- **WHEN** a visitor opens `/learn/how-tos/`, `/academy/library/how-tos/` or the older `/how-to/`
- **THEN** one permanent redirect takes them to `/learn/library/how-tos/`

#### Scenario: A template in the library
- **WHEN** a visitor follows a template's row on `/learn/library/templates/`
- **THEN** its page opens at `/features/templates/<slug>/`

## REMOVED Requirements

### Requirement: Method quiz
**Reason**: The quiz's 17 pages repeated the method guides under the same titles, up to four clicks from home (audit finding 1.4). Search engines saw "Eat the frog" three times.
**Migration**: `/guides/quiz/` and every answer page redirect permanently to `/learn/library/methods/`. That page lists each method with its topic, and the topic pages act as its filters.
