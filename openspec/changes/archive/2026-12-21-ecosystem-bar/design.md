# Design

## D1. The same bar as on Read's website
The component, the marks and the CSS are copied from OpenTodoReadWebsite (`src/components/EcosystemBar.astro`, `Mark.astro`, the "ecosystem bar" rules of `src/styles/site.css`) with only the current app changed, so the two sites show one line, in one place, with one look. A change to the bar is made on both sites.

## D2. Above everything else
The bar sits right after the skip link, before the preview banner, the notice and the header, as on Read's site. It is not a notice (`scripts/lib/notices.mjs`): it never ends and does not count against "one notice at a time". The header stays sticky; the bar scrolls away with the page.

## D3. Phone width
Below 640 px the label and "How they fit" are hidden and the three apps are centred, as on Read's site: three short names fit at 360 px.

## D4. The marks
OpenTodo's mark in the bar is the monochrome tray-and-tick glyph drawn inline (so its ink follows the theme), not the bundle's colour mark, which stays the one mark of the header, footer, favicon and social cards ("Brand mark from the bundle"). Family's and Read's marks are drawn from their repositories' brand files.

## Cost
Three small inline SVGs and about 1 KB of CSS per page, no script. Build time unchanged.
