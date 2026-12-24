# Upgrade Angular in Small Steps

**Outcome:** Plan an upgrade that is easy to verify and roll back.

Before an Angular upgrade, record the current framework, CLI, TypeScript, and Node versions. Review the official update guidance for your source and target versions. Make a focused branch, run the supported update command, and inspect migrations before adding unrelated feature work.

After the update, build and run the important user journeys. Check browser console errors, route guards, forms, and third-party packages. A passing compilation is necessary, but it does not prove that a user's workflow still works. Keep a short record of any manual changes and reasons.

## Try it

Write an upgrade plan for a Learning Hub with three checks: sign in, complete a lesson, and submit a question. Name the rollback point.

**Remember:** Version upgrades are maintenance work with user-facing acceptance criteria.

Source: [Angular update guide](https://angular.dev/update-guide). Reviewed 25 December 2026.
