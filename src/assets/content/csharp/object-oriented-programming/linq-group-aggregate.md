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
