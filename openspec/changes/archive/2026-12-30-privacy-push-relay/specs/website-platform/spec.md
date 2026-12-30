## ADDED Requirements

### Requirement: The push relay in the privacy policy
While the project runs a push relay for the iPhone app, the privacy policy SHALL say who is responsible for it, that it is optional and off by default, what it receives from a server, what it keeps, what Apple receives, where it runs, and what turning it off does. It SHALL NOT describe iPhone push as available before a release has it.

#### Scenario: What the relay learns
- **WHEN** a visitor without JavaScript opens the privacy policy
- **THEN** it says that the relay never receives a task, a title, a name or an account, and names what it does receive
