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
## Apply it

Build or inspect a smallest complete example of **Expressions and Operators**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Expressions and Operators** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
