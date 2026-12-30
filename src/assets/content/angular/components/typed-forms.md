# Typed Forms

**Outcome:** Keep form values predictable in TypeScript.

Reactive form controls carry types. A default `FormControl<string | null>` can become `null` after reset. Use `nonNullable` when a string should remain a string.

```typescript
readonly title = new FormControl('', { nonNullable: true });
```

For a group, define related controls together and understand the difference between `.value` and `.getRawValue()`: disabled controls can be omitted from `.value`. Treat form typing as a development aid and still validate data on the server.

## Try it

Create a title and description form group. Reset it and inspect the values. Disable one control and compare `.value` with `.getRawValue()`.

**Remember:** Type the state your form really permits, including nullability.

Source: [Angular typed forms](https://angular.dev/guide/forms/typed-forms).
## Apply it

Build or inspect a smallest complete example of **Typed Forms**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Typed Forms** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
