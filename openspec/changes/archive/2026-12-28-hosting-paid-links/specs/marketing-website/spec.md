## MODIFIED Requirements

### Requirement: Hosting page
The site SHALL have an English page at `/get/run/` titled "Where to run OpenTodo", with a title and meta description, listed in the sitemap and the search index Features and Learn share. Under the title it SHALL say in one line the order of the options, and in one more line that whichever option a person picks needs an `https://` address for the app to install and work offline, linking the installing documentation. It SHALL then show the options as cards, side by side from 768 px wide and one below the other below that, in the order of how much a person looks after themselves, least first: each hosting company on the site-wide list of hosts, then the person's own server. Each card SHALL open with the option's name, whom it suits in a few words, its cost in a few words and its one button, so that the options can be compared at a glance. Every option SHALL show the same facts in the same order: cost and how it is billed, what setup takes, updates, backups, HTTPS and an own domain, and how to leave with the data. Each SHALL have one button and its setup steps, folded under "Set it up" in a way that opens without JavaScript: a hosting company's button SHALL be that host's own deploy button image, linking the host's address kept in its site constant, all of the same height, served by the site so that a visit makes no request to a host before a click; the own server's button SHALL link `/get/run/self-host/`, and the option SHALL also link `/get/`. A host's facts SHALL be that host's own, read from its pages on the day and kept with the date they were checked in one site constant per host, which the page does not show; a host's guide in the app's docs SHALL be linked once it is in the pinned bundle. Beside the link of every host that pays the project a share of its revenue, in its card or its line, the page SHALL say so in one short sentence that starts with "Ad": "Ad: <host> shares part of its revenue with OpenTodo." Whether a host pays SHALL be kept in its site constant, and a host that pays nothing SHALL have no such sentence. Under the options, an "Also hosted by" list SHALL name each host on the site-wide list of other hosts in one line: its name as a text link to the address kept in its site constant, and what it offers and costs in one sentence, with no deploy button and no facts; a host joins either list only on the owner's word. It SHALL NOT call any option recommended, best or the easiest, compare prices, or show a logo other than a host's own deploy button. It SHALL read and link without JavaScript at 360 px wide, in light and dark.

#### Scenario: A visitor who will not run a server
- **WHEN** a visitor on a 360 px wide phone without JavaScript opens `/get/run/`
- **THEN** they see "Where to run OpenTodo", the line on the order, the line on the https address, then PikaPods, InstaPods and their own server one below the other, each card opening with whom it suits, its cost and one button (a host's own deploy button for PikaPods and InstaPods), then the six facts and "Set it up", which opens on a tap, and the page does not scroll sideways

#### Scenario: The same facts in the same order
- **WHEN** a visitor compares two options on `/get/run/`
- **THEN** both show cost and billing, setup, updates, backups, HTTPS and an own domain, and leaving with the data, in that order, and no "checked on" line

#### Scenario: The arrangement is stated
- **WHEN** a visitor reads `/get/run/`
- **THEN** PikaPods and InstaPods each say under their button "Ad: <host> shares part of its revenue with OpenTodo.", Werkstatt says it at the end of its line, and the own server says nothing of the kind

#### Scenario: Own server instead
- **WHEN** a visitor would rather run OpenTodo themselves
- **THEN** the own server option links `/get/run/self-host/` and `/get/`, which cover Docker, Raspberry Pi, NAS and server app stores

#### Scenario: A host is added to the list
- **WHEN** the owner adds a hosting company to the site-wide list with its facts and the site is rebuilt
- **THEN** `/get/run/` shows it as one more option with the same facts, button and steps

#### Scenario: A host's own deploy button
- **WHEN** a visitor opens `/get/run/`
- **THEN** PikaPods and InstaPods each show their own deploy button, served from the site, linking the address in the host's site constant (InstaPods through the project's referral address), and the page loads nothing from either host

#### Scenario: Other hosts
- **WHEN** a visitor reads past the options on `/get/run/`
- **THEN** "Also hosted by" lists Werkstatt in one line, its name linking its address with the project's partner code and the line ending with its "Ad" sentence, and Werkstatt has no card, button or facts
