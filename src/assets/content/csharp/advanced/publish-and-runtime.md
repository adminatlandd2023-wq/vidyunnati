# Publish for the Target Runtime

**Outcome:** Publish a small app and list the files you would ship.

## Core idea

A build proves compilation; a publish prepares output for a deployment target. Decide whether the target provides a .NET runtime or needs a self-contained package. Record target operating system and architecture for runtime-specific output. Test a published artifact in a clean environment, including configuration and direct route access.

```powershell
dotnet publish -c Release -o ./publish
```

## Try it

Publish a small app and list the files you would ship. Compare that list with the development project folder.

**Watch for:** Deploying source files and assuming the target will restore tools and packages.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/deploying/). Reviewed 25 December 2026.
