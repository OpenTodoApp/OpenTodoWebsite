# theme-library Specification

## Purpose
Defines the website's theme gallery at /themes/: the themes from the OpenTodoApp/themes repository, previewed with the pinned release's theme kit, filtered by light and dark, and opened in a visitor's own OpenTodo in one click or downloaded, so people can find a theme and use it without copying files by hand.

## Requirements

### Requirement: Theme gallery
The site SHALL list the themes of the pinned commit of `OpenTodoApp/themes` at `/themes/`: featured first in `featured.json` order, then newest by `added`, then by name. Each card SHALL show a preview coloured by the theme's tokens as the pinned release derives them, its name, its author and whether it is light, dark or both. Filters SHALL narrow the list to light, dark, or light and dark, each as its own page at `/themes/kind/<light|dark|both>/`.

#### Scenario: Featured first
- **WHEN** a visitor opens `/themes/`
- **THEN** the featured themes come first, then the others newest first

#### Scenario: Filter
- **WHEN** a visitor chooses Dark
- **THEN** `/themes/kind/dark/` lists only the themes that have a dark side

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/themes/` on a 360 px screen with JavaScript disabled
- **THEN** every theme is listed with its preview and links to its page, and the filters work as links

### Requirement: Theme page
Each theme SHALL have a page at `/themes/<slug>/` with a larger preview (a Light and Dark switch when it has both sides), its author, licence, source when given, and the day it was added. Every value SHALL come from the theme's documents and `meta.json` at the pinned commit.

#### Scenario: A pair
- **WHEN** a visitor opens the page of a theme with light and dark sides and chooses Dark
- **THEN** the preview shows the dark side's colours

#### Scenario: Phone without JavaScript
- **WHEN** the page is opened on a 360 px screen with JavaScript disabled
- **THEN** the preview of each side, the credits and the Download links are shown and work

### Requirement: Getting a theme into the app
A theme page SHALL offer Open in, which links to `<instance origin>/theme#t=<payload>`; Copy theme, which copies the page's address with `#t=<payload>`; and Download, which serves each side's document as written. The payload SHALL be the pinned release's theme link payload of the theme's documents, so the app opens it unchanged.

#### Scenario: Open in a known instance
- **WHEN** the browser knows the instance `https://todo.example.org` and the visitor chooses Open in todo.example.org
- **THEN** the instance opens at `/theme` with the theme in the fragment, and its Add theme sheet shows the theme

#### Scenario: Copy and paste
- **WHEN** a visitor chooses Copy theme and presses Paste theme in the app
- **THEN** the app's Add theme sheet shows the theme

### Requirement: Instance address
The site SHALL learn the visitor's instance from a `#from=<origin>` fragment on a `/themes/` page, accepting only an `http` or `https` origin and then removing the fragment from the address, or from an address the visitor types. It SHALL keep only that origin, in this browser's `localStorage`, and send it nowhere. The privacy page SHALL say so.

#### Scenario: From the app
- **WHEN** a visitor arrives from the app's Browse themes link with `#from=https%3A%2F%2Ftodo.example.org`
- **THEN** the address bar shows `/themes/` without the fragment and each theme page offers Open in todo.example.org

#### Scenario: Not an address
- **WHEN** the fragment holds `#from=javascript%3Aalert(1)`
- **THEN** nothing is stored and no Open in link uses it

#### Scenario: No address yet
- **WHEN** a visitor chooses Open in on a browser that knows no instance
- **THEN** a field asks for the address, and the theme opens there once it is given

### Requirement: The library is pinned and checked
The build SHALL read the themes from the commit named in `themes.json`, and SHALL fail, naming the file, when a document is refused by the pinned release's theme kit, has a contrast failure, or does not fit in one theme link, or when the pinned bundle has no theme kit.

#### Scenario: A refused theme
- **WHEN** the pinned commit holds a document the pinned release refuses
- **THEN** the build fails and names that document and the refusal code

#### Scenario: Old bundle
- **WHEN** `bundle.json` pins a release without `theme-kit/`
- **THEN** the build fails and says the theme pages need a release with the theme kit

### Requirement: Themes in view
The home page SHALL show, inside its pillars part, a "Make it yours" link to `/themes/` with swatches of the first three themes of the library in its order, in every language the home page is published in. The Features page SHALL open with a "Make it yours" section showing the first three themes as cards, a link to all themes and one to the templates, and its sidebar SHALL list Themes and Templates. The home page SHALL keep its five parts and its height limit at 390 px.

#### Scenario: From the home page
- **WHEN** a visitor scrolls the English home page past the three pillars
- **THEN** a Make it yours row shows three theme swatches and Browse themes, which opens `/themes/`

#### Scenario: On a phone
- **WHEN** the French home page is shown at 390 px wide
- **THEN** the Make it yours row shows its title, the swatches and the link, and the page is at most 4220 px tall

#### Scenario: From the Features page
- **WHEN** a visitor opens `/features/`
- **THEN** the first section is Make it yours with three theme cards, All themes and Templates for projects, and the sidebar lists Themes and Templates
