# Profile Before Optimising

**Outcome:** Explain and use profile before optimising in a small Java program.

## Core idea

Java Flight Recorder and profilers show runtime evidence about CPU, allocation, locks, and I/O. A benchmark must warm up the JVM and use representative data; one quick stopwatch run can mislead.

## Apply the idea

Choose one slow user journey, record a baseline, profile it, change one cause, and measure again.

## Try it

Is the bottleneck CPU, waiting, or allocation?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
