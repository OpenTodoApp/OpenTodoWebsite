## Context

The outcome-first home page kept servers out of the first screen so a Todoist user would not be put off. Real questions show the opposite cost: without the model (devices, a server, who runs it), visitors cannot tell whether OpenTodo is for them. The model is an outcome too: free, in sync, offline, yours.

## Decisions

- **Name the server, not the architecture.** The hero says "a server you run at home, or rent from $2 a month". Op logs, SQLite and clocks stay out, as before.
- **The price, never the host.** The home page and `/get/` read the cheapest managed host's monthly price from `MANAGED_HOSTS` (`cheapestPrice()`), so a host's change of price or a new host updates them; only `/get/run/` names hosts.
- **Questions as `<details>`.** Six questions, each answered in two or three sentences with one link to the Docs, readable without JavaScript; a seventh would push the phone page over its height.
- **Five parts stay five.** How OpenTodo works takes the promises' place in the count; Use it and Run it are folded into its three cards. On phones the first two cards show price, title and button only, the invited card keeps its sentence, the promises scroll in one row, and the pillars show their linked titles only (the stage above shows them at work), so every language stays within 4,220 px (3,613 to 3,998 px on 24 December).
- **Variant A of the plan.** The maintainer saw a prototype of the home page and chose it.

## Effect on build and size

No new image or script. The home page's HTML grows by about 4 KB per language (the questions), the stylesheet by about 3 KB. Build time does not change measurably.
