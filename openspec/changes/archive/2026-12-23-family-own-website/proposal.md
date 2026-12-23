# Proposal

## Why

OpenTodoFamily now has its own website, family.open-todo.app, as OpenTodo Read has. A second description here would drift from it.

## What Changes

- `/get/family/` is removed and redirects permanently to https://family.open-todo.app.
- The ecosystem bar, the header's announcement link, the home page's row and the community directory's card lead there, as do the links in the blog post and the how-to.
- `src/lib/family.ts` keeps the name, the address and the icon; the page's facts and screenshots go.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `marketing-website`: the OpenTodoFamily page is removed; the header and the home page lead to its website.
- `website-platform`: Family in the ecosystem bar leads to its website.
- `website-community`: the OpenTodoFamily card leads to its website.

## Impact

- `src/lib/family.ts`, `src/lib/site.ts`, `src/pages/get/family/`, `src/assets/family/`, `nginx.conf`, `scripts/check-content.mjs`, `scripts/test/ecosystem.test.mjs`, one blog post and one how-to.
- Merge only once family.open-todo.app is online.
