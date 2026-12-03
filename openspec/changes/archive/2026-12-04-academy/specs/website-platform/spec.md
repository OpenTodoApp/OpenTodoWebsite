## MODIFIED Requirements

### Requirement: Shared layout and navigation
Every page SHALL share one header (Features, Academy, Docs, the Blog while a post exists, the language switch, a Star link and the primary Try the demo) and one footer: the brand line with the language switch, three link groups (Product, Academy, Project), a Community row of text links (Star on GitHub, Sponsor, Buy me a coffee, Discord, X, RSS) and one line of version and licence links. Targets SHALL be defined once in the site constants and checked by the link check. The layout SHALL follow the visitor's colour preference, use the bundle's tokens, typeface and icons, and collapse into a menu below 768 px that works without JavaScript. Below 768 px the footer SHALL be compact: the three link groups as disclosures that open by keyboard and pointer without JavaScript to the same links as the wider footer, the Community row and licence line visible, and every link at least 24 px tall.

#### Scenario: Phone navigation without JavaScript
- **WHEN** a visitor on a 360 px wide screen with JavaScript disabled opens the menu
- **THEN** the navigation links are shown and work

#### Scenario: Colours match the app
- **WHEN** the bundle's accent token changes in a new release and the site is rebuilt
- **THEN** buttons and links on the site use the new value without any edit in this repository

#### Scenario: Header on a laptop
- **WHEN** a visitor opens any page at 1280 px wide with JavaScript disabled
- **THEN** the header shows Features, Academy, Docs and Blog on one line with the language switch, Star and Try the demo, and each link opens its page

#### Scenario: Footer on a phone
- **WHEN** a visitor opens the home page at 390 px wide without JavaScript
- **THEN** the footer is at most 600 px tall, and opening its three groups shows every link of the wider footer

### Requirement: Moved pages keep their addresses
When a page moves or is folded into another, its old address SHALL answer with a permanent redirect to the page that now holds its content, defined in the server configuration. A redirect SHALL lead straight to the final address, never to another redirect. The website checks SHALL fail when a redirect leads to a page or fragment that is not built, when a redirect leads to another redirect, or when a redirect hides a page that is still built. Redirects SHALL work without JavaScript, as they are answered by the server.

#### Scenario: An old index
- **WHEN** a visitor opens `/help/` or `/learn/`
- **THEN** the server answers with one permanent redirect to `/academy/`

#### Scenario: A post folded into a lesson
- **WHEN** a visitor opens `/blog/write-it-the-way-you-say-it/`
- **THEN** the server answers with one permanent redirect to `/academy/get-started/quick-add/`

#### Scenario: Compare is gone
- **WHEN** a visitor opens `/vs/todoist/`
- **THEN** the server answers with a permanent redirect to `/switch/todoist/`

#### Scenario: Developers became Under the hood
- **WHEN** a visitor opens `/developers/`
- **THEN** the server answers with a permanent redirect to `/under-the-hood/`

#### Scenario: A broken redirect
- **WHEN** a redirect in the server configuration names a target that the build does not produce
- **THEN** `npm run check:dist` fails naming the line and the target

#### Scenario: A chain
- **WHEN** a redirect's target is itself redirected
- **THEN** `npm run check:dist` fails naming both lines

### Requirement: Structured data
Pages SHALL carry inline schema.org JSON-LD built from their own data. Every page of the site SHALL carry a WebPage entity (a CollectionPage on a list of pieces, an AboutPage on the About page) with its canonical URL, title, description, language and social image, part of the site's WebSite and published by its Organization; the page entity is built by the shared layout from the page's own title and description, so it stays true without a second edit, and refers to the page's BreadcrumbList when it has one. In addition:
- the home page: a WebSite, an Organization (name, address, logo, the repository, X and Discord) and a SoftwareApplication with the bundle's version, the operating systems, the licence and an offer of price 0;
- how-tos, guides, toolkit pieces, posts, Academy lessons and ideas: an article entity with author and dates;
- every clip on an Academy page: a VideoObject with its transcript;
- Academy path pages and the Academy home: an ItemList;
- templates: a Dataset with the download;
- pages with a place in the site (posts, switch guides, how-tos, guides, toolkit pieces, lessons, ideas, paths): a BreadcrumbList.

No third-party script SHALL be loaded for it. No rating or user count, and no price other than the free offer, SHALL be stated. Structured data is not shown, so it reads the same at phone width and without JavaScript.

#### Scenario: FAQ questions follow the page
- **WHEN** a how-to is published
- **THEN** its page carries an article entity with its author and dates without a second edit

#### Scenario: A lesson with a clip
- **WHEN** a lesson with one clip is built
- **THEN** its page carries an Article, a BreadcrumbList and a VideoObject whose transcript is the clip's caption text

#### Scenario: Still no third-party scripts
- **WHEN** the website checks scan the built pages
- **THEN** the structured data blocks have no `src` and the script check passes

#### Scenario: A new page
- **WHEN** a page is added that uses the shared layout
- **THEN** it carries a WebPage entity with its own title, description and canonical URL, with no edit to the page for it

### Requirement: Sitemap and robots
The build SHALL write a sitemap index that lists every page of the site meant for search and every documentation page of the pinned bundle, excluding the not-found page and pages marked `noindex`, plus a video sitemap with every Academy clip. `robots.txt` SHALL point at the index.

#### Scenario: Docs in the sitemap
- **WHEN** the site is built
- **THEN** the sitemap lists `/docs/getting-started/` alongside the site's own pages

#### Scenario: New page
- **WHEN** a content entry is added and the site rebuilt
- **THEN** its URL appears in the sitemap without any edit to the sitemap configuration

#### Scenario: Video sitemap
- **WHEN** the site is built with published lessons
- **THEN** the sitemap index lists `/sitemap-video.xml`, which has one entry per clip of a published, indexable lesson or idea
