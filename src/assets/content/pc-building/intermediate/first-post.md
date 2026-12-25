# First Power-On and POST

**Outcome:** Interpret the first startup without guessing.

## Flow at a glance

```mermaid
flowchart TD
  A["Press power"] --> B{"Power and diagnostics?"}
  B -->|No| C["Check PSU and cables"]
  B -->|Yes| D{"Firmware image?"}
  D -->|No| E["Check display and POST indicators"]
  D -->|Yes| F["Enter firmware setup"]
```

Connect the monitor, keyboard, and power. Watch for motherboard diagnostic LEDs, beep codes, or an image showing firmware setup. The first boot can take longer while memory is trained. If there is no display, distinguish no power, no POST, and no operating system. These are different problems with different checks.

## Apply the idea

Start with obvious connections: wall power, PSU switch, CPU and main board power, display input, and the board?s recommended memory slots. Avoid repeated rapid power cycling. If startup fails, reduce to the minimum supported hardware and use the board manual?s diagnostic sequence.

## Try it

Write down the first two checks you would make for a powered PC with no image.

**Source:** [Manufacturer or standards guidance](https://www.intel.com/content/www/us/en/support/articles/000021605/processors.html). Reviewed 25 December 2026.
