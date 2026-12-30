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
## Apply it

Build or inspect a smallest complete example of **Conditional and Repeated Views**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Conditional and Repeated Views** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
