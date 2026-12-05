# Proposal: blog-community-stories

## Why

People write to the project about how they use OpenTodo: the app they left, the Raspberry Pi it runs on, the family list it keeps. Those stories are the most convincing thing the site could show, and the blog has no place for them.

## What Changes

- A fifth blog category, **Community stories** (`community`), at `/blog/category/community/`, for posts written by people who use OpenTodo.
- The category page always opens with an invitation to share a story: ideas to write about, how it works, and a "Send your story" button that opens an email to info@open-todo.app with a short template. While the category has no posts, the invitation says "The first story could be yours" above two empty placeholder rows; once posts exist it stays, titled "Your story belongs here too", above them.
- A short form of the invitation on the blog index (page 1) and at the end of every community story.
- The address is one site-wide constant (`SITE.storiesEmail`).

Out of scope: a submission form, comments, publishing without the maintainer's review. Authors of stories are added to `src/content/authors.json` as for any post.

## Capabilities

### Modified Capabilities

- `website-blog`: "Categories" gains Community stories; new requirement "Community stories".

## Impact

`schemas.mjs`, `blog-core.mjs`, `blog-intro.ts`, `CoverImage.astro`, `BlogListing.astro`, `blog/[slug].astro`, new `StoryInvite.astro`, `site.ts`, `site.css`, AGENTS.md. No new dependency; no images; build time unchanged.
