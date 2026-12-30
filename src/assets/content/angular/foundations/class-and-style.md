# Class and Style Bindings

**Outcome:** Show a visual state using component data.

Bind a CSS class to a boolean instead of changing an element's class manually.

```html
<article [class.completed]="done()">Lesson</article>
```

```css
article.completed { border-color: green; }
```

The class should reinforce meaning already available in text or an accessible label. A color-only border is not enough to communicate completion. Style bindings can set individual CSS properties, but keep most visual rules in CSS so the template stays readable.

## Try it

Create a completion toggle. Change both the class and a visible text label from the same state. Check how the interface appears without color.

**Remember:** One state value should drive every representation of that state.

Source: [Angular class and style binding](https://angular.dev/guide/templates/binding#css-class-and-style-property-bindings).
## Apply it

Build or inspect a smallest complete example of **Class and Style Bindings**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Class and Style Bindings** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
