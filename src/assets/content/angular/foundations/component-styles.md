# Component Styles

**Outcome:** Style a component without depending on unrelated page markup.

Place styles near the component that owns the interface. A component can reference a stylesheet with `styleUrl`:

```typescript
@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
})
export class CourseCardComponent {}
```

Give elements meaningful classes such as `.course-card__title`. Prefer layout rules that work at narrow widths, then add a media query when the layout needs more space. Angular's default style encapsulation scopes component styles, but global typography, design tokens, and reset rules can still belong in the application's global stylesheet.

## Try it

Create a card with a title and description. Give it padding, a border, and readable contrast. Narrow the browser window. If text overflows, fix the layout rather than shrinking the text until it is hard to read.

**Remember:** Styles should support the content at different screen sizes.

Source: [Angular styling guide](https://angular.dev/guide/components/styling).
