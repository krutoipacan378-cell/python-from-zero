// Copies the Pyodide runtime from node_modules into public/pyodide so it is
// served same-origin (required for cross-origin isolation / SharedArrayBuffer).
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules", "pyodide");
const dst = join(root, "public", "pyodide");
const files = [
  "pyodide.mjs",
  "pyodide.asm.js",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];
if (!existsSync(src)) {
  console.warn("[copy-pyodide] node_modules/pyodide not found, skipping");
  process.exit(0);
}
mkdirSync(dst, { recursive: true });
for (const f of files) cpSync(join(src, f), join(dst, f));
console.log(`[copy-pyodide] copied ${files.length} files to public/pyodide`);
