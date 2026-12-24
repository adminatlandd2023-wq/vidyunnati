# Review AI-Assisted Code

**Outcome:** Use generated suggestions without outsourcing engineering judgment.

AI tools can draft a component, test, or migration plan. Treat the result as unverified code. Check imports and APIs against the Angular version in the project, run the build, and examine behavior in the browser. For security-sensitive work, trace authorization from the UI request to the trusted server check.

Ask for small, reviewable changes. A useful prompt includes the goal, framework version, existing component contract, and tests to preserve. Do not paste private keys, learner messages, or other confidential data into a tool unless the organization has approved that use.

## Try it

Take a proposed route guard. List three claims to verify: redirect behavior, injection context, and data-access enforcement. Compare the generated code with official Angular documentation and run the route test.

**Remember:** Generated code is a draft; the team owns its behavior.

Sources: [Angular AI resources](https://angular.dev/ai) and [route guards](https://angular.dev/guide/routing/route-guards). Reviewed 25 December 2026.
