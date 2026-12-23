## MODIFIED Requirements

### Requirement: OpenTodoFamily in the community directory
Before its categories, `/get/community/` SHALL show a group "From the OpenTodo project", saying it is made by the people who make OpenTodo, with one OpenTodoFamily card (icon, name, "New", a short line, "by OpenTodo", its platforms) that opens `https://family.open-todo.app`. Its chip SHALL come first among the category links. It SHALL NOT be counted among the community projects and SHALL have no page under `/get/community/`.

#### Scenario: Opening the directory
- **WHEN** a visitor opens `/get/community/` at 360 px wide without JavaScript
- **THEN** the first group is "From the OpenTodo project" with the OpenTodoFamily card, which opens `https://family.open-todo.app`, and the intro's count names only the community projects
