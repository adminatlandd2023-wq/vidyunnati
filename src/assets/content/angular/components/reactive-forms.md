# Reactive Forms

**Outcome:** Represent a form value and its validation in TypeScript.

Reactive forms give you explicit controls and observable value changes. Import `ReactiveFormsModule` in the component using form directives.

```typescript
import { FormControl, ReactiveFormsModule } from '@angular/forms';

readonly question = new FormControl('', { nonNullable: true });
```

```html
<label for="question">Question</label>
<input id="question" [formControl]="question" />
```

The control holds the value and can be reset or validated without reading the DOM manually. For related fields, use a `FormGroup`. Keep the data shape close to what the form actually asks for.

## Try it

Add a question field and a button that displays `question.value`. Reset it afterward. Confirm that the input and class value stay in sync.

**Remember:** A visible label helps both users and assistive technology.

Source: [Angular reactive forms guide](https://angular.dev/guide/forms/reactive-forms).
## Apply it

Build or inspect a smallest complete example of **Reactive Forms**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Reactive Forms** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
