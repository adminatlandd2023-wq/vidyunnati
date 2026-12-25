# Classes and Objects

**Outcome:** Explain and use classes and objects in a small Java program.

## Core idea

A class describes fields and methods; an object is one instance with its own state. Model a real concept only when it helps organise behavior. Public methods can express allowed operations while private fields protect internal details.

## Apply the idea

Create a `BankAccount` with a balance and a `deposit` method that rejects negative amounts. Make two accounts and confirm changing one does not change the other.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
class Book {
    private final String title;
    Book(String title) { this.title = title; }
    String title() { return title; }
}
```

## Try it

Which parts belong to the class definition and which to an instance?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
