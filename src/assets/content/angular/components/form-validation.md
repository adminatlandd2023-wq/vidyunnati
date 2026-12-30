# Validate and Explain Errors

**Outcome:** Give a user a clear next step when input is invalid.

Validators describe requirements. Show an error after the control has been touched or after a submit attempt, so the first view is not covered in warnings.

```typescript
readonly email = new FormControl('', {
  nonNullable: true,
  validators: [Validators.required, Validators.email],
});
```

```html
@if (email.touched && email.hasError('email')) {
  <p id="email-error">Enter an email address such as name@example.com.</p>
}
```

Add `aria-describedby="email-error"` when the error is visible. A form valid in the browser may still be invalid on the server; repeat essential validation there. Never rely on a disabled button alone to explain what needs fixing.

## Try it

Submit an empty form, then an invalid email, then a valid email. Check that each state gives useful feedback.

**Remember:** Validation should explain the requirement, not merely announce “invalid.”

Source: [Angular form validation guide](https://angular.dev/guide/forms/form-validation).
## Apply it

Build or inspect a smallest complete example of **Validate and Explain Errors**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Validate and Explain Errors** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.


> **Example scope:** The code above is an illustrative fragment. Add the imports, standalone component/test declaration, providers, route context, and template shown in your project before running it; verify the exact Angular 22 API in the linked official guide.