## MODIFIED Requirements

### Requirement: Made by the community
The site SHALL have an English directory at `/get/community/`, titled "Made by the community", owned by the header's Community destination, that lists apps and tools built for OpenTodo by people outside the project, grouped by category (Phone apps, Desktop companions, Integrations and tools) in that order; a category with no project SHALL NOT be shown. Each category SHALL show its projects as a grid of compact cards, featured projects first, each card showing the project's icon, name, a short line, author and platforms, marking a featured project as Featured, and linking the project's own page. The directory SHALL say that the projects are made and maintained by their authors, not by the OpenTodo project, SHALL link each category from its head, and SHALL end with a way to propose a project (an issue on the website repository, and Discord).

Each project SHALL have its own English page at `/get/community/<slug>/` that shows its icon, name, a link to its author, its platforms, its licence, a description, its highlights, any caveat, its download or store links, a link to its source code, its screenshots with a caption each, the note that it is made by its author and not by the OpenTodo project, other projects of its category, and the date its facts were last checked against its repository or website, at most 180 days before the build. A project that states no licence SHALL say so in place of its licence, and a project whose source code is not published yet SHALL say when it will be, in the project's words, without a link to its source code. Its breadcrumbs SHALL start at the directory.

The list SHALL be defined once in `src/lib/community.ts`, and its screenshots and icons SHALL be copied from each project's repository under its licence, or with its author's permission (from its repository or its website), with the project's page saying which, so that no page requests anything from GitHub or the projects' sites. The directory and every project's page SHALL read at 360 px wide and without JavaScript, the galleries scrolling sideways and reachable by keyboard, in light and dark, with no serious or critical accessibility violation.

The Get OpenTodo page, in English and German, SHALL show the featured projects as cards (cover screenshot, icon, name, author, platforms) linking to their pages, with a link to the directory. The home page, in every language, SHALL show the same cards inside its paths part from 640 px wide; below 640 px its closing line SHALL link the directory, so the home page keeps its five parts and its height limit at 390 px. The footer's Product group SHALL link the directory as "Community apps".

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/get/community/` at 360 px wide with JavaScript disabled
- **THEN** they see the note about who makes the projects, the Phone apps category with Dayline first, marked Featured, then DoFlow and Odot, and the Desktop companions category with Buddy for OpenTodo then otclip, each as a card with its author and platforms, without the page scrolling sideways

#### Scenario: A new project
- **WHEN** a project is added to `src/lib/community.ts` with its images in `src/assets/community/` and the site is rebuilt
- **THEN** it appears as a card on `/get/community/` under its category, has its own page at `/get/community/<slug>/`, and appears on `/get/` and the home page only when it is featured

#### Scenario: Home page on a phone
- **WHEN** the German home page is shown at 390 px wide
- **THEN** its closing line links "Von der Community gemacht" to `/get/community/`, and the page is at most 4220 px tall

#### Scenario: Featured cards
- **WHEN** a visitor opens `/get/` or the home page at 1280 px wide
- **THEN** they see the cards of Dayline and Buddy for OpenTodo, each opening its project's page, and no card for DoFlow, Odot or otclip

#### Scenario: Source not published yet
- **WHEN** a visitor reads Dayline's page, `/get/community/dayline/`
- **THEN** it says the source code will be published with version 1.0, shows no licence and no Source code link, and says its screenshots come from the project's website with its author's permission

#### Scenario: No licence stated
- **WHEN** a visitor reads DoFlow's page
- **THEN** it says its source code is public with no licence stated, and links its source code

#### Scenario: A project's own page
- **WHEN** a visitor opens a card on `/get/community/`
- **THEN** the project's page shows its screenshots in a gallery that scrolls sideways, its links, the other projects of its category and a way back to the directory, and its breadcrumbs read OpenTodo, Community and the project
