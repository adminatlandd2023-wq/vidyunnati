# Events and State

**Outcome:** Change state in response to a button click.

An event binding calls a component method. The method updates state, and the template displays the new value. A signal makes that flow explicit.

```typescript
readonly selected = signal(false);
toggle(): void { this.selected.update(value => !value); }
```

```html
<button type="button" (click)="toggle()">Toggle selection</button>
<p>{{ selected() ? 'Selected' : 'Not selected' }}</p>
```

Use `type="button"` when the button is inside a form but should not submit it. Avoid changing the DOM directly to simulate state; update the state and let Angular render.

## Try it

Add a counter that increases on click and a reset button. Check that the displayed number always agrees with the state value.

**Remember:** Events describe what happened; component state describes the result.

Source: [Angular event listeners](https://angular.dev/guide/templates/event-listeners).
## Apply it

Build or inspect a smallest complete example of **Events and State**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Events and State** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
