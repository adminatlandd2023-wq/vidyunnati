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
## Apply it

Build or inspect a smallest complete example of **Publish for the Target Runtime**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Publish for the Target Runtime** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
