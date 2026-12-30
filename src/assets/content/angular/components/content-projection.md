# Content Projection

**Outcome:** Let a parent supply flexible content inside a reusable shell.

An input works well for a simple value such as a title. Content projection helps when the parent needs to provide richer markup.

```html
<!-- panel template -->
<section class="panel"><ng-content /></section>
```

```html
<app-panel><h2>Course progress</h2><p>Two lessons complete.</p></app-panel>
```

The panel owns the frame. The parent owns the content. Keep accessibility in mind: the projected heading must still fit the surrounding page hierarchy. If a component has several content areas, selected projection slots can make their roles explicit.

## Try it

Create one panel and use it with two different bodies. Decide which styling belongs to the panel and which belongs to the caller.

**Remember:** Project content when callers need markup, not just a scalar value.

Source: [Angular content projection](https://angular.dev/guide/components/content-projection).
## Apply it

Build or inspect a smallest complete example of **Content Projection**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Content Projection** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
