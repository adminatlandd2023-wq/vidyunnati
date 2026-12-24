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
