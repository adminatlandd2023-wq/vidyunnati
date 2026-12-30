# Navigation Links

**Outcome:** Use links that keep application navigation predictable.

Import `RouterLink` in a standalone component and bind a destination. A link communicates navigation to browsers and assistive technology.

```html
<a [routerLink]="['/courses', course.id]">Open {{ course.title }}</a>
```

Use a button for an action such as “Save” and a link for “Open course.” The router assembles the URL from segments. For a dynamic destination, prefer a segment array over manually concatenating a URL string. A direct refresh must also be supported by the web host or by hash routing.

## Try it

Add links to two course IDs. Open each in a new tab and verify that the address bar points to the intended course.

**Remember:** Choose semantic elements by what the user is doing.

Source: [Angular navigation guide](https://angular.dev/guide/routing/navigate-to-routes).
## Apply it

Build or inspect a smallest complete example of **Navigation Links**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Navigation Links** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
