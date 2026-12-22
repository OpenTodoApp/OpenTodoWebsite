# Proposal

## Why

OpenTodoFamily is now in Unraid's Community Applications, next to OpenTodo, from the project's catalogue repository (OpenTodoApp/opentodo-unraid). On Unraid that is the easiest way to install it: search Apps, click Install. `/get/family/` only says it runs as its own server with Docker and links the install guide, so an Unraid owner does not learn that it is one click away.

## What Changes

- `/get/family/`, in "It uses OpenTodo, and runs on its own", gets one line: on Unraid it is in Apps (search for OpenTodoFamily), OpenTodo is there too, and the other platforms are in its platform guide.
- The platform guide address joins the facts in `src/lib/family.ts`; `checkedOn` moves to the day the catalogue listing was checked.

Out of scope: other platforms on this page (they stay in the Family repository's guide), the home page row, the German site (the page is English only).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `marketing-website`: the OpenTodoFamily page names Unraid's Apps as a way to install it.

## Impact

- `src/lib/family.ts`, `src/pages/get/family/index.astro`.
