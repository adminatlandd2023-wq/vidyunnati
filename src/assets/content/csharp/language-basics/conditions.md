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
## Apply it

Build or inspect a smallest complete example of **Choose with if and else**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Choose with if and else** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
