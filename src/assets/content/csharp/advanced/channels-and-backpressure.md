# Queue Work with Channels

**Outcome:** Sketch what should happen when the queue is full or the process stops.

## Core idea

A channel connects producers and consumers asynchronously. A bounded channel limits how much work can wait in memory and can make a producer pause when consumers lag. This is useful for background pipelines, not for every collection. Define ownership, cancellation, shutdown, and how failures are reported before placing important work in an in-process queue.

```csharp
var channel = Channel.CreateBounded<string>(100);
await channel.Writer.WriteAsync("course:42", ct);
```

## Try it

Sketch what should happen when the queue is full or the process stops. Decide whether important work needs durable storage.

**Watch for:** Treating an in-memory queue as a durable message broker.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/extensions/channels). Reviewed 25 December 2026.
