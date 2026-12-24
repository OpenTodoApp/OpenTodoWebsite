## MODIFIED Requirements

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
