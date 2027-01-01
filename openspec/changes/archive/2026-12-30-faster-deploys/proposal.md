# Faster deploys

## Why

A deploy of the site takes 14 to 15 minutes, and 11 to 13 of them encode the same 3,924 pictures again: the server keeps no cache between builds. With the pictures already there the same build takes 1 minute 7 seconds. Coolify deploys one thing at a time, so everything else on the server waits too.

On main the browser checks visit every page after each merge, about 30 minutes of a runner the whole organisation shares, and visit every page again at night.

## What changes

- The checks of main publish the pictures they optimised, and the Dockerfile starts from them. A new picture is encoded as before.
- Main visits the same pages in the browser as a pull request; every page is visited at night and on demand.

## Out of scope

- What visitors download: the pages and pictures are the same.
- How Coolify deploys: it still builds this repository's Dockerfile, with no variable.

No new dependency.
