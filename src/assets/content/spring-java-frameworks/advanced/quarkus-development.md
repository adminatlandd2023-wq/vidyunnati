# Quarkus Development and Packaging

**Outcome:** Explain where this framework approach fits and what to test.

## Core idea

Quarkus development mode supports rapid feedback, but the packaged application may have different startup and resource behavior. Container and native options should be chosen after testing the same workload. Keep the build output layout in mind when deploying.

## Apply the idea

Run a small Quarkus service in development and as a packaged artifact. Verify the same endpoint and tests in both modes.

## Try it

Which files must be copied for deployment?

**Further reading:** [Official framework documentation](https://quarkus.io/guides/getting-started/). Reviewed 25 December 2026.
