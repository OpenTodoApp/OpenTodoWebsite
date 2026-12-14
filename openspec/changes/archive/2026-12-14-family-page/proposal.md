# Proposal: family-page

## Why

OpenTodoFamily is new (2026-12-14): a separate, optional app for people who live together, that keeps everything in a workspace of their own OpenTodo server. It has its own repository (https://github.com/OpenTodoApp/OpenTodoFamily, AGPL-3.0) and a demo (https://demo-family.open-todo.app). The site does not mention it yet. The maintainer wants it announced in the header, slightly more visible than the other links, leading to a page that says what it is, why it was made, that it is new, and that it uses OpenTodo but is hosted on its own, with screenshots.

## What Changes

- The header gets one announcement link, "New: OpenTodoFamily" ("Neu: OpenTodoFamily" on German pages), styled as a soft accent pill after the destinations, from 1200 px wide; below 768 px it is the first entry of the phone menu. Between 768 and 1199 px the destinations and Try the demo already fill the line, so the link is not shown there. It is not a destination: it marks nothing current and is not counted among the hubs.
- A new English page `/get/family/` (owned by Get OpenTodo): what OpenTodoFamily is, why it exists, that it is early work, how it relates to OpenTodo (same data, separate app and server), what you need to run it, six screenshots from its demo, and links to the demo, the install guide and the source code.

Out of scope: German or other translations of the page; any change to OpenTodo itself; listing OpenTodoFamily among community apps (it is made by the project).

## Capabilities

### Modified Capabilities

- `marketing-website`: "Five-destination navigation" allows the one announcement link; new requirement "OpenTodoFamily page".

## Impact

`src/components/SiteHeader.astro`, `src/styles/site.css`, `src/i18n/path/de.mjs`, `src/lib/family.ts`, `src/pages/get/family/index.astro`, `src/assets/family/` (six JPEG screenshots, about 0.5 MB before Astro's AVIF/WebP resizing). No dependency, no script. Build time: six more images to resize, a few seconds.
