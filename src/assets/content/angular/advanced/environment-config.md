# Separate Public Configuration From Secrets

**Outcome:** Decide which settings may be shipped in a frontend bundle.

An Angular build outputs JavaScript that visitors can inspect. API base URLs, feature labels, and public project identifiers may be included. Service-account keys, signing secrets, and database administrator credentials must remain on a trusted server or in a managed secret store.

Keep environment-specific values explicit. A staging build should point at staging services, and a production build at production services. Do not rely on a hidden file name to make a secret safe once it enters the browser bundle. For runtime configuration, validate values before the app starts using a service.

## Try it

List five settings in an app. Mark each as public or secret. For every secret, identify the server operation that needs it and how the browser calls that operation without receiving the secret.

**Remember:** Anything in the delivered frontend is visible to users.

Source: [Angular build environments](https://angular.dev/tools/cli/environments). Reviewed 25 December 2026.
