# Strings and Interpolation

**Outcome:** Print a learner name and a count in one sentence.

## Core idea

A string represents text and is immutable: operations such as Trim or Replace return another string. Interpolation inserts expressions while keeping surrounding text readable. Use an exact comparison rule when matching identifiers because culture-sensitive comparisons can surprise you. For user-facing display, interpolation is often clearer than repeated concatenation.

```csharp
string title = " C# ";
string clean = title.Trim();
Console.WriteLine($"Course: {clean}");
```

## Try it

Print a learner name and a count in one sentence. Verify that `title` still contains spaces after `Trim`.

**Watch for:** Calling a string method and discarding its returned value.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/programming-guide/strings/). Reviewed 25 December 2026.
