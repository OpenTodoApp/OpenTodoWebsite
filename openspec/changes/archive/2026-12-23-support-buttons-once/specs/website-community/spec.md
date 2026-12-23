## MODIFIED Requirements

### Requirement: Support page
The site SHALL have an English page at `/support/` that shows the maintainer's approved text about why OpenTodo stays free, what he promises, what it costs to run and how to help, without changing its wording. The promises SHALL be an ordered list, the costs a table with a header row, and the sponsor links buttons: "Sponsor on GitHub" and "Buy me a coffee" once, in the opening section, and the Discord button with the other ways to help. Among the other ways to help, the page SHALL name hosting on PikaPods, in the line "Host on PikaPods: part of what you pay goes to the project." linking PikaPods' OpenTodo page from the site-wide constants. The sponsor, coffee and Discord addresses SHALL come from the site-wide constants. The buttons SHALL be drawn by the site, loading nothing from GitHub, Buy Me a Coffee or Discord. The costs are the project's own and SHALL stay in the currency the maintainer wrote them in; when they change, the maintainer's text and the page change together. The page SHALL read at 360 px wide and without JavaScript, in light and dark, with no serious or critical accessibility violation.

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/support/` at 360 px wide with JavaScript disabled
- **THEN** they see the title "Support OpenTodo", the Sponsor on GitHub and Buy me a coffee buttons, five numbered promises, the cost table and the Discord button, without sideways scrolling

#### Scenario: Changed sponsor address
- **WHEN** the sponsor address in the site-wide constants changes and the site is rebuilt
- **THEN** every Sponsor on GitHub button carries the new address

#### Scenario: Hosting as a way to help
- **WHEN** a visitor reads the section about helping
- **THEN** one of the other ways to help says "Host on PikaPods: part of what you pay goes to the project." and links PikaPods' OpenTodo page

### Requirement: Buy Me a Coffee first
Wherever the site offers both Buy Me a Coffee and GitHub Sponsors, Buy Me a Coffee SHALL come first: in the button row of the support page, in the footer's Community row, and in the support line at the end of blog posts and blog listings. The wording and the addresses of both SHALL stay as they are, from the site-wide constants.

#### Scenario: Support page buttons
- **WHEN** a visitor opens `/support/` at 360 px wide without JavaScript
- **THEN** the button row shows "Buy me a coffee" before "Sponsor on GitHub"

#### Scenario: Footer and blog posts
- **WHEN** a visitor reaches the footer of any page, or the end of a blog post
- **THEN** the Buy me a coffee link comes before the GitHub Sponsors link

### Requirement: Merch shop link
Every page, in every language, SHALL link to the OpenTodo merch shop from the footer's Community list, as a text item named "Merch" after the Sponsor item. The Support page's "Other ways to help" SHALL link the shop in one line that says buying there supports the project. Both SHALL be plain anchors that load nothing from the shop until followed: no script, image, frame or request to a Spreadshop address appears in any built page. The address SHALL be defined once in the site-wide constants so that a changed shop address is one edit that updates every page. The links SHALL read at 360 px wide and without JavaScript, reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer's Community list contains "Merch" after "Sponsor", pointing at the shop, and the page requests nothing from a Spreadshop address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the German home page
- **THEN** the same shop link is present in the footer

#### Scenario: Support page
- **WHEN** a visitor reads "Other ways to help" on `/support/`
- **THEN** a line links to the shop and says buying there supports the project
