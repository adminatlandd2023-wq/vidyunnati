# End Streams With Their Owner

**Outcome:** Prevent subscriptions from outliving the component that needs them.

Angular can clean up an observable subscription when you use the `async` pipe in a template. For an imperative subscription, use `takeUntilDestroyed` so teardown follows the component's `DestroyRef`.

```typescript
private readonly destroyRef = inject(DestroyRef);

ngOnInit(): void {
  this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(params => this.load(params.get('id')));
}
```

The call to `takeUntilDestroyed` here receives an explicit `DestroyRef` because `ngOnInit` is outside an injection context. A root service has a longer lifetime, so ask whether its stream should stop on service destruction or on each request instead. An HTTP request normally completes by itself, but live events may not.

## Try it

Find one manual subscription in an app. Identify its owner and when it should stop. Replace an unmanaged subscription with a template `async` pipe or `takeUntilDestroyed`.

**Remember:** Every long-lived stream needs a clear owner.

Source: [Angular RxJS interop](https://angular.dev/ecosystem/rxjs-interop/take-until-destroyed). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **End Streams With Their Owner**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **End Streams With Their Owner** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
