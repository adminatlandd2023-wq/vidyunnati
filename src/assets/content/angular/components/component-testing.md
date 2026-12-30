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
## Apply it

Build or inspect a smallest complete example of **Test a Component**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test a Component** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.


> **Example scope:** The code above is an illustrative fragment. Add the imports, standalone component/test declaration, providers, route context, and template shown in your project before running it; verify the exact Angular 22 API in the linked official guide.