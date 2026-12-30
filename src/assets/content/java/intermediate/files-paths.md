# Files and Paths

**Outcome:** Explain and use files and paths in a small Java program.

## Core idea

The `Path` and `Files` APIs handle common filesystem work. Paths can be relative to the current working directory, which may differ between an IDE and a terminal. Close streams promptly and do not assume a file exists.

## Apply the idea

Read a small UTF-8 text file, count lines, and report a missing path clearly. Run from two working directories to observe the difference.

## Try it

Where is a relative path resolved?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Files and Paths**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Files and Paths** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
