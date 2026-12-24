# Test a Component

**Outcome:** Test behavior visible to a user.

Use Angular's `TestBed` to create a component with the same dependency injection and template rules it uses in the app. A focused test checks one outcome, such as a button changing a label.

```typescript
const fixture = TestBed.createComponent(CounterComponent);
fixture.detectChanges();
const button = fixture.nativeElement.querySelector('button');
button.click();
fixture.detectChanges();
expect(fixture.nativeElement.textContent).toContain('1');
```

Use your project's configured test runner. If the component loads data, supply a fake service or Angular's HTTP testing tools. Test what the user can observe rather than private methods or implementation details.

## Try it

Write one test for your lesson-completion button. Make it fail by removing the state update, then restore the behavior and confirm it passes.

**Remember:** A useful test catches a real regression.

Source: [Angular testing guide](https://angular.dev/guide/testing).
