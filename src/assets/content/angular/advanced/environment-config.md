# Separate Public Configuration From Secrets

**Outcome:** Decide which settings may be shipped in a frontend bundle.

An Angular build outputs JavaScript that visitors can inspect. API base URLs, feature labels, and public project identifiers may be included. Service-account keys, signing secrets, and database administrator credentials must remain on a trusted server or in a managed secret store.

Keep environment-specific values explicit. A staging build should point at staging services, and a production build at production services. Do not rely on a hidden file name to make a secret safe once it enters the browser bundle. For runtime configuration, validate values before the app starts using a service.

## Try it

List five settings in an app. Mark each as public or secret. For every secret, identify the server operation that needs it and how the browser calls that operation without receiving the secret.

**Remember:** Anything in the delivered frontend is visible to users.

Source: [Angular build environments](https://angular.dev/tools/cli/environments). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Separate Public Configuration From Secrets**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Separate Public Configuration From Secrets** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
