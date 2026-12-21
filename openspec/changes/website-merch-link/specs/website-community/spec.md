# Spec Delta

## ADDED Requirements

### Requirement: Merch shop link
Every page, in every language, SHALL link to the OpenTodo merch shop from the footer's Community list, as a text item named "Merch" after the Sponsor item. The Support page's "If you'd like to help" callout SHALL link the shop in one line that says buying there supports the project. Both SHALL be plain anchors that load nothing from the shop until followed: no script, image, frame or request to a Spreadshop address appears in any built page. The address SHALL be defined once in the site-wide constants so that a changed shop address is one edit that updates every page. The links SHALL read at 360 px wide and without JavaScript, reachable by keyboard with a visible focus state, in light and dark.

#### Scenario: Footer on the home page
- **WHEN** a visitor opens `/` at 360 px wide with JavaScript disabled
- **THEN** the footer's Community list contains "Merch" after "Sponsor", pointing at the shop, and the page requests nothing from a Spreadshop address

#### Scenario: Footer on a translated page
- **WHEN** a visitor opens the German home page
- **THEN** the same shop link is present in the footer

#### Scenario: Support page
- **WHEN** a visitor reads "If you'd like to help" on `/support/`
- **THEN** a line links to the shop and says buying there supports the project
