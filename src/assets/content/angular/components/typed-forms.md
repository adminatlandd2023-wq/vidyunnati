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
