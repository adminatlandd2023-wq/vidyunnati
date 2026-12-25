# Methods and Parameters

**Outcome:** Explain and use methods and parameters in a small Java program.

## Core idea

A method names one operation and can receive parameters and return a result. Return types form part of its contract; `void` means the method returns no value. Small methods are easier to test and reuse than copied blocks of code.

## Apply the idea

Extract a `calculateTotal` method from repeated price arithmetic. Test it with zero, one, and several items. Keep printing outside the calculation method.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
static int total(int price, int quantity) {
    return price * quantity;
}
```

## Try it

What is the difference between a parameter and a return value?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
