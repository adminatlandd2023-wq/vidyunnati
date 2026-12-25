# Cancel Stale Searches

**Outcome:** Keep an older search response from replacing a newer one.

## Flow at a glance

```mermaid
flowchart LR
  A["Search term changes"] --> B["Debounce"]
  B --> C["switchMap starts latest request"]
  C --> D["Previous inner subscription ends"]
  C --> E["Show latest result"]
```

If a user types quickly, several requests can overlap. `switchMap` unsubscribes from the previous inner Observable when a new search term arrives.

```typescript
readonly results$ = this.search.valueChanges.pipe(
  debounceTime(250),
  distinctUntilChanged(),
  switchMap(term => this.api.search(term))
);
```

This is a good fit for a read-only search. It is usually a poor fit for a save operation, because canceling a client subscription does not reliably undo a server mutation. Handle empty terms explicitly rather than sending unnecessary requests.

## Try it

Search for “ang”, then “angular” before the first request completes. Check that the displayed results correspond to the latest term.

**Remember:** Choose an RxJS operator based on the work's meaning, not just its syntax.

Source: [RxJS switchMap](https://rxjs.dev/api/operators/switchMap).
