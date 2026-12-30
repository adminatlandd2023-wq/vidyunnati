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
## Apply it

Build or inspect a smallest complete example of **Methods and Parameters**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Methods and Parameters** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
