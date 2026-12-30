# Optional and Missing Values

**Outcome:** Explain and use optional and missing values in a small Java program.

## Core idea

`Optional<T>` makes absence explicit in a return value. It can help avoid a surprise null, but it is not a replacement for every field or collection. Use `map`, `orElse`, or `orElseThrow` according to the caller contract.

## Apply the idea

Find a book by ID and return `Optional<Book>`. Handle missing IDs without calling `get()` blindly.

## Try it

What should the caller do when the value is absent?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Optional and Missing Values**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Optional and Missing Values** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
