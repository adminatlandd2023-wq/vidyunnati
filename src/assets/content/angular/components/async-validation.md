# Async Validation

**Outcome:** Check a value that requires a server response.

Some rules cannot be checked locally, such as whether a username is already taken. An async validator returns an Observable or Promise of validation errors or `null`. Run it after basic local validation succeeds, and avoid making a network request for every keystroke by choosing an appropriate update strategy or delay.

The server must repeat the check when saving, because availability can change between validation and submission. Explain a temporary network failure separately from “name is taken.”

## Try it

Design three states for a username field: checking, available, and unavailable. Add a fourth state for a failed request. Write one clear message for each.

**Remember:** Async validation improves feedback; it cannot reserve the value.

Source: [Angular form validation](https://angular.dev/guide/forms/form-validation#creating-asynchronous-validators).
## Apply it

Build or inspect a smallest complete example of **Async Validation**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Async Validation** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
