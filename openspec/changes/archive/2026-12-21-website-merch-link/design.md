# Design

## D1. A link, not an embed
Spreadshop offers a script that draws the shop inside a page. The site loads no third-party scripts (AGENTS.md non-negotiable 4), and the script would load Spreadshop's code and requests on our pages. The site links the shop instead, like the coffee and Sponsors pages: nothing is requested from Spreadshop until a visitor follows the link.

## D2. Where it goes
The footer's Community row already holds the ways to support the project (coffee, Sponsor); "Merch" goes right after Sponsor, with the `shopping-cart` icon from the bundle's sprite. On Support it is one quiet line under the PikaPods line, the same shape: icon, link, and what it does for the project.

## D3. One constant
`SITE.merch` in `src/lib/site.ts` holds the address, so the footer, Support and the test read the same value.
