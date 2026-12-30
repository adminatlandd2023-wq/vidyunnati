# Group and Aggregate

**Outcome:** Group a small lesson list by module, including a module with no lessons.

## Core idea

Grouping turns a sequence into buckets by a chosen key. Aggregation summarizes each bucket. Keep an eye on empty sequences, repeated enumeration, and the cost of fetching external data. A LINQ provider such as a database may translate only some methods, so test queries against the actual provider rather than assuming in-memory behavior.

```csharp
var counts = lessons.GroupBy(x => x.ModuleId)
    .Select(g => new { Module = g.Key, Count = g.Count() });
```

## Try it

Group a small lesson list by module. Explain why a module with no lessons is absent, then decide how to display zero.

**Watch for:** Calling `First` on a potentially empty sequence.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/linq/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Group and Aggregate**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Group and Aggregate** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
