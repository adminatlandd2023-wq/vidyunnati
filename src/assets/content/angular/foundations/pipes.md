# Display Values with Pipes

**Outcome:** Format a value for display without changing stored data.

A pipe transforms a value in a template. Built-in examples include dates, numbers, and currency.

```html
<time>{{ publishedAt | date:'mediumDate' }}</time>
```

Import `DatePipe` in a standalone component using it. The pipe changes presentation, while `publishedAt` stays as the original value. Choose a locale and timezone deliberately for content viewed across regions. If the value is absent, show a useful fallback rather than an unexplained blank.

## Try it

Display one date and one number with built-in pipes. Compare the formatted result with the value in the class. Note which representation belongs in storage and which belongs in the UI.

**Remember:** Keep formatting at the display boundary.

Source: [Angular pipes guide](https://angular.dev/guide/templates/pipes).
