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
## Apply it

Build or inspect a smallest complete example of **Signals and RxJS Together**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Signals and RxJS Together** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
