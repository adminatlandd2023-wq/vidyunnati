# Your First Component

**Outcome:** Build a small, reusable piece of the interface.

A component has a TypeScript class, a template, and optional styles. Its selector lets a parent place it in the page.

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: '<p>Hello, {{ name }}!</p>',
})
export class GreetingComponent {
  name = 'learner';
}
```

Import `GreetingComponent` in the parent component's `imports` array, then place `<app-greeting />` in that parent's template. Angular evaluates `{{ name }}` from the greeting component's class.

## Try it

Add a greeting to your Learning Hub page. Change `name` and observe which part of the page updates. If Angular reports an unknown element, check the parent component's `imports` array and the selector spelling.

**Remember:** Give each component one clear job. Later, inputs will let the parent supply the name.

Source: [Angular component guide](https://angular.dev/guide/components).
