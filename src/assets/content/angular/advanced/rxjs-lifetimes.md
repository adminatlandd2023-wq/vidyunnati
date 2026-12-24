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
