# Properties and Invariants

**Outcome:** Add a maximum lesson count and reject completion beyond it.

## Core idea

A property exposes a value through a controlled interface. A private setter or constructor can prevent invalid combinations from entering an object. An invariant is a condition that should remain true after every public operation. Put the rule near the state it protects; repeating checks in every caller invites disagreement and omissions.

```csharp
public sealed class LessonProgress
{
    public int Completed { get; private set; }
    public void Complete() => Completed++;
}
```

## Try it

Add a maximum lesson count and reject completion beyond it. Decide whether rejection should throw or return a result.

**Watch for:** Allowing a public setter to bypass the rule.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/programming-guide/classes-and-structs/properties). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Properties and Invariants**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Properties and Invariants** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
