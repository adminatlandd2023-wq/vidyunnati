# Defer a Heavy View

**Outcome:** Delay nonessential UI without hiding the main task.

Angular's `@defer` can split a standalone component into a later-loaded chunk. Use it for an optional diagram, rich preview, or secondary panel. Keep the lesson heading and core instructions available immediately.

```html
@defer (on viewport) {
  <app-course-diagram />
} @placeholder {
  <p>Diagram appears when this section comes into view.</p>
} @error {
  <p>The diagram could not load. Continue with the text below.</p>
}
```

Measure the resulting load time and check how the placeholder changes when content arrives. A deferred component referenced eagerly elsewhere in the same template may not split as expected.

## Try it

Find one secondary component in a lesson. Defer it and inspect the production build's chunks. Check that the page still makes sense if loading fails.

**Remember:** Defer optional weight, not the information needed to start learning.

Source: [Angular deferred loading](https://angular.dev/guide/templates/defer). Reviewed 25 December 2026.
