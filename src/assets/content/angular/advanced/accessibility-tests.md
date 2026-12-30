# Check Accessibility in a Real Flow

**Outcome:** Find failures that visual inspection misses.

Automated checks can catch missing labels and contrast problems, but they cannot tell whether the journey is understandable. Use both automated checks and a short manual path. Start at the top of a lesson, navigate with Tab and Shift+Tab, activate controls with keyboard keys, and verify focus remains visible.

Then inspect headings in order and test with a screen reader. A dynamic completion message should be announced, and an expanded module button should expose its state with `aria-expanded`. A button with only an icon needs an accessible name.

## Try it

Test one lesson flow with only the keyboard. Record the first place you cannot tell where focus is. Fix that problem before adding more ARIA attributes.

**Remember:** Semantic HTML and a coherent focus path are more valuable than decorative ARIA.

Source: [Angular accessibility best practices](https://angular.dev/best-practices/a11y). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Check Accessibility in a Real Flow**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Check Accessibility in a Real Flow** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
