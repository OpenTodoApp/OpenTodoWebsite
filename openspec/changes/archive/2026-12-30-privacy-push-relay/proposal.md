## Why

The project now runs a push relay for the iPhone app (push.open-todo.app). It sees the IP addresses of the servers that use it and Apple's push addresses, so the privacy policy has to name it before anyone turns it on. The maintainer asked for it on 2026-12-30.

## What Changes

- `/privacy/` gains "The push relay": what it receives, what it keeps, what Apple receives, where it runs, how to turn it off.
- The relay is named among what the policy covers and what the maintainer is responsible for.

## Impact

The privacy page. No new dependency, no effect on build time.
