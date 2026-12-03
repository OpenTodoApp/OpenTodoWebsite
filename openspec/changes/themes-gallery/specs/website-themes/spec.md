# Spec Delta

## Purpose

Gives people one place on the website to find OpenTodo themes and add one to their own OpenTodo in a click. The app's Browse themes link always lands on a working page.

## ADDED Requirements

### Requirement: Themes page
The site SHALL have an English page at `/themes/`, titled "Themes", listed in the sitemap and the site search. While the pinned bundle has no theme kit, it SHALL say how to get themes in the pinned release: the built-in catalogue, the theme editor and importing a file. Each way links its section of the bundle's themes docs. Phone width, no JavaScript: below.

#### Scenario: Browse themes before the kit is pinned
- **WHEN** a visitor follows the app's Browse themes link to `/themes/#from=https%3A%2F%2Ftodo.example.com` while the pinned bundle is v1.13.3
- **THEN** the page answers 200, shows "Themes" and the three ways to get themes in that release, each linking `/docs/themes/` at its section

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/themes/` at 360 px wide with JavaScript disabled
- **THEN** every way and link is shown and works, and the page does not scroll sideways

#### Scenario: Stays true
- **WHEN** the pin moves to a release whose themes docs drop a section the page links
- **THEN** the link check fails naming the page and the missing anchor

### Requirement: Theme gallery
When the pinned bundle carries a theme kit, `/themes/` SHALL list every theme of the pinned theme library as a card. Each card SHALL show a preview drawn from the tokens the kit derives, the theme's name, its kind (light, dark or pair), its author and whether it passes the kit's contrast check. Static pages `/themes/light/`, `/themes/dark/` and `/themes/pairs/` SHALL filter by kind. Cards SHALL stack below 600 px and the filters SHALL be links that work without JavaScript.

#### Scenario: A new theme in the library
- **WHEN** the `themes.json` pin moves to a library release that adds "Fern", a light and dark pair
- **THEN** after a rebuild `/themes/` and `/themes/pairs/` show Fern with its preview and its author, with no other edit

#### Scenario: Same colours as the app
- **WHEN** a theme card is built
- **THEN** its preview colours are the tokens the pinned kit derives for that theme document, so the app of that release shows the same colours

#### Scenario: Empty library
- **WHEN** the pinned theme library has no themes
- **THEN** `/themes/` shows the ways to get themes in the pinned release and how to submit one, and no empty grid

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/themes/dark/` at 360 px wide with JavaScript disabled
- **THEN** only dark themes are listed, one card per row, each linking its page

### Requirement: Theme page
Every theme in the library SHALL have a page at `/themes/<slug>/` showing:
- its preview in light and dark, or on its one side;
- its contrast result from the kit, with each failing pair named;
- author, licence and source, from the library's metadata;
- Download file, Copy theme link and Open in your OpenTodo.

The page SHALL carry a BreadcrumbList. At 360 px and without JavaScript every fact and the download SHALL show and work.

#### Scenario: A pair
- **WHEN** a visitor opens the page of a light and dark pair
- **THEN** both sides are previewed and the theme link carries both documents

#### Scenario: Without JavaScript
- **WHEN** a visitor opens a theme page with JavaScript disabled
- **THEN** Download file works, the theme link is shown as selectable text, and the page says to paste it in Settings › Appearance › Paste theme

#### Scenario: Credits stay true
- **WHEN** the library changes a theme's licence
- **THEN** the theme page shows the new licence after the pin moves, with no edit in this repository

### Requirement: Open in your OpenTodo
With JavaScript, each theme SHALL offer "Open in <host>", linking `https://<host>/theme#t=<payload>` where the payload is the kit's theme link for that theme. The host SHALL come from a `from` fragment the app passed, or from an address the visitor enters. Only an http or https origin, with no path, user or query, SHALL be accepted. Without a known host the button SHALL ask "Where is your OpenTodo?".

#### Scenario: Arriving from the app
- **WHEN** a visitor arrives at `/themes/#from=https%3A%2F%2Ftodo.example.com` and opens the Nord page
- **THEN** the button reads "Open in todo.example.com" and links `https://todo.example.com/theme#t=1.` followed by Nord's payload

#### Scenario: A malformed origin
- **WHEN** the fragment is `#from=javascript%3Aalert(1)` or carries a path
- **THEN** no host is taken, the button asks for the address, and nothing is stored

#### Scenario: Phone
- **WHEN** a visitor on a 360 px wide phone enters `todo.example.com`
- **THEN** the button becomes "Open in todo.example.com" and the address field does not make the page scroll sideways

### Requirement: Remembered instance stays on the device
The instance the visitor chose SHALL be kept only in the browser's storage and shown on every themes page as "Opening themes in <host>", with Change and Forget actions. It SHALL NOT be sent to any server, put in a query string, or recorded by analytics. Without storage, choosing a host SHALL still work for the current page.

#### Scenario: Forget
- **WHEN** a visitor chooses Forget
- **THEN** the stored host is removed and the buttons ask for the address again

#### Scenario: Private window
- **WHEN** storage is unavailable
- **THEN** a host from `#from` or the field still sets the buttons on the current page, and no error is shown

### Requirement: Theme links stay private on the website
Theme and instance data on themes pages SHALL travel only in URL fragments. The site's analytics SHALL record the path without the fragment. Themes pages SHALL make no request other than to the site and the self-hosted analytics.

#### Scenario: Analytics
- **WHEN** a visitor opens `/themes/#from=https%3A%2F%2Ftodo.example.com`
- **THEN** the analytics request records `/themes/` and contains neither `todo.example.com` nor `from=`

#### Scenario: Requests
- **WHEN** `npm run test:browser` opens a theme page and chooses Open
- **THEN** no request leaves for another origin than the site and the analytics before the visitor follows the link

### Requirement: Pinned and checked theme library
Themes SHALL come only from a release of `OpenTodoApp/themes` pinned in the repository and checked against its `SHA256SUMS`. The build SHALL NOT call GitHub for anything else. The kit SHALL validate each theme. A theme the kit refuses, or one without author and licence, SHALL fail the build naming the file.

#### Scenario: An invalid theme
- **WHEN** the pinned library holds a theme whose canvas is `blue`
- **THEN** the build fails naming the file and the kit's error code and path

#### Scenario: A tampered download
- **WHEN** the library archive's checksum does not match `SHA256SUMS`
- **THEN** the build fails and names the archive

### Requirement: Themes in the site's navigation
The features overview SHALL link `/themes/` in a "Make it yours" group beside Templates. The footer's Product group SHALL link it. Every themes page SHALL mark Features as the current header item. The links SHALL work at 360 px without JavaScript.

#### Scenario: From Features
- **WHEN** a visitor opens `/features/` on a phone without JavaScript
- **THEN** a "Make it yours" group links Themes and Templates, and both open

#### Scenario: Current item
- **WHEN** a visitor opens `/themes/nord/`
- **THEN** the header's Features link is marked as the current page
