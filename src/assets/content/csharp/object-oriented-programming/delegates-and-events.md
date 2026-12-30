# Pass Behavior and Publish Events

**Outcome:** Use a delegate to choose a rule and an event to signal completion.

## Core idea

A delegate holds a method with a matching signature. `Func<T, TResult>` is convenient for passing a short rule, as LINQ does. An event lets an object announce that something happened while only the declaring class can raise it. Subscribers should unsubscribe when their lifetime ends if the publisher lives longer; otherwise the publisher can keep them alive. Use direct method calls when no extensibility is needed.

```csharp
Func<int, bool> passed = score => score >= 80;
Console.WriteLine(passed(82));
// In a class: public event EventHandler? Completed;
```

## Try it

Pass two scoring rules to one evaluator. Sketch where a completion event would be raised and where a subscriber would unsubscribe.

**Watch for:** Using an event to hide a required step in a business workflow.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/fundamentals/types/delegates-lambdas). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Pass Behavior and Publish Events**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Pass Behavior and Publish Events** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
