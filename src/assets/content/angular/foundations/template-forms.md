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
