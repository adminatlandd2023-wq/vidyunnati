# Create a Stability Baseline

**Outcome:** Measure a working system before tuning it.

Confirm that the machine boots reliably, sees all expected memory and storage, and stays within manufacturer temperature guidance under ordinary use. Record firmware, driver, and operating-system versions. Run a small representative task before using long stress tests. A reproducible baseline helps separate a new problem from one that existed at first boot.

## Apply the idea

Test the workload that motivated the build. A short game run, compile, or video export may reveal issues a synthetic score misses. If a test crashes, return to standard memory and CPU settings and change one variable at a time. Keep a simple log of conditions and observations.

## Try it

Choose one real workload and record the result you would consider acceptable.

**Source:** [Manufacturer or standards guidance](https://www.intel.com/content/www/us/en/support/articles/000006744/processors.html). Reviewed 25 December 2026.
