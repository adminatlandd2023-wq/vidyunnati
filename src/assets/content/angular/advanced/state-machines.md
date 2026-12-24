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
