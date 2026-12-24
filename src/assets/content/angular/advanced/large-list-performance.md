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
