# Design

## D1. The picture cache is a release asset

Astro names each optimised picture by its source and options, and the names are the same on the server and in CI (all 3,924 compared). The checks of main pack the ones the build used into `astro-assets.tar` and put it on the pre-release `image-cache`. `scripts/image-cache.mjs fetch` unpacks it before the build in the Dockerfile.

- A release asset needs no sign-in, no variable and no change in Coolify. A container image would need its package made public by hand; a Docker cache mount is lost, because the server prunes its build cache.
- A deploy starts when a merge lands, so it uses the pictures of the merge before. Only what the merge added is encoded.
- Without the archive, or with a broken one, the build encodes everything, as today.
- The upload runs in its own job, the only one that may write releases, and installs nothing.

Build time: about 14 minutes less on the server. Visitors download the same bytes.

## D2. Every page at night

A pull request already visits one page of each template, and the pages its content changes. Main repeats that set. A fault that only another page shows is found by the nightly run, which opens an issue.
