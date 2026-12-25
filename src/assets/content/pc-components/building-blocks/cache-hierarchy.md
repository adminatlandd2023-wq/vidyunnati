# CPU Cache: Keeping Data Close

**Outcome:** Explain why a CPU has small, fast caches beside larger RAM.

## Flow at a glance

```mermaid
flowchart LR
  A["CPU requests data"] --> B{"Cache hit?"}
  B -->|Yes| C["Use nearby data"]
  B -->|No| D["Fetch from lower cache or RAM"]
  D --> E["Continue work"]
```

A CPU can execute instructions faster than it can always fetch data from main memory. Caches keep recently or frequently used data near the cores. Typical designs use multiple cache levels, trading capacity, speed, and physical distance. A cache hit avoids a slower trip to RAM; a miss may stall work while data moves.

## Apply the idea

Cache size alone is not a universal performance score. Access patterns matter: a repeatedly used small dataset may fit well, while a large streaming dataset behaves differently. This is why benchmarks should match real workloads.

## Try it

Imagine repeatedly editing the same small table. Why might that behave differently from scanning a huge file once?

**Source:** [Further reading](https://www.intel.com/content/www/us/en/support/articles/000057727/processors.html). Reviewed 25 December 2026.
