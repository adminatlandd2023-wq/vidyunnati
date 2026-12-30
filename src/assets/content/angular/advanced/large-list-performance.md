# Keep Large Lists Responsive

**Outcome:** Reduce unnecessary work in a long list.

A catalogue with hundreds of lessons can become slow if each update recreates every row. Give repeated items a stable identity with `track`. This helps Angular reuse DOM nodes when the array changes.

```html
@for (lesson of lessons(); track lesson.id) {
  <app-lesson-row [lesson]="lesson" />
}
```

Avoid tracking by array position when rows can be inserted or reordered. If thousands of rows must be shown, consider pagination or virtualization so the browser does not render everything at once. Keep search and filtering outside expensive template expressions; derive the visible list from state in one place.

## Try it

Add a lesson near the top of a list and watch whether existing row components retain their state. Compare stable IDs with position-based tracking.

**Remember:** Stable identity matters before advanced rendering tricks.

Source: [Angular control flow guide](https://angular.dev/guide/templates/control-flow). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Keep Large Lists Responsive**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Keep Large Lists Responsive** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
