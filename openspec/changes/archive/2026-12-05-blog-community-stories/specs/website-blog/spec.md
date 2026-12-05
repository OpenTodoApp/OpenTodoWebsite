## MODIFIED Requirements

### Requirement: Categories
Every post SHALL belong to exactly one category: News, Releases, Development, Ownership or Community stories. Each category SHALL have its own page listing its posts, linked from the blog index and from every post of that category, readable without JavaScript.

#### Scenario: Browsing a category
- **WHEN** a visitor selects the Development category
- **THEN** they see only Development posts, newest first

#### Scenario: Post without a valid category
- **WHEN** a post's category is missing or not one of the five
- **THEN** the build fails and names the post

## ADDED Requirements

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
