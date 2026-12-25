# Logs, Metrics and Health

**Outcome:** Use this idea to make a better framework decision or implementation.

## Core idea

Structured logs, metrics, traces, and health checks answer different operational questions. Actuator exposes operational endpoints, but exposure and security must be reviewed before deployment. Avoid logging passwords or full personal data.

## Apply the idea

Choose a slow checkout request and identify one metric, one trace span, and one safe log entry that help diagnose it.

## Try it

Would the health check catch a broken database connection?

**Further reading:** [Official framework documentation](https://docs.spring.io/spring-boot/reference/actuator/index.html). Reviewed 25 December 2026.
