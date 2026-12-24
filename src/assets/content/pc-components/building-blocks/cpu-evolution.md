# CPU: From Instructions to Cores

**Outcome:** Explain what a CPU core does and why core count is only one performance factor.

A CPU fetches, decodes, and executes instructions. Early microprocessors placed a programmable processor on a chip; later designs improved caches, instruction handling, power control, and parallel work. A core is one execution engine. Several cores can run independent threads, but a program must expose parallel work to benefit fully.

## Apply the idea

Compare processors using the application you will actually run. Architecture, memory access, thermal limits, and software behavior can matter more than a headline clock or core count. A CPU also needs a compatible socket, firmware, cooler, and power delivery.

## Try it

Give one task that can divide work across many cores and one task that may wait on a single thread.

**Source:** [Further reading](https://www.intel.com/content/www/us/en/gaming/resources/cpu-clock-speed.html). Reviewed 25 December 2026.
