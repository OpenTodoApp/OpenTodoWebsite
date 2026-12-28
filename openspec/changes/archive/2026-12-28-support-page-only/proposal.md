## Why

The maintainer asked (2026-12-28) to take the project's expenses off the site, and to talk about supporting the project only on the support page.

## What Changes

- `/support/` loses its cost table, the "What it costs to run" link and the sentence on what support pays for. Promises, buttons and other ways to help stay.
- The footer's Community row keeps Discord, X and RSS; Sponsor, Buy me a coffee and Merch go. The footer's Project group keeps its plain "Support OpenTodo" link.
- Blog posts and blog listings end with their one action, without the support line.
- About's licence section links `/support/` as "Support OpenTodo" instead of "What it costs to keep OpenTodo free".
- The home page keeps its plain "Support OpenTodo" link under the latest posts.

Out of scope: hosting prices on the install pages (what a person pays to run OpenTodo), and the text of published blog posts.

## Impact

- Pages: `/support/`, `/about/`, every footer, every blog post and listing end. Fewer links and less CSS; no new dependency, no effect on build time.
