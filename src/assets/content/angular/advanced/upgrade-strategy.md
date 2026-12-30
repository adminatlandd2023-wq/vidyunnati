# Upgrade Angular in Small Steps

**Outcome:** Plan an upgrade that is easy to verify and roll back.

Before an Angular upgrade, record the current framework, CLI, TypeScript, and Node versions. Review the official update guidance for your source and target versions. Make a focused branch, run the supported update command, and inspect migrations before adding unrelated feature work.

After the update, build and run the important user journeys. Check browser console errors, route guards, forms, and third-party packages. A passing compilation is necessary, but it does not prove that a user's workflow still works. Keep a short record of any manual changes and reasons.

## Try it

Write an upgrade plan for a Learning Hub with three checks: sign in, complete a lesson, and submit a question. Name the rollback point.

**Remember:** Version upgrades are maintenance work with user-facing acceptance criteria.

Source: [Angular update guide](https://angular.dev/update-guide). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Upgrade Angular in Small Steps**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Upgrade Angular in Small Steps** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
