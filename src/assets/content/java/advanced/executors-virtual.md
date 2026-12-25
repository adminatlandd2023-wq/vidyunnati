# Executors and Virtual Threads

**Outcome:** Explain and use executors and virtual threads in a small Java program.

## Core idea

An executor manages task execution separately from task creation. Virtual threads make many blocking I/O operations more economical, but they do not accelerate CPU-bound calculations. Choose a concurrency model from workload measurements, not fashion.

## Apply the idea

Compare a batch of network waits with a batch of heavy calculations. Decide which might benefit from virtual threads and what you would measure.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    var result = executor.submit(() -> fetchRemoteData());
    System.out.println(result.get());
}
```

## Try it

Does the workload mostly wait or compute?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
