# Query Data with EF Core

**Outcome:** Write a read-only course query and explain when it reaches the database.

## Core idea

Entity Framework Core translates supported LINQ queries through a database provider. Build the filter and projection before materializing with `ToListAsync`. Use `AsNoTracking` for a read-only result that will not be updated through that context. Limit returned rows and inspect generated SQL for a slow query. Database indexes and actual query plans matter more than making the C# expression look short.

```csharp
var titles = await db.Courses.AsNoTracking()
    .Where(c => c.IsPublished)
    .Select(c => c.Title)
    .Take(20)
    .ToListAsync(ct);
```

## Try it

Write a read-only course query and explain when it reaches the database. Add a title filter and consider an index.

**Watch for:** Calling `ToListAsync` before filtering a large table.

Source: [Microsoft Learn](https://learn.microsoft.com/ef/core/querying/tracking). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Query Data with EF Core**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Query Data with EF Core** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
