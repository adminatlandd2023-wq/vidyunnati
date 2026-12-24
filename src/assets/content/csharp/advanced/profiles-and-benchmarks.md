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
