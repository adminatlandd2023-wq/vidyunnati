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
## Apply it

Build or inspect a smallest complete example of **Use switch for Clear Alternatives**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Use switch for Clear Alternatives** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
