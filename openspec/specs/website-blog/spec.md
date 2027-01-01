# website-blog Specification

## Purpose

Defines the OpenTodo blog: where news, release stories, development write-ups and essays are published on the website, how posts are organised and found, and the rules that keep every post truthful about what the released app can do.

## Requirements

### Requirement: Blog index
The site SHALL have a blog index at `/blog/` that lists published posts newest first, one row per post with its publish date, title, a summary of at most two lines and its category (or "In development"), without cover images. It SHALL be readable and navigable at 360 px wide and without JavaScript, with no horizontal scrolling.

#### Scenario: Reader opens the blog
- **WHEN** a visitor opens `/blog/`
- **THEN** the newest published post is the first row, followed by the others in order of publish date

#### Scenario: Phone without JavaScript
- **WHEN** a visitor opens `/blog/` on a 360 px wide screen with JavaScript disabled
- **THEN** every row shows its date, category, title and summary, links to its post, and the page does not scroll sideways

### Requirement: Blog pagination
The blog index and each category page SHALL show at most twenty posts per page and link to the previous and next pages, and to every page by its number, with plain links that work without JavaScript.

#### Scenario: More posts than fit one page
- **WHEN** there are twenty-three published posts
- **THEN** `/blog/` shows twenty and links to `/blog/page/2/`, which shows the remaining three and links back

#### Scenario: The oldest posts
- **WHEN** a visitor is on the first of three pages
- **THEN** the third is one link away

### Requirement: Post page
Each published post SHALL have its own page at `/blog/<slug>/` showing its category, publish date and reading time on one line above its title, update date when set, author with a short bio, category, cover image when set, the full text, links to the previous and next posts, up to three related posts from the same category as rows, and a closing call to action that offers the RSS feed and one line of ways to support the project. It SHALL read fully at 360 px wide without JavaScript.

#### Scenario: Reading a post on a phone without JavaScript
- **WHEN** a visitor opens a post on a 360 px wide screen with JavaScript disabled
- **THEN** the full text, images, code samples and links are readable and work, and the page does not scroll sideways

#### Scenario: Updated post
- **WHEN** a post has an update date
- **THEN** its page shows both the publish date and the update date

### Requirement: Categories
Every post SHALL belong to exactly one category: News, Releases, Development, Ownership, Community stories, OpenTodo Family or OpenTodo Read. This is the one blog of the OpenTodo ecosystem: a post about OpenTodo Family or OpenTodo Read SHALL be in that app's category, whatever its kind. Each category SHALL have its own page listing its posts, linked from the blog index and from every post of that category, readable without JavaScript.

#### Scenario: Browsing a category
- **WHEN** a visitor selects the Development category
- **THEN** a page lists only Development posts, newest first

#### Scenario: News of one app
- **WHEN** a visitor opens `/blog/category/read/`
- **THEN** a page lists only the posts about OpenTodo Read, newest first, those moved from its former blog included

#### Scenario: Two posts that became one
- **WHEN** someone follows `/blog/opentodo-stays-a-task-manager/`, or its older address on Read's website
- **THEN** they land on `/blog/opentodo-read/`

#### Scenario: Post without a valid category
- **WHEN** a post's category is missing or not one of the seven
- **THEN** the build fails and names the post and the field

### Requirement: Checked post metadata
A post SHALL have a title, a summary, a publish date, an author known to the site and a category, checked at build time. A post MAY name a series defined once in the site's list of series, together with its part number, a whole number from 1; a part number SHALL NOT be used twice within one series, drafts included. A missing or malformed field SHALL fail the build and name the post and the field. A post with a publish date in the future or marked as a draft SHALL NOT be published.

#### Scenario: Missing publish date
- **WHEN** a post has no publish date
- **THEN** the build fails and names the post and the missing field

#### Scenario: Draft post
- **WHEN** a post is marked as a draft
- **THEN** it has no page and does not appear on the index, category pages, series pages, home page or feeds

#### Scenario: Unknown series or missing part
- **WHEN** a post names a series that is not in the list of series, or names a series without a part number
- **THEN** the build fails and names the post and the field

#### Scenario: Two posts claim the same part
- **WHEN** two posts, one of them a draft, are both part 2 of the same series
- **THEN** the build fails and names both posts

### Requirement: Release posts follow the pinned release
A post in the Releases category SHALL name a version that is present in the pinned bundle's changelog, and its page SHALL link to that version's "What's new" page. A release post naming a version that is not in the pinned bundle SHALL fail the build, so no post can announce a release the site does not describe.

#### Scenario: Announcing a released version
- **WHEN** a release post names version 0.3.0 and the pinned bundle's changelog contains 0.3.0
- **THEN** the post is published and links to `/whats-new/0.3.0/`

#### Scenario: Announcing a version too early
- **WHEN** a release post names version 0.4.0 and the pinned bundle's changelog does not contain it
- **THEN** the build fails and names the post and the version

### Requirement: Work in progress is marked
A post that discusses features not in the pinned release SHALL be marked as such, and its page SHALL show a visible notice near the top saying that the work described is in development and not yet in a release. The notice SHALL be visible without JavaScript.

#### Scenario: Development post about unreleased work
- **WHEN** a Development post is marked as covering unreleased work
- **THEN** its page shows the in-development notice above the text, and its card on the index carries an "In development" label

#### Scenario: The work ships later
- **WHEN** the post is later marked as shipped in a version present in the pinned bundle's changelog
- **THEN** the notice instead says the work is available since that version and links to its "What's new" page, and naming a version not in the bundle fails the build

### Requirement: Sourced claims
Every statement in a post about what the released OpenTodo can do SHALL link to a documentation page of the pinned bundle, and every link to the docs SHALL resolve in that bundle. A paragraph that mentions a feature without a docs link SHALL fail the content check, naming the post and the line, unless it is explicitly marked as making no claim or the post is marked as covering unreleased work.

#### Scenario: Claim without a source
- **WHEN** a News post says OpenTodo has end-to-end encryption without linking to the docs
- **THEN** the content check fails and names the post and the line

#### Scenario: Docs link that no longer exists
- **WHEN** the pinned bundle changes and a page a post links to is gone
- **THEN** the content check fails and names the post and the link

### Requirement: Blog in navigation and on the home page
The main navigation and the footer of every page SHALL link to the blog once at least one post is published, and the home page SHALL show the three latest published posts with a link to the blog. Both SHALL work at 360 px wide without JavaScript.

#### Scenario: First post published
- **WHEN** the first post is published
- **THEN** every page's main navigation and footer offer Blog, including the phone menu without JavaScript, and the home page shows the post

### Requirement: Feeds include the blog
The site-wide feed SHALL include every published post, and the blog SHALL also offer its own RSS 2.0 feed of posts only, newest first. Drafts and future-dated posts SHALL NOT appear in either feed.

#### Scenario: Subscribing to the blog
- **WHEN** a reader adds `/blog/feed.xml` to an RSS reader
- **THEN** it lists published posts with title, summary, link and publish date, newest first

### Requirement: Essays live in the blog
The essays SHALL be published as Ownership posts on the blog. Every former essay URL under `/essays/` SHALL redirect permanently to the corresponding post, and `/essays/` SHALL redirect to the Ownership category page.

#### Scenario: Old essay link
- **WHEN** a visitor opens `/essays/your-tasks-on-your-server/`
- **THEN** they are redirected permanently to `/blog/your-tasks-on-your-server/`

### Requirement: Posts are reviewed before publishing
Every post SHALL reach the site through a pull request approved by the maintainer, and drafts written by an agent SHALL follow the repository's voice guide. Nothing SHALL publish a post automatically.

#### Scenario: Agent-drafted post
- **WHEN** an agent drafts a post
- **THEN** it opens a pull request with the rendered preview, and the post is not published until the maintainer merges it

### Requirement: Parts of a series
A post that is part of a series SHALL show the series title and its part number directly above its title, linking to the series page, and its previous and next links SHALL go to the neighbouring published parts of the series when there is one. Both SHALL work at 360 px wide without JavaScript.

#### Scenario: Reading a part of a series
- **WHEN** a visitor opens part 2 of "OpenTodo in practice", and parts 1 and 3 are published
- **THEN** "OpenTodo in practice · Part 2" above the title links to `/blog/series/in-practice/`, and the links at the end lead to parts 1 and 3

#### Scenario: The next part is still a draft
- **WHEN** part 3 is a draft or dated in the future
- **THEN** part 2 offers no link to it

### Requirement: Series pages
Each series with at least one published part SHALL have a page at `/blog/series/<id>/` showing the series title and summary from the site's list of series and its published parts as rows in part order, each with its publish date, title, summary and part number. A series without a published part SHALL have no page. No post folder SHALL be named `series`. The page SHALL be readable at 360 px wide without JavaScript, without horizontal scrolling.

#### Scenario: Browsing a series
- **WHEN** parts 1 and 2 of "OpenTodo in practice" are published and part 3 is a draft
- **THEN** `/blog/series/in-practice/` lists part 1, then part 2, and not part 3

#### Scenario: A series before its first part
- **WHEN** no part of a series is published
- **THEN** the build makes no page for it

### Requirement: Video in a post
A blog post MAY show a short video of the real app. A video SHALL be a self-hosted MP4 file under `public/media/blog/<slug>/`, at most 3 MB, without sound, recorded from a real OpenTodo server (the pinned release or the public demo, named in the caption), and embedded in the post with `<video>` inside a `<figure>` whose `<figcaption>` says in words what happens in the video, carrying a poster image from the site, `controls`, `muted`, `playsinline`, `preload="none"` and no `autoplay`. The page SHALL load no script and no third-party request for it, and the post SHALL read without the video. A new video SHALL be recorded by the site's recording script from the post's own scene file, so it can be recorded again when the release changes.

#### Scenario: A reader who does not play the video
- **WHEN** a reader opens a post with a video, on a phone or without JavaScript
- **THEN** they see the poster and the caption that describes what happens, the video file is not downloaded until they press play, and the text of the post makes sense on its own

#### Scenario: A video that breaks the rules
- **WHEN** a post's video autoplays, has no poster or caption, is not an MP4 on the site, or is larger than 3 MB
- **THEN** the site's tests fail and name the post

#### Scenario: Recording again for a new release
- **WHEN** the pinned release changes the screens a post shows
- **THEN** running the recording script for that post against the new release writes new screenshots, video and poster in the same places

### Requirement: Community stories
The Community stories category (`community`) SHALL hold posts written by people who use OpenTodo, published like any other post. Its first page SHALL always open with an invitation to share a story, whether or not the category has posts: ideas of what to write about, how sending works, and a "Send your story" link that opens an email to the address in the site-wide constants (`SITE.storiesEmail`, info@open-todo.app) with a subject and a short template, with the address also shown as text. While the category has no published post, the invitation SHALL be titled "The first story could be yours" and SHALL replace the "No posts here yet" line. The blog index's first page and every Community stories post SHALL show a short invitation linking the address and the category. The invitation SHALL load nothing from elsewhere and read at 360 px wide without JavaScript, in light and dark.

#### Scenario: No stories yet
- **WHEN** a visitor opens `/blog/category/community/` at 360 px wide without JavaScript and no community post is published
- **THEN** they see "The first story could be yours", the ideas, the steps and "Send your story", which opens an email to info@open-todo.app, without sideways scrolling

#### Scenario: Stories published
- **WHEN** the first community post is published and the site is rebuilt
- **THEN** the category page still opens with the invitation, titled "Your story belongs here too", and lists the post below it, and the post ends with the short invitation

#### Scenario: Changed address
- **WHEN** `SITE.storiesEmail` changes and the site is rebuilt
- **THEN** every invitation carries the new address

### Requirement: Charts in a post
A blog post MAY carry interactive charts. Their figures SHALL come from a dated data file in the post's folder, counted from public sources, and the post SHALL say how each number is counted and on which day. The post SHALL hold the figures as tables, lists or sentences, so that it reads whole without JavaScript, and SHALL read at 360 px wide without sideways scrolling of the page. The script SHALL be the site's own, SHALL load only on the post that uses it, SHALL work with a keyboard and a touch screen, and SHALL make no request to another site.

#### Scenario: A reader without JavaScript
- **WHEN** a reader opens the year in numbers at 360 px wide without JavaScript
- **THEN** the weekly figures, the times to fix a bug and the contributors' names are there as tables and a list

#### Scenario: Reading a chart with the keyboard
- **WHEN** a reader reaches a chart with Tab and presses an arrow key or chooses a week
- **THEN** the number and its date are shown as text beside the chart

#### Scenario: Another post
- **WHEN** a visitor opens a post without charts
- **THEN** the page loads no chart script and no chart data

### Requirement: A post told by the scroll
The year in numbers MAY have a page of its own that fills the window and moves with the scroll. Its post SHALL be a normal post in the blog, with the main figures and a button to that page, and the page SHALL link back to the post. The page SHALL keep scrolling downwards, SHALL stand still for a visitor who asks for reduced motion and without JavaScript, with every text, link and figure still there, and SHALL not hold a part on the screen when it is taller than the window. Each held chart SHALL change with the scroll in both directions and end complete, with the last part of the scroll left for touching it. A part that moves sideways SHALL also move by touch and by keyboard. Share links SHALL be plain links to the chosen service with the text filled in, and the page SHALL load nothing from those services.

#### Scenario: Reduced motion
- **WHEN** a visitor who asks for reduced motion opens the post
- **THEN** nothing is pinned or moves with the scroll, and every chart is shown complete

#### Scenario: Counts
- **WHEN** a reader scrolls through the weekly chart
- **THEN** it goes from pull requests to releases one count after the other, and choosing a count shows that one complete

#### Scenario: Sharing
- **WHEN** a reader chooses a text and then a service
- **THEN** the service opens with that text and the post's address, and until then no request was made to it
