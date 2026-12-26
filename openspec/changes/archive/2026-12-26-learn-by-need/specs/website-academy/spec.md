## MODIFIED Requirements

### Requirement: Academy home
The site SHALL have an English page at `/learn/` whose document title is "Learn OpenTodo" and whose heading asks "What would you like to sort out?", opened by the header's Learn link, showing in this order:
- the catalog search;
- the needs of everyday life, each linking its page with a title, one line and a readable part of a recorded screenshot, and from 860 px wide its first three entries;
- the needs of setting up: starting, moving from another app, running a server;
- entries that are good places to start, and "Something is wrong" with the fixes;
- every published path, the ideas and the library's types, by name.

The page SHALL be built from the table of needs and what is published, and SHALL list a path only when every lesson it lists is published. The page SHALL read and link at 360 px wide without JavaScript, with the search box hidden and the everyday needs two to a row.

#### Scenario: From a need to a page that helps
- **WHEN** a visitor on `/learn/` chooses "Run a home" and then "Chores that come back on their own"
- **THEN** the lesson opens, two taps from `/learn/`, without naming a format on the way

#### Scenario: A path being written
- **WHEN** "Go further" lists six lessons and four are published
- **THEN** `/learn/` lists every complete path but not "Go further", and the sitemap has no `/learn/go-further/`

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/learn/` at 360 px wide with JavaScript disabled
- **THEN** the needs, the first reads, the fixes, the paths and the library types are shown, every link works, no search box is shown, and the page does not scroll sideways

## ADDED Requirements

### Requirement: Need pages
Every published lesson, idea, template, method, how-to, setup guide and switch guide SHALL belong to exactly one need, listed in one table in the repository. The build SHALL fail, naming the entry, when a published entry is missing from the table, listed twice, or listed but not published.

Each need SHALL have a page at `/learn/for/<need>/`, except moving from another app, whose page is `/learn/library/switch/`. The page SHALL show:
- the need's title and line;
- its first lesson, opened by the lesson's own need as a sentence in the first person;
- its other entries under headings that say what they are for: ideas, lessons, templates, methods, short answers, each part only when it has entries;
- the way to the next need.

The page SHALL be in the sitemap and the search index. At 360 px wide ideas and templates MAY scroll sideways inside their own row; the page itself SHALL NOT, and every link SHALL work without JavaScript.

#### Scenario: A new idea without a need
- **WHEN** an idea "Close the day" is published and the table does not list it
- **THEN** the build fails, names `idea:close-the-day` and says to add it to a need

#### Scenario: A need without lessons
- **WHEN** a visitor opens `/learn/for/server/`
- **THEN** the page starts with its guides and shows no empty part

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/learn/for/home/` at 360 px wide with JavaScript disabled
- **THEN** every entry of the need is linked and the page does not scroll sideways

### Requirement: More for the same need
Every lesson, idea, template, method, how-to, setup guide and English switch guide SHALL end with three other entries of its need, of different kinds first, and a link to the need's page. A switch guide SHALL show the first steps instead. They SHALL be chosen at build time from the table, and nothing about the visitor SHALL be used or kept.

#### Scenario: After a lesson on chores
- **WHEN** a visitor reaches the end of "Chores that come back on their own" at 360 px wide without JavaScript
- **THEN** three other entries for running a home and a link to all of them are shown, and none is the lesson itself

### Requirement: Needs linked from outside Learn
The home page in every language, the first page of the blog and the Docs home SHALL link the everyday needs by name, from the same table. On a translated home page the links SHALL be marked as English. They SHALL wrap at 360 px wide and work without JavaScript.

#### Scenario: From the Italian home page
- **WHEN** a visitor at 360 px wide opens `/it/` and chooses "Run a home"
- **THEN** `/learn/for/home/` opens
