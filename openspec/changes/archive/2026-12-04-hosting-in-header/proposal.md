# Proposal: hosting-in-header

## Why

After `site-hubs`, where to run OpenTodo (`/get/run/`: managed hosts, your own server, the self-hosting guide and the server planner) is one card inside Get OpenTodo. People choosing a self-hosted app ask "where does it run?" first, and the old header had Hosting; the maintainer finds the page too hidden now.

## What Changes

- The header gains **Hosting**, linking `/get/run/`, between Get OpenTodo and Blog (six destinations; the structure check's limit is six).
- Hosting owns `/get/run/` and is current there; Get OpenTodo stays current on the rest of `/get/`. The current item is the destination with the longest matching prefix.
- The header still links no host by name.

## Capabilities

### Modified Capabilities

- `marketing-website`: "Five-destination navigation" lists Hosting and its addresses.
- `website-platform`: the phone navigation scenario speaks of the header's destinations rather than five.

## Impact

`scripts/lib/hubs.mjs` (one row, longest-prefix match), the German chrome label, the browser tests that list the header. No new page, no redirect, no dependency.
