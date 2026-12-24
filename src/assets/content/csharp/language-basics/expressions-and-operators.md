# Expressions and Operators

**Outcome:** Predict the result without the cast, run both versions, and explain the difference.

## Core idea

An expression produces a value. Operators combine values, and parentheses make intended precedence clear. Integer division discards the fractional part, so use a decimal or double operand when the fraction matters. Avoid clever chained expressions when a named intermediate value communicates the calculation better.

```csharp
int completed = 3;
int total = 5;
double ratio = (double)completed / total;
Console.WriteLine(ratio);
```

## Try it

Predict the result without the cast, run both versions, and explain the difference.

**Watch for:** Expecting `3 / 5` to return 0.6 when both operands are integers.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/language-reference/operators/). Reviewed 25 December 2026.
