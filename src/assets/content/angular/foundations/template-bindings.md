# Template Bindings

**Outcome:** Choose the right binding for text, properties, and events.

The class holds state. The template shows it and responds to the user. These three bindings cover many everyday interactions:

```html
<h2>{{ courseTitle }}</h2>
<button [disabled]="saving" (click)="save()">Save</button>
```

Interpolation displays a value as text. `[disabled]` sets the button's DOM property from a class value. `(click)` calls a class method when the event occurs. Do not call a costly method repeatedly from a template to calculate display data; calculate once or use a computed signal when the value depends on signals.

## Try it

Add a button to your page. Set `saving = true` and observe that it cannot be clicked. Set it to `false`, then make `save()` update a status string displayed with interpolation.

**Remember:** Use property binding for DOM properties and event binding for user actions.

Source: [Angular binding guide](https://angular.dev/guide/templates/binding).
