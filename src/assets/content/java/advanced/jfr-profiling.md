# Profile Before Optimising

**Outcome:** Explain and use profile before optimising in a small Java program.

## Core idea

Java Flight Recorder and profilers show runtime evidence about CPU, allocation, locks, and I/O. A benchmark must warm up the JVM and use representative data; one quick stopwatch run can mislead.

## Apply the idea

Choose one slow user journey, record a baseline, profile it, change one cause, and measure again.

## Try it

Is the bottleneck CPU, waiting, or allocation?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Profile Before Optimising**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Profile Before Optimising** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
