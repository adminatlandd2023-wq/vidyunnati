# Async Validation

**Outcome:** Check a value that requires a server response.

Some rules cannot be checked locally, such as whether a username is already taken. An async validator returns an Observable or Promise of validation errors or `null`. Run it after basic local validation succeeds, and avoid making a network request for every keystroke by choosing an appropriate update strategy or delay.

The server must repeat the check when saving, because availability can change between validation and submission. Explain a temporary network failure separately from “name is taken.”

## Try it

Design three states for a username field: checking, available, and unavailable. Add a fourth state for a failed request. Write one clear message for each.

**Remember:** Async validation improves feedback; it cannot reserve the value.

Source: [Angular form validation](https://angular.dev/guide/forms/form-validation#creating-asynchronous-validators).
