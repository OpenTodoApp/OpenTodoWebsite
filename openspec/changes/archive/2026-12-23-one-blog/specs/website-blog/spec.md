## MODIFIED Requirements

### Requirement: Blog pagination
The blog index and each category page SHALL show at most twenty posts per page and link to the previous and next pages, and to every page by its number, with plain links that work without JavaScript.

#### Scenario: More posts than fit one page
- **WHEN** there are twenty-three published posts
- **THEN** `/blog/` shows twenty and links to `/blog/page/2/`, which shows the remaining three and links back

#### Scenario: The oldest posts
- **WHEN** a visitor is on the first of three pages
- **THEN** the third is one link away

### Requirement: Categories
Every post SHALL belong to exactly one category: News, Releases, Development, Ownership, Community stories, OpenTodo Family or OpenTodo Read. This is the one blog of the OpenTodo ecosystem: a post about OpenTodo Family or OpenTodo Read SHALL be in that app's category, whatever its kind. Each category SHALL have its own page listing its posts, linked from the blog index and from every post of that category, readable without JavaScript.

#### Scenario: Browsing a category
- **WHEN** a visitor selects the Development category
- **THEN** a page lists only Development posts, newest first

#### Scenario: News of one app
- **WHEN** a visitor opens `/blog/category/read/`
- **THEN** a page lists only the posts about OpenTodo Read, newest first, those moved from its former blog included

#### Scenario: Post without a valid category
- **WHEN** a post's category is missing or not one of the seven
- **THEN** the build fails and names the post and the field
