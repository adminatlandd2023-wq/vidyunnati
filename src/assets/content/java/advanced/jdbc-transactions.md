# JDBC and Transactions

**Outcome:** Explain and use jdbc and transactions in a small Java program.

## Flow at a glance

```mermaid
flowchart TD
  A["Begin JDBC transaction"] --> B["First SQL update"]
  B --> C["Second SQL update"]
  C --> D{"Both succeed?"}
  D -->|Yes| E["Commit"]
  D -->|No| F["Rollback"]
```

## Core idea

JDBC provides a low-level database API. Use prepared statements for values, close resources, and group related writes in a transaction when they must succeed together. A transaction boundary should match a business invariant.

## Apply the idea

Sketch a transfer between two accounts: debit, credit, commit; roll back if either write fails.

## Try it

What can go wrong if only the debit succeeds?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
