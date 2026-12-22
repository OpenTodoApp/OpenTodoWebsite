# Proposal

## Why

`/features/integrations/` lists ten features in plain rows, and plugins such as Home Assistant, n8n and Obsidian sit on `/developers/`. A visitor who wants to know "does it work with what I use, and what does that cost my privacy" has to open each docs page. The maintainer wants the integrations shown as well as other open-source task apps show theirs, without copying their table. OpenTodo's own angle is that the server talks only to what is turned on, so the page shows that: which way data goes, what leaves the server and who turns each integration on.

## What Changes

- `/features/integrations/` and `/de/features/integrations/` show an integrations map instead of the rows: what comes into the server, the server itself with what works both ways, and what goes out; each entry links its card below.
- One card per integration, grouped by direction: whether it is built in, an official plugin or a community app; one line; what it works with; what leaves your server; who turns it on; a link to its guide.
- The entries are defined once in `src/lib/integrations.ts`, with a German twin, each naming its docs page of the pinned release and the first release that has it. The rail's Integrations count is the number of map entries.

Out of scope: new integrations (the app's work), the overview's one-line list of integrations and the rows of other groups, `/developers/`, logos of other apps (names in text only).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `marketing-website`: the Integrations feature group page is an integrations map.

## Impact

- `src/lib/integrations.ts` (new), `src/components/pages/IntegrationsMap.astro` (new), `src/components/pages/FeaturesGroup.astro`, `src/lib/catalog.ts`. No new dependency, no script: the map works with links to anchors on the page.
