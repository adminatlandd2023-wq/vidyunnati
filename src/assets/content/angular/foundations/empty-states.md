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
## Apply it

Build or inspect a smallest complete example of **Loading and Empty States**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Loading and Empty States** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
