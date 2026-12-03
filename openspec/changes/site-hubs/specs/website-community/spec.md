# Spec Delta

## MODIFIED Requirements

### Requirement: Where to ask a question
The About page's "Who makes it" section SHALL name the Discord server as the place for questions and conversation, and the issue tracker as the place for bug reports and ideas, each as a link, and SHALL show the Discord button. The Academy home's "Something is wrong" section (which took over the Learn page's and, before it, the Help page's) SHALL offer the Discord server as a way to ask before opening an issue, as a link in its introduction and as the Discord button. Both pages SHALL read the same site-wide constants as the footer and SHALL read at 360 px wide without JavaScript.

#### Scenario: About page
- **WHEN** a visitor reads "Who makes it" on `/about/`
- **THEN** one list item links to the Discord server for questions and one links to the issue tracker for bug reports, security reports are still directed to email, and the Discord button is shown

#### Scenario: Help page
- **WHEN** a visitor reads "Something is wrong" on `/learn/` (the old `/help/` and `/academy/` redirect there) without JavaScript
- **THEN** its introduction links to the Discord server and to the issue tracker, in that order, and the Discord button follows it

## ADDED Requirements

### Requirement: Discord button on support and help
The Support page and the Learn home's "Something is wrong" section SHALL show the Discord button, with one sentence in a first-person-plural voice on what people find there. The home page and the closing call to action of content pages SHALL NOT show it, since every footer links Discord. The text SHALL make no claim about the app that needs a docs link. It SHALL read at 360 px wide without JavaScript.

#### Scenario: Asking from Learn
- **WHEN** a visitor reads "Something is wrong" on `/learn/` at 360 px wide without JavaScript
- **THEN** the Discord button is shown and opens the invite

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** no Discord button or community section is shown above the footer

## REMOVED Requirements

### Requirement: Community invitation on the home page and at the end of content pages
**Reason**: The home page goes down to five parts (audit finding 3). The community section was the seventh of nine, and every footer already links Discord.
**Migration**: The ADDED requirement "Discord button on support and help" keeps the button where people come with a question. The footer's Community row links Discord on every page.
