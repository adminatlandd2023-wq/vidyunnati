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
