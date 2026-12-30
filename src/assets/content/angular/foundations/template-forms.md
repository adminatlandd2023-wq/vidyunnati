# A First Form

**Outcome:** Capture a short value and submit it intentionally.

Template-driven forms can suit a small form. Import `FormsModule`, give each `ngModel` control a `name`, and use `ngSubmit` on the form.

```html
<form (ngSubmit)="save()">
  <label for="topic">Topic</label>
  <input id="topic" name="topic" [(ngModel)]="topic" required />
  <button type="submit">Save</button>
</form>
```

The class owns `topic` and the `save()` action. The label makes the field understandable. Keep the submit button enabled or disabled according to the form state, and show a confirmation or error after submission.

## Try it

Add a single-field topic form. Submit a value and display it below the form. Try submitting an empty value and decide what feedback the user needs.

**Remember:** A form is a user workflow, not just an input element.

Source: [Angular template-driven forms](https://angular.dev/guide/forms/template-driven-forms).
## Apply it

Build or inspect a smallest complete example of **A First Form**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **A First Form** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
