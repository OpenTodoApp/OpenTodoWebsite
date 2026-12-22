# Spec Delta

## MODIFIED Requirements

### Requirement: OpenTodoFamily page
The site SHALL have an English page at `/get/family/`, titled "OpenTodoFamily", owned by Get OpenTodo and opened by the header's announcement link, that shows in this order:
1. its icon, name and one line in the app's own words, a "New" mark, and links to the demo, the install guide and the source code;
2. its screenshots, each with a caption, in a gallery that scrolls sideways;
3. what it is: a separate, optional app for people who live together, with Today, Lists (shopping first), Meals and Home;
4. why it was made, in the words of the project's plan (the home belongs to everyone, and so does remembering it; things are taken, not handed out; no blame);
5. how it relates to OpenTodo: everything stays in a workspace of the visitor's own OpenTodo server, linked to the workspaces documentation of the pinned release, so a chore taken in one app is in the other; it runs as its own server beside OpenTodo (Docker), on Unraid from Apps (Community Applications) with OpenTodo beside it, linked to its platform guide, needs OpenTodo 1.18 or later, and leaving it keeps all the data readable in OpenTodo;
6. that it is early work, made by the OpenTodo project, under AGPL-3.0, and the date its facts were last checked against its repository, at most 180 days before the build.

The facts SHALL be defined once in `src/lib/family.ts` and come from its repository (README, install guide, plan); the screenshots SHALL be taken from its demo and stored in `src/assets/family/`, so that the page requests nothing from the demo or GitHub. The page SHALL read at 360 px wide and without JavaScript, in light and dark, the gallery reachable by keyboard, with no serious or critical accessibility violation. Its breadcrumbs SHALL read OpenTodo, Get OpenTodo, OpenTodoFamily.

#### Scenario: Reading the page on a phone
- **WHEN** a visitor opens `/get/family/` at 360 px wide with JavaScript disabled
- **THEN** they see the name with the New mark, the Try the demo link, the screenshots scrolling sideways, and the sections on what it is, why, how it relates to OpenTodo and that it is early work, without the page scrolling sideways

#### Scenario: Hosted on its own
- **WHEN** a visitor reads how OpenTodoFamily relates to OpenTodo
- **THEN** the page says it needs an OpenTodo server of version 1.18 or later and runs as a server of its own, and links the install guide in its repository

#### Scenario: Facts get old
- **WHEN** the date in `src/lib/family.ts` is more than 180 days before the build
- **THEN** the build fails, naming the file

#### Scenario: Installing on Unraid
- **WHEN** a visitor with an Unraid server reads how OpenTodoFamily relates to OpenTodo
- **THEN** the page says that both OpenTodoFamily and OpenTodo are in Unraid's Apps, and links the platform guide in its repository for other platforms
