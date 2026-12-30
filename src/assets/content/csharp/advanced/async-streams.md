# Process Results as They Arrive

**Outcome:** Consume an asynchronous sequence and stop it when cancelled.

## Core idea

`IAsyncEnumerable<T>` represents values that arrive over time. `await foreach` awaits each next value, which can reduce the wait before showing a first result compared with collecting everything first. It does not automatically limit the producer's total work or memory, so still define cancellation and buffering. Use a normal `IEnumerable<T>` when values are already in memory.

```csharp
await foreach (Course course in LoadCoursesAsync(ct))
    Console.WriteLine(course.Title);
```

## Try it

Consume an asynchronous sequence and stop it when cancelled. Compare when the first result is visible with a list-returning method.

**Watch for:** Assuming an async stream makes an in-memory loop faster.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/asynchronous-programming/generate-consume-asynchronous-stream). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Process Results as They Arrive**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Process Results as They Arrive** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
