# Evaluate Trimming and Native AOT

**Outcome:** List one library in your app that uses reflection and check its AOT guidance before publishing.

## Core idea

Trimming removes code that analysis considers unused. Native AOT compiles ahead of time for a specific runtime and can improve startup in suitable workloads, but dynamic reflection and runtime code generation may need changes. Treat warnings as correctness signals, not noise. Benchmark startup, package size, and behavior before choosing a deployment mode.

```powershell
dotnet publish -c Release -p:PublishAot=true -r linux-x64
```

## Try it

List one library in your app that uses reflection and check its AOT guidance before publishing.

**Watch for:** Assuming AOT is a safe one-click speedup for every application.

Source: [Microsoft Learn](https://learn.microsoft.com/dotnet/core/deploying/native-aot/). Reviewed 25 December 2026.
## Apply it

Build or inspect a smallest complete example of **Evaluate Trimming and Native AOT**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Evaluate Trimming and Native AOT** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
