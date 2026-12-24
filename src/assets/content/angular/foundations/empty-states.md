# Loading and Empty States

**Outcome:** Explain what the page is doing before data appears.

A list can be loading, ready with items, ready with no items, or unable to load. Those states need distinct messages. An empty array shown during loading can mislead the user into thinking nothing exists.

```html
@if (loading()) { <p>Loading courses…</p> }
@else if (error()) { <p role="alert">Courses could not be loaded.</p> }
@else if (courses().length === 0) { <p>No courses are available yet.</p> }
@else { <!-- render course cards --> }
```

Offer a retry action for recoverable failures. Avoid an endless spinner when a request stalls.

## Try it

Write four screenshots or sketches of the same course list, one for each state. Check that a visitor can tell what to do next.

**Remember:** Empty is a successful result; failure is a different state.

Source: [Angular template control flow](https://angular.dev/guide/templates/control-flow).
