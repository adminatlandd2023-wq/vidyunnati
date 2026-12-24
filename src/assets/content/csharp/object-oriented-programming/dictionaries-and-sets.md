# Choose a Collection by Access Pattern

**Outcome:** Choose a collection for lesson order, completed lesson IDs, and course lookup by ID.

## Core idea

A dictionary looks up values by key; a set tracks unique values. These choices express intent more clearly than repeatedly searching a list. Decide how keys compare, especially for user-provided text. Keep order requirements separate: a dictionary or set is not a substitute for a sequence when visible order is part of the contract.

```csharp
var done = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
done.Add("intro");
Console.WriteLine(done.Contains("INTRO"));
```

## Try it

Choose a collection for lesson order, completed lesson IDs, and course lookup by ID. Explain each choice.

**Watch for:** Using a list for repeated membership checks when a set better fits.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/standard/collections/). Reviewed 25 December 2026.
