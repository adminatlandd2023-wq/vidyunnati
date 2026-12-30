# Test a Component Contract

**Outcome:** Test behavior users can observe without coupling tests to private methods.

A component test should answer a question such as, "Does marking a lesson complete update the button and announce the result?" Render the component with `TestBed`, provide a fake progress service, trigger the visible button, and inspect the DOM. Keep private helper calls out of the test: users cannot call them.

For a signal-based input, set the input through `ComponentRef.setInput`, then run change detection. For asynchronous behavior, wait for stability before asserting. Include one failure state, such as a save error, so the contract covers what happens when a dependency fails.

## Try it

Write three assertions for a lesson completion button: initial label, label after click, and message after a rejected save. Which details would remain valid if you refactored the component internals?

**Remember:** Contract tests protect behavior while leaving implementation flexible.

Source: [Angular component testing](https://angular.dev/guide/testing/components-basics). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Test a Component Contract**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Test a Component Contract** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
