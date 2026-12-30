# Safe Assembly

PC assembly is methodical rather than forceful. Work on a clean, stable surface, keep small screws organised, and consult the manuals for the exact case, motherboard, cooler, and power supply.

## Prepare the workspace

- Shut down and disconnect power from any equipment being handled.
- Use appropriate electrostatic-discharge precautions.
- Keep liquids and loose metal objects away from components.
- Identify the case standoffs and the motherboard's required mounting points.
- Keep component manuals available for connector locations and installation order.

## A practical assembly sequence

```mermaid
flowchart TD
  A[Prepare workspace] --> B[Install CPU, RAM and SSD]
  B --> C[Mount motherboard]
  C --> D[Install power supply and route cables]
  D --> E[Install cooler and graphics card]
  E --> F[Inspect connections]
  F --> G[First boot and firmware check]
```

The best order varies with the case and cooler. For example, a large air cooler may be easier to install before the board is mounted, while some liquid coolers are easier to attach later.

## Before applying power

Check that the motherboard is supported by the correct standoffs, the CPU cooler is installed according to its instructions, the required power connectors are seated, and no loose screws remain in the case. Verify that fans and cables cannot obstruct moving blades.

## First boot

Connect a monitor to the correct display output, attach a keyboard, and power on. A first boot may take longer while firmware trains memory. If there is no display, use the motherboard's documented diagnostic indicators and troubleshoot one change at a time.

> [!WARNING]
> Never open a power supply enclosure. Its internal components can retain dangerous electrical charge even after it is unplugged.
## Apply it

Build or inspect a smallest complete example of **Safe Assembly**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Safe Assembly** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
