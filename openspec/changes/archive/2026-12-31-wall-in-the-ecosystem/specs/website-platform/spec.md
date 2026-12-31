## MODIFIED Requirements

### Requirement: Ecosystem bar
Every page, in every language, SHALL open with one line above the header naming the apps of the OpenTodo ecosystem: the label "The OpenTodo ecosystem" (translated where the chrome is), OpenTodo (marked current), Family, Read and Wall with their marks, and a "How they fit" link to `/ecosystem/`. The apps and addresses SHALL be defined once in the site-wide constants, and the bar SHALL look like the one on Read's website.

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** above the header a line reads "The OpenTodo ecosystem", OpenTodo (current), Family, Read, Wall and "How they fit", Read leads to https://read.open-todo.app and Wall to https://wall.open-todo.app

#### Scenario: German page
- **WHEN** a visitor opens `/de/`
- **THEN** the bar is labelled "Das OpenTodo-Ökosystem" and OpenTodo leads to `/de/`

#### Scenario: Family
- **WHEN** a visitor follows Family in the bar
- **THEN** they land on `https://family.open-todo.app`

### Requirement: Ecosystem bar at phone width
The ecosystem bar SHALL be plain links that work without JavaScript and by keyboard, readable in light and dark. Below 640 px it SHALL show only the apps, centred, and fit at 360 px without horizontal scrolling.

#### Scenario: Phone without JavaScript
- **WHEN** a page is opened at 360 px with JavaScript turned off
- **THEN** the bar shows OpenTodo, Family, Read and Wall centred on one line, each a working link

### Requirement: Ecosystem page
`/ecosystem/` SHALL say what OpenTodo, Family, Read and Wall each are for, what they share, and how they connect, with links to each app's website, demo and source. It SHALL claim for all of them only what is true of all of them, and SHALL name what one of them lacks. At phone width the apps SHALL be stacked, and the page SHALL read without JavaScript. Addresses SHALL come from the site constants; the text is checked against the apps' READMEs when one of the apps releases a change to it.

#### Scenario: From the bar
- **WHEN** a visitor follows "How they fit" on any page
- **THEN** they land on `/ecosystem/`, which says that Family needs an OpenTodo server, and Read and Wall do not

#### Scenario: An old address
- **WHEN** a visitor opens `/de/ecosystem/`
- **THEN** they are sent to `/ecosystem/`
