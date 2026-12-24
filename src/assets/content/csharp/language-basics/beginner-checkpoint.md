# Beginner Checkpoint

**Outcome:** In five minutes, sketch or implement a tiny lesson counter.

## Core idea

A useful first program ties input, validation, a collection, a method, and output together. Keep the program small enough to reason about without a framework. One path should succeed, one should reject invalid input, and one should handle an empty collection. Run all three manually before marking the section complete.

```csharp
static bool IsValidCount(string? raw, out int count) =>
    int.TryParse(raw, out count) && count >= 0;
```

## Try it

In five minutes, sketch or implement a tiny lesson counter. Accept a count, validate it, and print a completion label. Write down one edge case to test next.

**Watch for:** Adding features before the basic input and error paths work.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/tour-of-csharp/). Reviewed 25 December 2026.
