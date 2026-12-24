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
