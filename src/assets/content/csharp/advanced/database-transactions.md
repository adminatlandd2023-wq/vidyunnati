# Keep Multi-Step Updates Consistent

**Outcome:** Describe what happens if the second update fails.

## Flow at a glance

```mermaid
flowchart TD
  A["Begin transaction"] --> B["Save completion"]
  B --> C["Update count"]
  C --> D{"All writes succeed?"}
  D -->|Yes| E["Commit"]
  D -->|No| F["Rollback"]
```

## Core idea

A transaction groups changes that must succeed or fail together. Updating a completion record and a related count separately can leave inconsistent data after a failure. Keep transactions short, define retry behavior for conflicts, and make externally retried commands idempotent. Database constraints should reinforce critical invariants.

```csharp
await using var tx = await db.Database.BeginTransactionAsync(ct);
await SaveCompletionAsync(ct);
await UpdateCountAsync(ct);
await tx.CommitAsync(ct);
```

## Try it

Describe what happens if the second update fails. Identify a unique key that prevents duplicate completion.

**Watch for:** Calling an external HTTP service while holding a database transaction open.

Source: [Microsoft Learn](https://learn.microsoft.com/ef/core/saving/transactions). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Keep Multi-Step Updates Consistent**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Keep Multi-Step Updates Consistent** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
