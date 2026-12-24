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
