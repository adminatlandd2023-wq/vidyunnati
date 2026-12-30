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
## Apply it

Build or inspect a smallest complete example of **Template Bindings**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Template Bindings** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
