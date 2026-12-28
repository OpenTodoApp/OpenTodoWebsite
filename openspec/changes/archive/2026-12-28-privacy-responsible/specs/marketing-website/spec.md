## MODIFIED Requirements

### Requirement: Impressum
The site SHALL have an Impressum (legal notice) at `/impressum/` with the name, postal address and email address of who is responsible for it, as the maintainer gave them, from one place in the site constants. Every page SHALL link it as "Impressum" in the last line of the footer, visible at phone width without opening a menu. The email address SHALL be text and a link. The privacy policy SHALL name the same person, address and email, from the same constants, as responsible for the data of the site and the public demo, and link the Impressum. The page SHALL read at 360 px wide and without JavaScript.

#### Scenario: Looking for who runs the site
- **WHEN** a visitor at 360 px, without JavaScript, chooses "Impressum" in the footer of any page
- **THEN** they read the name, the postal address and info@open-todo.app

#### Scenario: Who is responsible for the data
- **WHEN** a visitor at 360 px, without JavaScript, opens the privacy policy
- **THEN** it says who is responsible, with the postal address and info@open-todo.app, and links the Impressum
