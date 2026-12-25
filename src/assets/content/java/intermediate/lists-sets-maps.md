# Lists, Sets and Maps

**Outcome:** Explain and use lists, sets and maps in a small Java program.

## Core idea

A `List` preserves sequence and can contain duplicates; a `Set` represents unique elements; a `Map` associates keys with values. Select by the operation you need, not by habit. Ordering guarantees depend on the implementation.

## Apply the idea

Store students in a list, unique subjects in a set, and subject scores in a map. Test duplicate insertion and missing keys.

## Illustrative fragment

The surrounding class or configuration is omitted for focus.

```java
Map<String, Integer> scores = new HashMap<>();
scores.put("math", 92);
int score = scores.getOrDefault("math", 0);
```

## Try it

Which structure answers ?score for this subject? directly?

**Further reading:** [Official Java learning guides](https://dev.java/learn/). Reviewed 25 December 2026.
