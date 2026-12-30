# Filter and Project with LINQ

**Outcome:** Write a query for published course titles.

## Core idea

LINQ composes operations over sequences. `Where` filters items and `Select` shapes results. Many sequence operators are deferred: they run when enumerated, so changes to the source can affect a later result. Materialize with `ToList` when you intentionally need a snapshot, then keep transformations readable.

```csharp
var titles = courses.Where(c => c.IsPublished)
    .Select(c => c.Title).ToList();
```

## Try it

Write a query for published course titles. Change the source after materializing and observe what stays fixed.

**Watch for:** Assuming a deferred query captured a frozen result.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/statements/linq). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Filter and Project with LINQ**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Filter and Project with LINQ** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
