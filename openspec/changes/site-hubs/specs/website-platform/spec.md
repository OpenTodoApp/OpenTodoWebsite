# Spec Delta

## MODIFIED Requirements

### Requirement: Shared layout and navigation
Every page SHALL share one header and one footer. The header is as "Five-destination navigation" states. The footer has:
- the brand line, with the language switch and a Star link to the app repository;
- four link groups:
  - **Product**: Features, Themes, Templates, Get OpenTodo, Changelog;
  - **Learn**: Learn, Moving from another app, Docs, Blog;
  - **Developers**: Developers, API reference, Build your own client, Demo status;
  - **Project**: About, Support OpenTodo, Security, Accessibility, Privacy, Press kit;
- a Community row of text links: Discord, Sponsor, Buy me a coffee, X, RSS;
- one line of version and licence links.

A footer link SHALL be left out while its target is not built. Targets SHALL be defined once in the site constants and checked by the link check. The layout SHALL follow the visitor's colour preference, use the bundle's tokens, typeface and icons, and collapse into a menu below 768 px that works without JavaScript.

Below 768 px the footer SHALL be compact:
- the four link groups as disclosures that open by keyboard and pointer without JavaScript, to the same links as the wider footer;
- the brand line, the Community row and the licence line visible;
- every link at least 24 px tall.

#### Scenario: Phone navigation without JavaScript
- **WHEN** a visitor on a 360 px wide screen with JavaScript disabled opens the menu
- **THEN** the five destinations are shown and work

#### Scenario: Colours match the app
- **WHEN** the bundle's accent token changes in a new release and the site is rebuilt
- **THEN** buttons and links on the site use the new value without any edit in this repository

#### Scenario: Header on a laptop
- **WHEN** a visitor opens any page at 1280 px wide with JavaScript disabled
- **THEN** the header shows Features, Learn, Get OpenTodo, Blog and Docs on one line with Try the demo, and each link opens its page

#### Scenario: Footer on a phone
- **WHEN** a visitor opens the home page at 390 px wide without JavaScript
- **THEN** the footer is at most 600 px tall, the language switch and Star are on the brand line, and opening its four groups shows every link of the wider footer

#### Scenario: A release without an API description
- **WHEN** the pinned bundle has no `api/openapi.json`
- **THEN** the Developers group lists no API reference link and the link check passes

### Requirement: Moved pages keep their addresses
When a page moves or is folded into another, its old address SHALL answer with a permanent redirect, defined in the server configuration, to the page that now holds its content. A redirect SHALL lead straight to the final address, never to another redirect. The website checks SHALL fail when:
- a redirect leads to a page or fragment that is not built;
- a redirect leads to another redirect;
- a redirect hides a page that is still built.

Redirects SHALL work without JavaScript, as the server answers them.

#### Scenario: An old index
- **WHEN** a visitor opens `/help/` or `/academy/`
- **THEN** the server answers with one permanent redirect to `/learn/`

#### Scenario: A lesson keeps its place
- **WHEN** a visitor opens `/academy/get-started/quick-add/`
- **THEN** one permanent redirect takes them to `/learn/get-started/quick-add/`

#### Scenario: A post folded into a lesson
- **WHEN** a visitor opens `/blog/write-it-the-way-you-say-it/`
- **THEN** the server answers with one permanent redirect to `/learn/get-started/quick-add/`

#### Scenario: A how-to moves into the library
- **WHEN** a visitor opens `/how-to/add-a-passkey/`
- **THEN** one permanent redirect takes them to `/learn/library/how-tos/add-a-passkey/`

#### Scenario: Getting OpenTodo
- **WHEN** a visitor opens `/start/`, `/install/`, `/hosting/` or `/apps/#computer`
- **THEN** each answers with one permanent redirect to `/get/`, `/get/`, `/get/run/` and `/get/apps/#computer` respectively

#### Scenario: Compare is gone
- **WHEN** a visitor opens `/vs/todoist/`
- **THEN** the server answers with one permanent redirect to `/learn/library/switch/todoist/`

#### Scenario: Developers became Under the hood
- **WHEN** a visitor opens `/under-the-hood/`, the page that took over `/developers/` before this change
- **THEN** the server answers with one permanent redirect to `/developers/`, which is a page again, not a redirect

#### Scenario: A broken redirect
- **WHEN** a redirect in the server configuration names a target that the build does not produce
- **THEN** `npm run check:dist` fails naming the line and the target

#### Scenario: A chain
- **WHEN** a redirect's target is itself redirected
- **THEN** `npm run check:dist` fails naming both lines

## ADDED Requirements

### Requirement: One notice at a time
A page SHALL show at most one notice above the header, such as the survey strip or a time-limited announcement. When two are due at once, only the one with the earlier end date shows. A notice SHALL NOT shift the header out of the first screen at 360 px wide, and closing it SHALL work without JavaScript, as the survey strip's requirement states.

#### Scenario: Two notices due
- **WHEN** the survey strip and another notice are both within their dates at build time
- **THEN** every page shows only the one that ends first

#### Scenario: Phone
- **WHEN** a visitor opens any page at 360 px wide while a notice shows
- **THEN** the notice and the whole header fit within the first 160 px of the page
