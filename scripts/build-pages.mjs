// Builds the site for GitHub Pages: https://<owner>.github.io/python-from-zero/
import { copyFileSync, writeFileSync } from "node:fs";

process.env.PAGES_BASE ??= "/python-from-zero/";
const { build } = await import("vite");
await build();
// Client routes: Pages serves 404.html for any path it has no file for.
copyFileSync("dist/index.html", "dist/404.html");
// Without this file Pages runs Jekyll over the output.
writeFileSync("dist/.nojekyll", "");
