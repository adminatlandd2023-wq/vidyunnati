# Safe Template Expressions

**Outcome:** Display a possibly missing value without a broken page.

Templates evaluate expressions against component state. Use optional chaining for a value that may be absent while data loads.

```html
<h1>{{ selectedCourse?.title ?? 'Choose a course' }}</h1>
```

This gives the user a meaningful fallback. If the absence means an error, show an error state instead of hiding it behind a default. Keep complex calculations in the class or a computed signal so templates remain readable. Angular escapes text interpolation, which helps when displaying ordinary user text.

## Try it

Start with `selectedCourse = null`, then supply a course. Check that both states render clearly. Try a malformed object and notice that TypeScript helps only if the value has a trustworthy type.

**Remember:** Design for missing data on purpose.

Source: [Angular expression syntax](https://angular.dev/guide/templates/expression-syntax).
## Apply it

Build or inspect a smallest complete example of **Safe Template Expressions**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Safe Template Expressions** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
