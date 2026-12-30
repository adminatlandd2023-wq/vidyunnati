# Test a Rule without Infrastructure

**Outcome:** Write one test for the normal case and one for the empty case of the earlier completion-rate method.

## Core idea

A unit test gives a rule inputs and checks observable output. Keep the rule independent of network and filesystem state so the test is fast and repeatable. A test name should describe behavior, including an edge case. Use integration tests when several real components must work together; do not mock a rule you are meant to verify.

```csharp
[Fact]
public void EmptyCourseHasZeroCompletion()
{
    Assert.Equal(0, CompletionRate(0, 0));
}
```

## Try it

Write one test for the normal case and one for the empty case of the earlier completion-rate method.

**Watch for:** Testing only the happy path and forgetting boundaries.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/testing/unit-testing-csharp-with-xunit). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Test a Rule without Infrastructure**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test a Rule without Infrastructure** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
