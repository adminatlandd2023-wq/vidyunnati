# Conditional and Repeated Views

**Outcome:** Show an empty state or a list from component data.

Angular's template control flow describes which elements exist. Use `@if` for a condition and `@for` for a collection.

```html
@if (courses.length === 0) {
  <p>No courses yet.</p>
} @else {
  @for (course of courses; track course.id) {
    <p>{{ course.title }}</p>
  }
}
```

The `track` expression gives Angular a stable identity for each item. A database ID is better than a changing position when items may be inserted, removed, or reordered. Keep the empty state helpful so the page still makes sense before data arrives.

## Try it

Start with an empty `courses` array, then add two objects with distinct IDs. Confirm that the empty message disappears and both titles appear. Change the order and check the display again.

**Remember:** The template should describe states the user can actually encounter.

Source: [Angular control flow guide](https://angular.dev/guide/templates/control-flow).
