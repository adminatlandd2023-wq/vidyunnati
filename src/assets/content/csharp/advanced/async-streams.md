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
