# Design

## Context

`scripts/checks/` holds one script per rule family. Each one walks `dist/` with `lib.mjs` (`htmlFiles`, `load`, `urlOf`, `isDocs`, `report`) and runs in `check:dist` on every pull request and nightly. `links.mjs` already builds the link set per page, which this change reuses for the depth rule. `HUBS` (from `site-hubs`, `src/lib/site.ts`) is the source for prefixes and labels.

## Goals / Non-Goals

**Goals:**
- Each rule fails with the page, the rule and what to do.
- The rules can only be loosened by changing the spec (sections) or a reviewed file (pairs).

**Non-Goals:**
- Checking copy, tone or visual layout.
- Replacing the existing checks.

## Decisions

### D1. The section list is parsed from the spec
`structure.mjs` reads `openspec/specs/website-platform/spec.md`, finds "Requirement: Structure checks", and takes the backticked names of its first rule. If the requirement or the list is missing, the check fails, so it can't silently pass.
*Alternative:* a JSON list. Agents could edit it in the same pull request without touching the spec, which is the exact drift this prevents.

### D2. Hubs come from the built header, checked against `HUBS`
The check reads the header links and `aria-current` from each page's HTML. It compares them with `HUBS`, imported from `src/lib/site.ts` through a small `.mjs` export of the same data. So it fails if the header and the table drift apart.

### D3. Depth is a breadth-first walk over in-page links
Starting at `/` and following internal links, excluding the footer. The footer links every hub and would make everything look shallow. Pages marked `noindex` and redirect-only addresses are skipped. Docs and API pages are also checked against their section's navigation, taken from the sidebar or rail markup.

### D4. Declared heading pairs
`structure-pairs.json` holds `[{ pages: [a, b], reason }]`, and a pair without a reason fails. It starts with the pairs `site-hubs` leaves on purpose, for example the API reference group and the Docs guide with the same name, each linking the other.

## Risks / Trade-offs

- [False positives on day one] → Run the check in report-only mode in the `site-hubs` pull request, then turn on failure once it passes. Task 2.2.
- [Build time] → One extra pass over about 600 pages, about 1 s. No effect on what visitors download.

## Migration Plan

Lands after `site-hubs`. Turned on with failure enabled in the same pull request in which the existing site passes it.
