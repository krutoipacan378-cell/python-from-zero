// Puts the Pyodide runtime into public/pyodide so it is served same-origin
// (required for cross-origin isolation / SharedArrayBuffer): the core from
// node_modules, the extra packages of the course from Pyodide's CDN.
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules", "pyodide");
const dst = join(root, "public", "pyodide");
const files = ["pyodide.mjs", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"];
const PACKAGES = ["sqlite3", "pytest", "iniconfig", "packaging", "pluggy"];

if (!existsSync(src)) {
  console.warn("[copy-pyodide] node_modules/pyodide not found, skipping");
  process.exit(0);
}
mkdirSync(dst, { recursive: true });
for (const f of files) cpSync(join(src, f), join(dst, f));

const { version } = JSON.parse(readFileSync(join(src, "package.json"), "utf8"));
const lock = JSON.parse(readFileSync(join(src, "pyodide-lock.json"), "utf8"));
const sha = (buf) => createHash("sha256").update(buf).digest("hex");
for (const name of PACKAGES) {
  const { file_name, sha256 } = lock.packages[name];
  const path = join(dst, file_name);
  if (existsSync(path) && sha(readFileSync(path)) === sha256) continue;
  const res = await fetch(`https://cdn.jsdelivr.net/pyodide/v${version}/full/${file_name}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (!res.ok || sha(buf) !== sha256) throw new Error(`[copy-pyodide] ${file_name}: HTTP ${res.status} or a wrong checksum`);
  writeFileSync(path, buf);
}
// The lock lists pytest's whole family; the course needs only the part that pytest imports.
lock.packages.pytest.depends = ["iniconfig", "packaging", "pluggy"];
writeFileSync(join(dst, "pyodide-lock.json"), JSON.stringify(lock));
console.log(`[copy-pyodide] ${files.length} files and ${PACKAGES.length} packages in public/pyodide`);
