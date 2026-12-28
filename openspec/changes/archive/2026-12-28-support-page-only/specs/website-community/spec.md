## MODIFIED Requirements

### Requirement: Support page
The site SHALL have an English page at `/support/` that shows the maintainer's approved text about why OpenTodo stays free, what he promises and how to help, without changing its wording. It SHALL show no costs of the project. The promises SHALL be an ordered list, and the sponsor links buttons: "Sponsor on GitHub" and "Buy me a coffee" once, in the opening section, and the Discord button with the other ways to help. Among the other ways to help, the page SHALL name hosting on PikaPods, in the line "Host on PikaPods: part of what you pay goes to the project." linking PikaPods' OpenTodo page from the site-wide constants. The sponsor, coffee and Discord addresses SHALL come from the site-wide constants. The buttons SHALL be drawn by the site, loading nothing from GitHub, Buy Me a Coffee or Discord. The page SHALL read at 360 px wide and without JavaScript, in light and dark, with no serious or critical accessibility violation.

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/support/` at 360 px wide with JavaScript disabled
- **THEN** they see the title "Support OpenTodo", the Sponsor on GitHub and Buy me a coffee buttons, five numbered promises and the Discord button, and no costs, without sideways scrolling

#### Scenario: Changed sponsor address
- **WHEN** the sponsor address in the site-wide constants changes and the site is rebuilt
- **THEN** every Sponsor on GitHub button carries the new address

#### Scenario: Hosting as a way to help
- **WHEN** a visitor reads the section about helping
- **THEN** one of the other ways to help says "Host on PikaPods: part of what you pay goes to the project." and links PikaPods' OpenTodo page

### Requirement: Ways to the support page
The support page SHALL be the only page that asks for support. Every page SHALL link to `/support/` from the footer's Project group as a plain text link "Support OpenTodo"; the footer SHALL NOT link GitHub Sponsors, Buy me a coffee or the merch shop. The header SHALL carry no support pill or button. The closing call to action of blog posts and blog listings SHALL be their one action, with no support line; the home page's closing line (the latest posts, the star) SHALL end with a plain text link "Support OpenTodo", in the page's language, leading to `/support/`; other content pages SHALL NOT ask for support. The About page's licence section SHALL link to `/support/` as "Support OpenTodo", and the Support page SHALL say that both ways to give take a one-off amount or a monthly membership. This stays true because the footer and the closing call to action are shared components, checked by `npm test`. The footer SHALL fit without sideways scrolling from 360 px, without JavaScript.

#### Scenario: Navigation on a phone
- **WHEN** a visitor opens any page at 360 px wide without JavaScript and opens the footer's Project group
- **THEN** it lists "Support OpenTodo", leading to `/support/`, and the Community row shows Discord, X and RSS, with no sponsor, coffee or shop link

#### Scenario: End of a guide
- **WHEN** a visitor reaches the end of a guide, and then the end of a blog post
- **THEN** each ends with one action and no support line

#### Scenario: End of the home page
- **WHEN** a visitor reaches the end of the home page, in English or in German, at 360 px wide without JavaScript
- **THEN** the line under the latest posts links the blog, the star and "Support OpenTodo" ("OpenTodo unterstützen" in German), leading to `/support/`, and no other part of the page asks for support

### Requirement: Buy Me a Coffee first
On the support page, Buy Me a Coffee SHALL come before GitHub Sponsors in the button row. The wording and the addresses of both SHALL stay as they are, from the site-wide constants. The row SHALL read at 360 px wide without JavaScript.

#### Scenario: Support page buttons
- **WHEN** a visitor opens `/support/` at 360 px wide without JavaScript
- **THEN** the button row shows "Buy me a coffee" before "Sponsor on GitHub"

#### Scenario: Footer and blog posts
- **WHEN** a visitor reaches the footer of any page, or the end of a blog post
- **THEN** neither offers Buy me a coffee nor GitHub Sponsors

### Requirement: Merch shop link
The Support page's "Other ways to help" SHALL link the OpenTodo merch shop in one line that says buying there supports the project; no other page SHALL link it. The link SHALL be a plain anchor that loads nothing from the shop until followed: no script, image, frame or request to a Spreadshop address appears in any built page. The address SHALL be defined once in the site-wide constants so that a changed shop address is one edit. The link SHALL read at 360 px wide and without JavaScript, reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer does not link the shop, and the page requests nothing from a Spreadshop address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the German home page
- **THEN** the footer does not link the shop either

#### Scenario: Support page
- **WHEN** a visitor reads "Other ways to help" on `/support/`
- **THEN** a line links to the shop and says buying there supports the project
