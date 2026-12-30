# Dates, Time Zones and Durations

**Outcome:** Explain and use dates, time zones and durations in a small Java program.

## Core idea

The `java.time` types distinguish a calendar date, a local clock time, an instant, a time zone, and an elapsed duration. Choosing the wrong type can create ambiguous schedules or incorrect comparisons.

## Apply the idea

Represent a birthday as `LocalDate` and an event deadline as an `Instant`. Format each for a reader in a chosen zone.

## Try it

Why is a local clock time insufficient for a worldwide deadline?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Dates, Time Zones and Durations**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Dates, Time Zones and Durations** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
