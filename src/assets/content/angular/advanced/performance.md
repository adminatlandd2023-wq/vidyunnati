# Measure and Improve Performance

**Outcome:** Find one measured bottleneck before changing code.

Begin with a production build and browser performance tools. Look at initial JavaScript size, slow requests, and interaction delays. Split a seldom-used route if it dominates initial loading. Reduce expensive template work if a repeated view slows interaction.

Use `@defer` for a nonessential section that can render later, such as a large chart below the fold. Give users a useful placeholder and an error state when appropriate. Measure again after the change. A smaller bundle is helpful only if the user's experience improves.

## Try it

Record the first load of your Learning Hub. Write down one issue and one metric. Make a small change, rerun the same measurement, and keep the change only if it helps.

**Remember:** Performance work starts with evidence.

Sources: [Angular performance guide](https://angular.dev/best-practices/runtime-performance) and [deferred loading](https://angular.dev/guide/templates/defer).
