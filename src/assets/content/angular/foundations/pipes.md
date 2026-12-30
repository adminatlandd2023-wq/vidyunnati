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
## Apply it

Build or inspect a smallest complete example of **Display Values with Pipes**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Display Values with Pipes** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
