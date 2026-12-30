# Understand Allocation and Garbage Collection

**Outcome:** Measure the same operation twice and explain why warm-up or caching may change the result.

## Core idea

The managed runtime reclaims unreachable objects, but excessive allocation still costs time and memory. Measure before optimizing. Long-lived references can keep otherwise unused objects alive. Dispose resources such as streams even though their wrappers are managed, because they own external handles. An allocation counter or profiler can identify a hot path more reliably than guessing.

```csharp
long before = GC.GetAllocatedBytesForCurrentThread();
BuildSummary();
long bytes = GC.GetAllocatedBytesForCurrentThread() - before;
```

## Try it

Measure the same operation twice and explain why warm-up or caching may change the result.

**Watch for:** Calling `GC.Collect` as a routine performance fix.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/standard/garbage-collection/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Understand Allocation and Garbage Collection**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Understand Allocation and Garbage Collection** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
