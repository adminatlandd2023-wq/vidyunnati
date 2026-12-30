# Measure and Improve Performance

**Outcome:** Find one measured bottleneck before changing code.

Begin with a production build and browser performance tools. Look at initial JavaScript size, slow requests, and interaction delays. Split a seldom-used route if it dominates initial loading. Reduce expensive template work if a repeated view slows interaction.

Use `@defer` for a nonessential section that can render later, such as a large chart below the fold. Give users a useful placeholder and an error state when appropriate. Measure again after the change. A smaller bundle is helpful only if the user's experience improves.

## Try it

Record the first load of your Learning Hub. Write down one issue and one metric. Make a small change, rerun the same measurement, and keep the change only if it helps.

**Remember:** Performance work starts with evidence.

Sources: [Angular performance guide](https://angular.dev/best-practices/runtime-performance) and [deferred loading](https://angular.dev/guide/templates/defer).
## Apply it

Build or inspect a smallest complete example of **Measure and Improve Performance**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Measure and Improve Performance** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
