## MODIFIED Requirements

### Requirement: Hosting page
The site SHALL have an English page at `/get/run/` titled "Where to run OpenTodo", with a title and meta description, listed in the sitemap and the search index Features and Learn share. Under the title it SHALL say in at most three short lines which option suits whom, each line linking its option. It SHALL then show the options side by side from 768 px wide and one below the other below that, in the order of how much a person looks after themselves, least first, and SHALL say that this is the order: each hosting company on the site-wide list of hosts, then the person's own server. Every option SHALL show the same facts in the same order: cost and how it is billed, what setup takes, updates, backups, HTTPS and an own domain, and how to leave with the data. Each SHALL have one button and its setup steps: a hosting company's button SHALL be that host's own deploy button image, linking the host's address kept in its site constant, all of the same height, served by the site so that a visit makes no request to a host before a click; the own server's button SHALL link `/get/run/self-host/`, and the option SHALL also link `/get/`. A host's facts SHALL be that host's own, read from its pages on the day and kept with the date they were checked in one site constant per host, which the page does not show; a host's guide in the app's docs SHALL be linked once it is in the pinned bundle. The page SHALL say nothing about any arrangement between a host and the project: no disclosure line and no note. It SHALL NOT call any option recommended, best or the easiest, compare prices, or show a logo other than a host's own deploy button. It SHALL read and link without JavaScript at 360 px wide, in light and dark.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor on a 360 px wide phone without JavaScript opens `/get/run/`
- **THEN** they see "Where to run OpenTodo", the lines on which option suits whom, then PikaPods, InstaPods and their own server one below the other, each with the six facts and one button (a host's own deploy button for PikaPods and InstaPods), and the page does not scroll sideways

#### Scenario: The same facts in the same order
- **WHEN** a visitor compares two options on `/get/run/`
- **THEN** both show cost and billing, setup, updates, backups, HTTPS and an own domain, and leaving with the data, in that order, and no "checked on" line

#### Scenario: The arrangement is stated
- **WHEN** a visitor reads `/get/run/`
- **THEN** no sentence about an arrangement between a host and the project appears; the support page is where the project names what supports it

#### Scenario: Own server instead
- **WHEN** a visitor would rather run OpenTodo themselves
- **THEN** the own server option links `/get/run/self-host/` and `/get/`, which cover Docker, Raspberry Pi, NAS and server app stores

#### Scenario: A host is added to the list
- **WHEN** the owner adds a hosting company to the site-wide list with its facts and the site is rebuilt
- **THEN** `/get/run/` shows it as one more option with the same facts, button and steps

#### Scenario: A host's own deploy button
- **WHEN** a visitor opens `/get/run/`
- **THEN** PikaPods and InstaPods each show their own deploy button, served from the site, linking the address in the host's site constant (InstaPods through the project's referral address), and the page loads nothing from either host
