# Explore the Workspace

**Outcome:** Find the files that start and configure an Angular app.

The generated project separates source, public files, and build settings. `src/main.ts` starts Angular. The root component hosts the top-level interface. Route definitions map URLs to pages. `angular.json` controls workspace build options, while `package.json` lists scripts and dependencies.

Do not memorize every generated file. Trace one path from the startup code to a visible heading, then back to its template and styles. That gives you a map for future debugging.

## Try it

Find the heading displayed at the root URL. Change its text and reload. Then run the production build command listed in `package.json` and locate the output directory reported by the CLI.

**Remember:** Read the project configuration before adding a new package or changing build behavior.

Source: [Angular workspace configuration](https://angular.dev/reference/configs/workspace-config).
