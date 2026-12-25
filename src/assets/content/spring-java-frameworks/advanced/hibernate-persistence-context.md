# Hibernate Persistence Context

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

A Hibernate `Session` or Jakarta `EntityManager` holds managed entities and tracks changes until flush. That lifecycle explains why a read can later trigger a write and why lazy associations fail outside an open context. Keep transactions short and do not share a session across threads.

## Apply the idea

Load an entity, change one field, and trace when SQL is emitted. Compare a managed entity with a detached one.

## Try it

When is a change actually sent to the database?

**Further reading:** [Official framework documentation](https://hibernate.org/orm/quickly/). Reviewed 25 December 2026.
