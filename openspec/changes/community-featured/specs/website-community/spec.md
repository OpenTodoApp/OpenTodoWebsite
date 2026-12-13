## MODIFIED Requirements

### Requirement: Made by the community
The site SHALL have an English page at `/get/community/`, titled "Made by the community", under the Get OpenTodo hub, that lists apps and tools built for OpenTodo by people outside the project, grouped by category (Phone apps, Desktop companions, Integrations and tools) in that order; a category with no project SHALL NOT be shown. Each project SHALL show its icon, name, a link to its author, its platforms, its licence, a description, its highlights, its download or store links, a link to its source code, its screenshots with a caption each, and the date its facts were last checked against its repository or website, at most 180 days before the build. A project whose source code is not published yet SHALL say when it will be, in the project's words, in place of its licence and the link to its source code. Within a category, featured projects SHALL come first. The page SHALL say that the projects are made and maintained by their authors, not by the OpenTodo project, and SHALL end with a way to propose a project (an issue on the website repository, and Discord). The list SHALL be defined once in `src/lib/community.ts`, and its screenshots and icons SHALL be copied from each project's repository under its licence, or from its website with its author's permission, with the page saying which, so that no page requests anything from GitHub or the projects' sites. The page SHALL read at 360 px wide and without JavaScript, the galleries scrolling sideways and reachable by keyboard, in light and dark, with no serious or critical accessibility violation.

The Get OpenTodo page, in English and German, SHALL show the featured projects as cards (cover screenshot, icon, name, author, platforms) linking to their entries, with a link to the page. The home page, in every language, SHALL show the same cards inside its paths part from 640 px wide; below 640 px its closing line SHALL link the page, so the home page keeps its five parts and its height limit at 390 px. The footer's Product group SHALL link the page as "Community apps".

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/get/community/` at 360 px wide with JavaScript disabled
- **THEN** they see the note about who makes the projects, the Phone apps category with Dayline then Odot and the Desktop companions category with Buddy for OpenTodo then otclip, each with its author, screenshots, links and checked-on date, without the page scrolling sideways

#### Scenario: A new project
- **WHEN** a project is added to `src/lib/community.ts` with its images in `src/assets/community/` and the site is rebuilt
- **THEN** it appears on `/get/community/` under its category, and on `/get/` and the home page only when it is featured

#### Scenario: Home page on a phone
- **WHEN** the German home page is shown at 390 px wide
- **THEN** its closing line links "Von der Community gemacht" to `/get/community/`, and the page is at most 4220 px tall

#### Scenario: Featured cards
- **WHEN** a visitor opens `/get/` or the home page at 1280 px wide
- **THEN** they see the cards of Dayline and Buddy for OpenTodo, and no card for Odot or otclip

#### Scenario: Source not published yet
- **WHEN** a visitor reads Dayline's entry on `/get/community/`
- **THEN** it says the source code will be published with version 1.0, shows no licence and no Source code link, and says its screenshots come from the project's website with its author's permission
