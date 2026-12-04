# website-docs Specification

## Purpose
Presents the app's documentation on the website as part of the site: one header and footer, one way to move through the Docs on every screen size, and user help kept apart from contributor material.

## Requirements

### Requirement: Docs in the site's layout
When the pinned bundle carries `docs-content/`, every Docs page SHALL be built inside the site's shared layout, header and footer included, with Docs marked current. Its content, title, description and links SHALL come only from the bundle, unchanged. The site SHALL derive nothing about the app on its own. Pages SHALL read at 360 px wide without JavaScript.

#### Scenario: Same header as the rest of the site
- **WHEN** a visitor opens `/docs/getting-started/` at 1280 px wide
- **THEN** the header shows Features, Learn, Get OpenTodo, Blog and Docs with Docs marked current, exactly as on `/features/`

#### Scenario: A new release
- **WHEN** the pin moves to a release whose bundle adds a Docs page
- **THEN** the page is built under `/docs/<slug>/` in the site's layout, with no edit in this repository

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens any Docs page at 360 px wide with JavaScript disabled
- **THEN** the content, breadcrumb and previous/next links show and work, and nothing scrolls sideways

### Requirement: Docs page layout
Each Docs page SHALL show:
- from 1024 px wide: a sidebar of the Docs tree with the current page marked, and the content;
- from 1280 px wide: "On this page" beside the content; below 1280 px, "On this page" above the content as a closed disclosure;
- a breadcrumb "Docs / <entry point> / <page>";
- the pinned version;
- previous and next pages from the tree's order.

The tree and order SHALL come from the bundle's `docs-content/nav.json`.

#### Scenario: Current page in the tree
- **WHEN** a visitor opens `/docs/assistant-answers/` at 1280 px wide
- **THEN** the sidebar marks "Answers that show your tasks" as current inside its entry point, and the breadcrumb names the same entry point

#### Scenario: Version follows the pin
- **WHEN** the pin moves from v1.14.0 to v1.15.0
- **THEN** every Docs page shows v1.15.0, with no edit in this repository

### Requirement: Docs menu on phones
Below 1024 px, where the sidebar is not shown, each Docs page SHALL show a "Docs menu" button above the content. It opens the full Docs tree and the Docs search as a disclosure, by keyboard and pointer, without JavaScript (the search box needs JavaScript and is hidden without it). Every link in it SHALL be at least 24 px tall.

#### Scenario: Finding another page on a phone
- **WHEN** a visitor at 360 px wide without JavaScript opens "Docs menu" on `/docs/assistant-answers/`
- **THEN** the Docs tree shows every group and page, the current page is marked, and following "Backups" opens that page

#### Scenario: Search on a phone
- **WHEN** a visitor at 390 px wide with JavaScript opens "Docs menu" and types "backup"
- **THEN** matching Docs pages are listed from the site's search index, and no request leaves the site

### Requirement: User help and contributor material apart
`/docs/` SHALL hold only pages the bundle marks for users. Pages it marks for contributors, and the HTTP API guide, SHALL be built at `/developers/docs/<slug>/` in the same layout, with Docs marked current, linked from the Developers page under "Contribute and internals". Their `/docs/` addresses redirect once, and every link the site builds to their old address points at the new one.

#### Scenario: Contributor page
- **WHEN** the bundle marks `contributing/first-contribution` for contributors and a visitor opens `/docs/contributing/first-contribution/`
- **THEN** one permanent redirect takes them to `/developers/docs/contributing/first-contribution/`, which shows the page with the Developers breadcrumb

#### Scenario: User help tree
- **WHEN** a visitor opens the Docs sidebar
- **THEN** it lists no Internals or Contributing group

#### Scenario: The HTTP API guide
- **WHEN** a visitor opens `/docs/api/`
- **THEN** one permanent redirect takes them to `/developers/docs/api/`, the guide beside the generated API reference at `/developers/api/`
