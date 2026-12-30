# Your First Test

**Outcome:** Check a pure behavior before building a larger test.

Not every test needs a browser. Start with a small function that turns input into an expected result.

```typescript
export function courseLabel(title: string): string {
  return title.trim() || 'Untitled course';
}
```

Use the test runner configured in your project to assert that an ordinary title is preserved and a whitespace-only title gets the fallback. This test catches a regression if the fallback is removed. For component interactions, use Angular's testing utilities after the basic function is clear.

## Try it

Write the two assertions, make one fail on purpose, then restore the function. Explain what behavior the test protects.

**Remember:** Test outcomes that matter, not the current spelling of your code.

Source: [Angular testing overview](https://angular.dev/guide/testing).
## Apply it

Build or inspect a smallest complete example of **Your First Test**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Your First Test** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
