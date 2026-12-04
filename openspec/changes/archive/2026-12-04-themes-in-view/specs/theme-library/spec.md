## ADDED Requirements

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
