# Treat Dynamic HTML as Untrusted

**Outcome:** Keep user-controlled text out of executable HTML contexts.

Angular escapes interpolated text and sanitizes values in security-sensitive template bindings. That protection can be weakened by direct DOM writes or by bypass APIs. If a lesson contains Markdown from another source, render it through a pipeline that sanitizes or escapes HTML and verify that links cannot execute scripts.

```html
<p>{{ learnerQuestion }}</p>
```

The interpolation above displays a question as text. Building an HTML string from the same question and assigning it to `innerHTML` outside Angular changes the risk. Use `DomSanitizer.bypassSecurityTrustHtml` only for content whose safety is already established and tightly controlled.

## Try it

Trace one dynamic value from input to display. Identify where it enters the template and whether any direct DOM API handles it. Remove unnecessary HTML handling.

**Remember:** Data becomes risky when it is interpreted as code or markup.

Source: [Angular security guide](https://angular.dev/best-practices/security). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Treat Dynamic HTML as Untrusted**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Treat Dynamic HTML as Untrusted** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
