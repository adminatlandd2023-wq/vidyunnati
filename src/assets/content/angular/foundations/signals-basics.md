# Signals and Derived Values

**Outcome:** Store a changing value and derive another value from it.

## Flow at a glance

```mermaid
flowchart LR
  A["User action"] --> B["Set signal value"]
  B --> C["Computed values update"]
  C --> D["Template reads new state"]
```

A signal holds a value. Read it by calling it, and change it with `set` or `update`. A `computed` signal derives a value from signals it reads.

```typescript
import { computed, signal } from '@angular/core';

readonly completed = signal(0);
readonly message = computed(() => `${this.completed()} lessons done`);

finishLesson(): void {
  this.completed.update(count => count + 1);
}
```

In the template, write `{{ message() }}`. The derived value changes when `completed` changes. Avoid copying `message` into a second writable property, which could drift out of sync.

## Try it

Add a “Complete lesson” button. Click it twice and watch the message change. Then add a `computed` value that returns `true` after three completions.

**Remember:** Store the smallest necessary state and derive the rest.

Source: [Angular signals guide](https://angular.dev/guide/signals).
## Apply it

Build or inspect a smallest complete example of **Signals and Derived Values**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Signals and Derived Values** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
