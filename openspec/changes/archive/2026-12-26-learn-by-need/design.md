## Context

The entries live in six collections with their own schemas, and are found by format (library types), by topic (tags, library only) and by life area (ideas only).

## Decisions

- **D1. One table.** `scripts/lib/learn-needs.mjs` lists every published entry under exactly one need, in page order. A front matter field in six schemas would spread the order over 122 files. The build compares the table with the content and fails with the entry's name when one is missing, listed twice or gone, so a new entry cannot be forgotten.
- **D2. Needs, not formats, in the address.** `/learn/for/<need>/` cannot collide with a path (`/learn/<path>/`). Moving from another app keeps its page, `/learn/library/switch/`, which already does this job.
- **D3. Readable pictures.** The recorded screenshots are up to 2560 px wide and show a whole window. A card enlarges the picture inside its frame and shows the part named in the table, as shares of the picture, so recording again at another size keeps working. No new image files are recorded.
- **D4. Three others at the end.** The entries after this one in the table, one of each kind first, with a picture where the need has three of them. Worked out at build time; nothing about the visitor is used.
- **D5. Links from outside.** The home page, the blog index and the Docs home link the six everyday needs through one component.

## Effect on build and downloads

Card pictures use four widths instead of three or four, so the first build optimises more images; later builds reuse them. `/learn/` loads its six pictures lazily and no new script. Pages gain at most three lazy pictures at their end.

## Risks

- A need can grow long: a page lists all its entries, about 22 today. Split a need when it passes 30.
