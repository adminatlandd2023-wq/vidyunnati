# Keep Multi-Step Updates Consistent

**Outcome:** Describe what happens if the second update fails.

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
