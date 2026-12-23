## ADDED Requirements

### Requirement: Ecosystem page
`/ecosystem/` SHALL say what OpenTodo, Family and Read each are for, what they share, and how they connect, with links to each app's website, demo and source. It SHALL claim for all three only what is true of all three, and SHALL name what one of them lacks. At phone width the three apps SHALL be stacked, and the page SHALL read without JavaScript. Addresses SHALL come from the site constants; the text is checked against the three READMEs when one of the apps releases a change to it.

#### Scenario: From the bar
- **WHEN** a visitor follows "How they fit" on any page
- **THEN** they land on `/ecosystem/`, which says that Family needs an OpenTodo server and Read does not

#### Scenario: An old address
- **WHEN** a visitor opens `/de/ecosystem/`
- **THEN** they are sent to `/ecosystem/`

## MODIFIED Requirements

### Requirement: Shared layout and navigation
Every page SHALL share one header and one footer. The header is as "Five-destination navigation" states. The footer has:
- the brand line, with the language switch and a Star link to the app repository;
- four link groups:
  - **Product**: Features, Themes, Templates, Get OpenTodo, Changelog;
  - **Learn**: Learn, Moving from another app, Docs, Blog;
  - **Developers**: Developers, API reference, Build your own client, Demo status;
  - **Project**: About, Ecosystem, Support OpenTodo, Security, Accessibility, Privacy, Press kit;
- a Community row of text links: Discord, Sponsor, Buy me a coffee, X, RSS;
- one line of version and licence links.

A footer link SHALL be left out while its target is not built. Targets SHALL be defined once in the site constants and checked by the link check. The layout SHALL follow the visitor's colour preference, use the bundle's tokens, typeface and icons, and collapse into a menu below 768 px that works without JavaScript.

Below 768 px the footer SHALL be compact:
- the four link groups as disclosures that open by keyboard and pointer without JavaScript, to the same links as the wider footer;
- the brand line, the Community row and the licence line visible;
- every link at least 24 px tall.

#### Scenario: Phone navigation without JavaScript
- **WHEN** a visitor on a 360 px wide screen with JavaScript disabled opens the menu
- **THEN** the header's destinations are shown and work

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

### Requirement: Structure checks
`npm run check:dist` SHALL fail, naming the page and the rule, when the built site breaks one of the structure rules below.

1. **Top-level sections.** A built page sits under a first path segment not in this list: `features`, `themes`, `learn`, `get`, `blog`, `changelog`, `docs`, `developers`, `about`, `ecosystem`, `support`, `security`, `privacy`, `accessibility`, `press-kit`, `status`, plus the language prefixes `de`, `fr`, `it`, `es`, `pt`, `zh` and `nl`. The check reads the list from this paragraph, so adding a section is a change to this requirement.
2. **Header.** The header has more than seven links, a page marks more than one as current, or a page under a hub's prefixes marks none.
3. **Shared chrome.** A page lacks the site's shared header or footer. Docs served as shipped are exempt while the bundle has no `docs-content/`.
4. **Headings.** Two pages share an `<h1>` and the pair isn't declared, with a reason, in `structure-pairs.json`.
5. **Depth.** A page that isn't `noindex` is more than three links from the home page. A Docs or API page is missing from its section's navigation.
6. **Breadcrumbs.** A page's BreadcrumbList starts with a crumb other than its hub.
7. **Languages.** A translated page links the English address of a page built in its own language, or links an English-only page without `hreflang="en"`.

These rules read the built HTML only, so they behave the same at every width and with or without JavaScript.

#### Scenario: A new section
- **WHEN** a change builds a page at `/resources/`
- **THEN** `npm run check:dist` fails naming `/resources/` and the rule "top-level sections", until this requirement's list names `resources`

#### Scenario: Wrong current item
- **WHEN** a template page at `/features/templates/weekly-review/` marks Learn as current
- **THEN** the check fails naming the page, Learn, and the expected item, Features

#### Scenario: A repeated heading
- **WHEN** a new how-to is titled "Calendar sync" while the Docs page `/docs/calendar-sync/` has the same `<h1>`
- **THEN** the check fails naming both pages, until the how-to is retitled or the pair is declared with a reason

#### Scenario: A deep page
- **WHEN** a page is linked only from a page that is itself three links from home
- **THEN** the check fails naming the page and its shortest path

#### Scenario: A German page linking English
- **WHEN** `/de/get/` links `/learn/library/switch/todoist/` while `/de/learn/library/switch/todoist/` is built
- **THEN** the check fails naming the German page and the link to fix

#### Scenario: Docs served as shipped
- **WHEN** the pinned bundle has no `docs-content/` and its Docs carry their own header
- **THEN** the shared-chrome rule skips `/docs/` pages and the other rules still apply to them

### Requirement: Ecosystem bar
Every page, in every language, SHALL open with one line above the header naming the apps of the OpenTodo ecosystem: the label "The OpenTodo ecosystem" (translated where the chrome is), OpenTodo (marked current), Family and Read with their marks, and a "How they fit" link to `/ecosystem/`. The apps and addresses SHALL be defined once in the site-wide constants, and the bar SHALL look like the one on Read's website.

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** above the header a line reads "The OpenTodo ecosystem", OpenTodo (current), Family, Read and "How they fit", and Read leads to https://read.open-todo.app

#### Scenario: German page
- **WHEN** a visitor opens `/de/`
- **THEN** the bar is labelled "Das OpenTodo-Ökosystem" and OpenTodo leads to `/de/`

#### Scenario: Family
- **WHEN** a visitor follows Family in the bar
- **THEN** they land on `https://family.open-todo.app`
