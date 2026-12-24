# Signals and RxJS Together

**Outcome:** Connect synchronous UI state with an asynchronous stream.

Signals are convenient for values read by templates. Observables describe streams such as HTTP responses and form events. Angular offers interop helpers to move between them when a feature needs both.

```typescript
readonly courses = toSignal(this.courseService.list(), { initialValue: [] });
readonly count = computed(() => this.courses().length);
```

`toSignal` subscribes in an injection context and needs an initial value unless the stream emits immediately. Decide what an empty initial value means: it can hide the difference between loading and an actual empty result. Model loading or failure separately when it matters.

## Try it

Convert one read-only stream to a signal. Add a loading indicator and confirm it disappears only after the request finishes.

**Remember:** Pick one clear source of truth and bridge only at the boundary.

Source: [Angular RxJS interop](https://angular.dev/ecosystem/rxjs-interop).
