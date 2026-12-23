## MODIFIED Requirements

### Requirement: Ecosystem bar
Every page, in every language, SHALL open with one line above the header naming the apps of the OpenTodo ecosystem: the label "The OpenTodo ecosystem" (translated where the chrome is), OpenTodo (marked current), Family and Read with their marks, and a "How they fit" link to the ecosystem page of OpenTodo Read's website. The apps and addresses SHALL be defined once in the site-wide constants, and the bar SHALL look like the one on Read's website.

#### Scenario: Home page
- **WHEN** a visitor opens `/`
- **THEN** above the header a line reads "The OpenTodo ecosystem", OpenTodo (current), Family, Read and "How they fit", and Read leads to https://read.open-todo.app

#### Scenario: German page
- **WHEN** a visitor opens `/de/`
- **THEN** the bar is labelled "Das OpenTodo-Ökosystem" and OpenTodo leads to `/de/`

#### Scenario: Family
- **WHEN** a visitor follows Family in the bar
- **THEN** they land on `https://family.open-todo.app`
