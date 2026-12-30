# FPGA, ASIC and the Flexibility Tradeoff

**Outcome:** Compare reconfigurable and fixed-function hardware.

## Flow at a glance

```mermaid
flowchart TD
  A["Specialized workload"] --> B{"Design likely to change?"}
  B -->|Yes| C["Evaluate FPGA flexibility"]
  B -->|No| D["Evaluate ASIC economics"]
  C --> E["Measure power, speed and cost"]
  D --> E
```

An FPGA contains configurable logic that can be wired into different circuits after manufacture. An ASIC is fabricated for a particular design. An FPGA can speed development and serve changing requirements, while a mature ASIC may provide better efficiency or unit economics at high volume. Neither is automatically best for every task.

## Apply the idea

Consider development cost, production quantity, power, performance, latency, and how often the algorithm changes. A proof of concept on an FPGA can test a hardware design before the expense of custom fabrication.

## Try it

If a protocol changes frequently, which technology preserves more flexibility and why?

**Source:** [Further reading](https://www.amd.com/en/products/adaptive-socs-and-fpgas/what-is-an-fpga.html). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **FPGA, ASIC and the Flexibility Tradeoff**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **FPGA, ASIC and the Flexibility Tradeoff** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
