# Model an Async State Explicitly

**Outcome:** Avoid impossible combinations of loading and error flags.

Three booleans such as `loading`, `failed`, and `hasData` can represent contradictory states. A tagged union makes every valid state explicit. The template can then render one branch at a time.

```typescript
type LoadState<T> =
  | { kind: 'loading' }
  | { kind: 'ready'; value: T }
  | { kind: 'empty' }
  | { kind: 'error'; message: string };

readonly courses = signal<LoadState<Course[]>>({ kind: 'loading' });
```

After a request, set `ready` when records exist and `empty` when none exist. Catch failures and set `error`. In a `@switch (courses().kind)` block, cover each branch. Decide whether a retry returns to `loading` and whether old data stays visible.

## Try it

List the states of a message inbox. Include a first load, an empty inbox, a successful load, and a recoverable failure. Sketch the action that moves from each state to the next.

**Remember:** A clear state model improves both UI and tests.

Source: [Angular signals guide](https://angular.dev/guide/signals). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Model an Async State Explicitly**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Model an Async State Explicitly** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
