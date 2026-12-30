# Observable Streams

**Outcome:** Recognise when a stream begins and how it ends.

An Observable can emit values over time. An HTTP request typically emits a response and completes. A form's `valueChanges` can continue for as long as the form exists.

```typescript
readonly search = new FormControl('', { nonNullable: true });
readonly searchText$ = this.search.valueChanges.pipe(
  debounceTime(250),
  distinctUntilChanged()
);
```

This avoids reacting to every keystroke and repeated value. Import the operators from `rxjs`. Use `AsyncPipe` for template streams or `takeUntilDestroyed()` for an imperative subscription tied to a component. Avoid nesting subscriptions when operators such as `switchMap` can express the relationship.

## Try it

Log search changes while typing quickly. Compare the number of events with and without `debounceTime`.

**Remember:** Ask who owns the subscription and when it should stop.

Sources: [Angular RxJS interop](https://angular.dev/ecosystem/rxjs-interop) and [RxJS operators](https://rxjs.dev/guide/operators).
## Apply it

Build or inspect a smallest complete example of **Observable Streams**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Observable Streams** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
