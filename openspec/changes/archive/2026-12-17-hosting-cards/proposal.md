# Proposal: hosting-cards

## Why

`/get/run/` is a wall of text: three columns of six facts each, with the button and the price hidden in the middle of each column. A visitor has to read everything to compare. Werkstatt (https://opentodo.werkstatt.site/), a host that runs a personal OpenTodo its owner can change by asking in plain words, asked to be listed; the owner agreed on 2026-12-17 to list it below the three options.

## What Changes

- Each option is a card. Its top says whom it suits, its cost in a few words ("From $2 a month", "Free") and holds its one button, so the three can be compared at a glance. The six facts follow, unchanged. The setup steps are folded under "Set it up" (`<details>`, readable without JavaScript).
- The three lines on which option suits whom move from under the title into each card; under the title one line says the order.
- Under the options, an "Also hosted by" list names other hosts in one line each, with a text link and no deploy button or facts. Werkstatt is the first, linked through the project's partner code.

Out of scope: the facts themselves, `/get/` and the support page.

## Capabilities

### Modified Capabilities

- `marketing-website`: the Hosting page requirement describes the cards and the list of other hosts.

## Impact

`src/lib/hosting.ts` (a `price` per host, `OTHER_HOSTS`), `src/pages/get/run/index.astro`, `src/styles/site.css`, `scripts/test/hosting.test.mjs`. No dependency, no script.
