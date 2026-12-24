# Use switch for Clear Alternatives

**Outcome:** Test values 49, 50, and 80.

## Core idea

A switch expression maps one input to one result. Patterns can match exact values and ranges. Include a fallback for unexpected values, and keep complex operations outside the expression so each arm remains easy to scan. Use `if` when the branches depend on unrelated facts.

```csharp
int score = 72;
string band = score switch { >= 80 => "Strong", >= 50 => "Developing", _ => "Review" };
```

## Try it

Test values 49, 50, and 80. Explain why the order of the first two patterns matters.

**Watch for:** Writing overlapping patterns without checking which arm matches first.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/operators/switch-expression). Reviewed 25 December 2026.
