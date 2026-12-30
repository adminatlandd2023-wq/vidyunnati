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
## Apply it

Build or inspect a smallest complete example of **Defer a Heavy View**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Defer a Heavy View** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
