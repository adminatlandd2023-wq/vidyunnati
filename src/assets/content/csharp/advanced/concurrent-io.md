# Run Independent I/O Concurrently

**Outcome:** Find two independent reads in a workflow.

## Core idea

Two independent I/O calls can start before either is awaited. `Task.WhenAll` waits for both and reports failures. Use concurrency when operations truly do not depend on each other, and limit it when calling a service with quotas. Shared mutable state needs separate care; asynchronous code is not automatically free of races.

```csharp
Task<Course> course = LoadCourseAsync(id, ct);
Task<Progress> progress = LoadProgressAsync(id, ct);
await Task.WhenAll(course, progress);
```

## Try it

Find two independent reads in a workflow. State how you would handle one failing while the other succeeds.

**Watch for:** Launching unbounded tasks for every item in a large list.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/csharp/asynchronous-programming/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Run Independent I/O Concurrently**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Run Independent I/O Concurrently** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
