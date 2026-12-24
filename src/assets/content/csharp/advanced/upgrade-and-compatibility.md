# Plan an Upgrade

**Outcome:** Write a checklist for a framework upgrade: dependencies, tests, published smoke check, and rollback.

## Core idea

Upgrades combine framework support, package compatibility, compiler behavior, and deployment image changes. Read release notes, update one boundary at a time, run tests, and canary a published build when possible. A newer SDK can target an older framework, so record both SDK and target framework separately. Keep a rollback path for data migrations.

```powershell
dotnet --info
dotnet list package --outdated
```

## Try it

Write a checklist for a framework upgrade: dependencies, tests, published smoke check, and rollback.

**Watch for:** Changing target framework and all dependencies at once without a baseline.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/releases-and-support). Reviewed 25 December 2026.
