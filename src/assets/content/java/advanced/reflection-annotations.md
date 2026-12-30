# Reflection and Annotations

**Outcome:** Explain and use reflection and annotations in a small Java program.

## Core idea

Annotations attach metadata; frameworks often inspect them through reflection or generated code. Reflection is powerful but can hide dependencies and complicate testing, startup, or native compilation. Prefer explicit contracts when possible.

## Apply the idea

Find one annotation in a framework and trace what scans or processes it. Distinguish a compile-time annotation processor from runtime reflection.

## Try it

What behavior actually reads the annotation?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Reflection and Annotations**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Reflection and Annotations** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
