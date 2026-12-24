# Debug an Angular Page

**Outcome:** Narrow a problem before changing code.

Start with the first meaningful error in the browser console or terminal. Then identify whether the problem is in data, template, route, or request. A blank area can be caused by an `@if` condition, a failed HTTP request, or a component that never loaded.

Use breakpoints or temporary logging to inspect state at the relevant point. Remove temporary logs before release, especially when values could contain private data. Angular DevTools can help inspect the component tree when available.

## Try it

Deliberately misspell a bound property. Read the resulting error, identify the file and expression, then fix it. Repeat with a wrong route path and compare the symptoms.

**Remember:** Make one small hypothesis, test it, and keep the evidence.

Source: [Angular DevTools](https://angular.dev/tools/devtools).
