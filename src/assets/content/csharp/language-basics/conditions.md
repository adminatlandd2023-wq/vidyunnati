# Choose with if and else

**Outcome:** Add a second condition for a completed lesson.

## Core idea

A condition is a Boolean expression. Place the most specific rule before a broad fallback and use braces when nested branches could be misread. Conditions should express a business rule, not just mirror a user-interface label. Naming a Boolean such as `hasAccess` can make the branch easier to review.

```csharp
bool hasAccess = true;
if (hasAccess) { Console.WriteLine("Open lesson"); }
else { Console.WriteLine("Ask for access"); }
```

## Try it

Add a second condition for a completed lesson. Write down what should happen for every combination.

**Watch for:** Writing a branch that never handles the false case when it matters.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/statements/selection-statements). Reviewed 25 December 2026.
