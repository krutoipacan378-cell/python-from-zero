/**
 * Verifies all course content against the real Python interpreter (Pyodide, same
 * version as the browser):
 *   - every tasks.yaml matches the schema
 *   - every reference solution passes all of its tests
 *   - every `wrong` solution fails at least one test
 *   - every find-the-bug snippet fails at least one test, its fix passes all
 *   - every predict-the-output answer equals the real output
 *   - every ```python run block in lesson.mdx runs without an exception
 *     (use ```python run error for examples that must raise)
 *
 * Usage: npm run verify [-- filter]
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { loadPyodide } from "pyodide";
import { lessonFileSchema, type TestCase } from "../src/content/schema";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const filter = process.argv[2] ?? "";

interface TestReport {
  compileError?: { type: string; message: string };
  results: { name: string; passed: boolean; message?: string }[];
}

const green = (s: string) => `\x1b[32m${s}\x1b[0m`;
const red = (s: string) => `\x1b[31m${s}\x1b[0m`;
const dim = (s: string) => `\x1b[2m${s}\x1b[0m`;

async function main() {
  const py = await loadPyodide();
  py.registerJsModule("_bridge", { readline: () => null });
  let stdout = "";
  py.setStdout({ batched: (s: string) => (stdout += s + "\n") });
  py.setStderr({ batched: (s: string) => (stdout += s + "\n") });
  py.runPython(readFileSync(join(root, "src/python/py/runtime.py"), "utf8"));
  const runTests = py.globals.get("run_tests");
  const runMain = py.globals.get("run_main");

  const test = (code: string, tests: TestCase[]): TestReport =>
    JSON.parse(runTests(code, JSON.stringify(tests)) as string);

  let checks = 0;
  const failures: string[] = [];
  const fail = (where: string, msg: string) => failures.push(`${where}: ${msg}`);

  const modulesDir = join(root, "content/modules");
  for (const mod of readdirSync(modulesDir).sort()) {
    const modDir = join(modulesDir, mod);
    for (const lesson of readdirSync(modDir, { withFileTypes: true })) {
      if (!lesson.isDirectory()) continue;
      const id = `${mod}/${lesson.name}`;
      if (filter && !id.includes(filter)) continue;
      const dir = join(modDir, lesson.name);
      const yamlPath = join(dir, "tasks.yaml");
      if (!existsSync(yamlPath)) {
        fail(id, "нет tasks.yaml");
        continue;
      }
      const parsed = lessonFileSchema.safeParse(parse(readFileSync(yamlPath, "utf8")));
      if (!parsed.success) {
        for (const i of parsed.error.issues) fail(id, `схема: ${i.path.join(".")}: ${i.message}`);
        continue;
      }
      const data = parsed.data;
      console.log(`\n${id} ${dim(`(${data.tasks.length} задач, ${data.quiz.length} вопросов)`)}`);

      // --- MDX runnable examples
      const mdx = readFileSync(join(dir, "lesson.mdx"), "utf8");
      const blocks = [...mdx.matchAll(/```python ([^\n]*)\n([\s\S]*?)```/g)];
      blocks.forEach((m, i) => {
        const meta = m[1].trim().split(/\s+/);
        if (!meta.includes("run")) return;
        const expectError = meta.includes("error");
        stdout = "";
        const res = JSON.parse(runMain(m[2]) as string);
        checks++;
        if (!res.ok && !expectError) fail(id, `пример #${i + 1} упал: ${res.error?.type}: ${res.error?.message}`);
        if (res.ok && expectError) fail(id, `пример #${i + 1} помечен error, но не упал`);
      });
      console.log(`  ${dim("примеры:")} ${blocks.filter((b) => b[1].includes("run")).length}`);

      for (const t of data.tasks) {
        const where = `${id}/${t.id}`;
        const errs: string[] = [];
        if (t.kind === "code") {
          const r = test(t.solution, t.tests);
          checks++;
          if (r.compileError) errs.push(`эталон не компилируется: ${r.compileError.message}`);
          for (const x of r.results) if (!x.passed) errs.push(`эталон не прошёл «${x.name}»: ${x.message}`);
          t.wrong.forEach((w, i) => {
            const wr = test(w, t.tests);
            checks++;
            if (!wr.compileError && wr.results.every((x) => x.passed))
              errs.push(`неверное решение #${i + 1} проходит все тесты`);
          });
          const st = test(t.starter, t.tests);
          checks++;
          if (!st.compileError && st.results.every((x) => x.passed)) errs.push("заготовка уже проходит все тесты");
        } else if (t.kind === "findbug") {
          const lines = t.code.replace(/\n$/, "").split("\n").length;
          for (const l of [...t.bugLines, ...t.alsoOk]) if (l > lines) errs.push(`строка ${l} вне кода (${lines} строк)`);
          const bug = test(t.code, t.tests);
          checks++;
          if (bug.results.every((x) => x.passed)) errs.push("код с багом проходит все тесты");
          const fix = test(t.solution, t.tests);
          checks++;
          for (const x of fix.results) if (!x.passed) errs.push(`исправление не прошло «${x.name}»: ${x.message}`);
        } else if (t.kind === "predict") {
          const r = test(t.code, [{ name: "predict", output: t.output }]);
          checks++;
          if (r.compileError) errs.push(`код не компилируется`);
          for (const x of r.results) if (!x.passed) errs.push(`ответ не совпадает с реальным выводом: ${x.message}`);
        }
        if (errs.length) {
          console.log(`  ${red("FAIL")} ${t.id}`);
          errs.forEach((e) => fail(where, e));
        } else {
          console.log(`  ${green("ok")}   ${t.id} ${dim(t.kind)}`);
        }
      }
    }
  }

  console.log(`\nПроверок: ${checks}`);
  if (failures.length) {
    console.log(red(`\nОшибок: ${failures.length}`));
    failures.forEach((f) => console.log("  " + red("•") + " " + f));
    process.exit(1);
  }
  console.log(green("Весь контент проверен."));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
