# Create and Run an App

**Outcome:** Start an Angular project and recognise its entry points.

Angular CLI creates the configuration, source tree, and development server for you. Use a supported Node.js version, then run:

```bash
npx @angular/cli@22 new learning-hub --routing --style=css
cd learning-hub
npm start
```

Open the local URL printed by the CLI. During development, saving a source file updates the page. `src/main.ts` starts the application, `src/app` holds application code, and `angular.json` holds workspace build settings. Explore the generated files before adding features.

## Try it

Change the root component's heading to “Learning Hub” and confirm the browser updates. Find the route configuration but leave it unchanged for now. If the command fails, check the Node version and the first error shown in the terminal before changing project files.

**Remember:** A development server helps you iterate. A production build creates distributable files.

Source: [Angular installation guide](https://angular.dev/installation).
## Apply it

Build or inspect a smallest complete example of **Create and Run an App**. Put the code in the location a real project would use, include the required imports, run it with one realistic input, and write down the output you expect.

## Check yourself

What responsibility does **Create and Run an App** own, what boundary should it not cross, and which visible test would prove that it works? Name one failure state and how you would diagnose it.

## Common pitfall

Check the Angular, .NET, Java, framework, or tool version before copying an API. Keep state ownership, validation, error handling, and authorization explicit instead of hiding them in a clever fragment.
