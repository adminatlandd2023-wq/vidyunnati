# Profile before Optimizing

**Outcome:** Write down the input size, environment, and metric before comparing two implementations.

## Core idea

A benchmark answers a narrow question under controlled conditions. A profiler shows where a real application spends time. Use representative inputs, warm-up, and repeated measurements; one stopwatch reading is weak evidence. Record latency and allocations when both matter. Keep a correctness test so a faster change cannot silently change behavior.

```csharp
var stopwatch = Stopwatch.StartNew();
var result = BuildSummary(data);
stopwatch.Stop();
```

## Try it

Write down the input size, environment, and metric before comparing two implementations.

**Watch for:** Optimizing the easiest code to see instead of the measured bottleneck.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/diagnostics/tools-overview). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Profile before Optimizing**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Profile before Optimizing** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
