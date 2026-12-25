# Optional and Missing Values

**Outcome:** Explain and use optional and missing values in a small Java program.

## Core idea

`Optional<T>` makes absence explicit in a return value. It can help avoid a surprise null, but it is not a replacement for every field or collection. Use `map`, `orElse`, or `orElseThrow` according to the caller contract.

## Apply the idea

Find a book by ID and return `Optional<Book>`. Handle missing IDs without calling `get()` blindly.

## Try it

What should the caller do when the value is absent?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
