/**
 * Verifies all course content against the real Python interpreter (Pyodide, same
 * version as the browser):
 *   - every tasks.yaml matches the schema
 *   - every reference solution passes all of its tests
 *   - every `wrong` solution fails at least one test
 *   - every find-the-bug snippet fails at least one test, its fix passes all
 *   - every predict-the-output answer equals the real output
 *   - every ```python run block in lesson.mdx runs without an exception
 *     (use ```python run error for examples that must raise, ```python run input for interactive ones)
 *
 * Usage: npm run verify [-- filter]
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";
import { loadPyodide } from "pyodide";
import { linesOfCode, missionFileSchema, worldSpec } from "../src/content/missionSchema";
import { bugHuntSchema, examSchema, lessonFileSchema, type TestCase } from "../src/content/schema";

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
  const py = await loadPyodide({ packageCacheDir: join(root, "public/pyodide"), lockFileURL: join(root, "public/pyodide/pyodide-lock.json") });
  await py.loadPackage(["pytest", "sqlite3"], { messageCallback: () => {} });
  py.registerJsModule("_bridge", { readline: () => null });
  let stdout = "";
  py.setStdout({ batched: (s: string) => (stdout += s + "\n") });
  py.setStderr({ batched: (s: string) => (stdout += s + "\n") });
  py.runPython(readFileSync(join(root, "src/python/py/runtime.py"), "utf8"));
  py.runPython(readFileSync(join(root, "src/python/py/tracer.py"), "utf8"));
  py.runPython(readFileSync(join(root, "src/python/py/farm.py"), "utf8"));
  py.runPython(readFileSync(join(root, "src/python/py/tools.py"), "utf8"));
  py.globals.get("_install_requests")(readFileSync(join(root, "src/python/py/requests_stub.py"), "utf8"));
  const runFarm = py.globals.get("run_farm");
  // No interrupt buffer in Node: a trace hook stops runaway student code after 8s.
  py.runPython(`
import sys as _sys, time as _time
def _guarded_run_tests(code, tests_json, limit=8.0):
    deadline = _time.time() + limit
    def _tr(frame, event, arg):
        if frame.f_code.co_filename not in ("<solution>", "<test>"):
            return None
        if _time.time() > deadline:
            raise KeyboardInterrupt
        return _tr
    _sys.settrace(_tr)
    try:
        return run_tests(code, tests_json)
    finally:
        _sys.settrace(None)
`);
  const runTests = py.globals.get("_guarded_run_tests");
  const runMain = py.globals.get("run_main");
  const traceCode = py.globals.get("trace_code");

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
        if (meta.includes("input")) {
          // Interactive example: only check that it compiles (input() needs a live user).
          checks++;
          try {
            py.globals.set("__src", m[2]);
            py.runPython("compile(__src, '<main.py>', 'exec')");
          } catch (e) {
            fail(id, `пример #${i + 1} (input) не компилируется: ${String(e).split("\n").slice(-2).join(" ")}`);
          }
          return;
        }
        stdout = "";
        const res = JSON.parse(runMain(m[2]) as string);
        checks++;
        if (!res.ok && !expectError) fail(id, `пример #${i + 1} упал: ${res.error?.type}: ${res.error?.message}`);
        if (res.ok && expectError) fail(id, `пример #${i + 1} помечен error, но не упал`);
        // The step visualizer must handle every example.
        const tr = JSON.parse(traceCode(m[2], "[]", 1000) as string);
        checks++;
        if (!tr.steps.length && !expectError) fail(id, `пример #${i + 1}: визуализатор не записал шагов`);
        if (!expectError && tr.error) fail(id, `пример #${i + 1}: ошибка в визуализаторе: ${tr.error.message}`);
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
          if (!bug.compileError && bug.results.every((x) => x.passed)) errs.push("код с багом проходит все тесты");
          const fix = test(t.solution, t.tests);
          checks++;
          for (const x of fix.results) if (!x.passed) errs.push(`исправление не прошло «${x.name}»: ${x.message}`);
        } else if (t.kind === "predict") {
          checks++;
          if (t.raises) {
            stdout = "";
            const res = JSON.parse(runMain(t.code) as string);
            const norm = (x: string) => x.split("\n").map((l) => l.trimEnd()).join("\n").trim();
            if (res.ok) errs.push("помечен raises, но код не упал");
            const before = res.error?.text ? stdout.split(res.error.text)[0] : stdout;
            if (res.ok) {
              /* reported above */
            } else if (norm(before) !== norm(t.output)) errs.push(`вывод до ошибки другой: ${JSON.stringify(stdout)}`);
          } else {
            const r = test(t.code, [{ name: "predict", output: t.output }]);
            if (r.compileError) errs.push(`код не компилируется`);
            for (const x of r.results) if (!x.passed) errs.push(`ответ не совпадает с реальным выводом: ${x.message}`);
          }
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

  // --- Bug Hunt
  const bhDir = join(root, "content/bughunt");
  const bhIds = new Set<string>();
  if (existsSync(bhDir)) {
    console.log(`\nBug Hunt`);
    for (const file of readdirSync(bhDir).filter((f) => f.endsWith(".yaml")).sort()) {
      const id = file.replace(/\.yaml$/, "");
      bhIds.add(id);
      if (filter && !`bughunt/${id}`.includes(filter)) continue;
      const where = `bughunt/${id}`;
      const parsed = bugHuntSchema.safeParse(parse(readFileSync(join(bhDir, file), "utf8")));
      if (!parsed.success) {
        for (const i of parsed.error.issues) fail(where, `схема: ${i.path.join(".")}: ${i.message}`);
        continue;
      }
      const b = parsed.data;
      const errs: string[] = [];
      const lines = b.code.replace(/\n$/, "").split("\n").length;
      for (const l of b.bugs.flatMap((x) => x.lines)) if (l > lines) errs.push(`строка ${l} вне кода (${lines} строк)`);
      const bug = test(b.code, b.tests);
      checks++;
      if (!bug.compileError && bug.results.length && bug.results.every((x) => x.passed)) errs.push("код с багами проходит все тесты");
      const fix = test(b.fixed, b.tests);
      checks++;
      if (fix.compileError) errs.push("исправление не компилируется");
      for (const x of fix.results) if (!x.passed) errs.push(`исправление не прошло «${x.name}»: ${x.message}`);
      if (errs.length) {
        console.log(`  ${red("FAIL")} ${id}`);
        errs.forEach((e) => fail(where, e));
      } else console.log(`  ${green("ok")}   ${id} ${dim(`сложность ${b.difficulty}, багов ${b.bugs.length}`)}`);
    }
  }

  // --- Missions of the game
  const msDir = join(root, "content/missions");
  if (existsSync(msDir)) {
    console.log(`\nМиссии`);
    for (const file of readdirSync(msDir).filter((f) => f.endsWith(".yaml")).sort()) {
      const mod = file.replace(/\.yaml$/, "");
      if (filter && !`missions/${mod}`.includes(filter)) continue;
      const parsed = missionFileSchema.safeParse(parse(readFileSync(join(msDir, file), "utf8")));
      if (!parsed.success) {
        for (const i of parsed.error.issues) fail(`missions/${mod}`, `схема: ${i.path.join(".")}: ${i.message}`);
        continue;
      }
      for (const m of parsed.data) {
        const where = `missions/${mod}/${m.id}`;
        const errs: string[] = [];
        const play = (code: string) =>
          m.worlds.map((_, i) => {
            checks++;
            return JSON.parse(runFarm(code, JSON.stringify(worldSpec(m, i))) as string);
          });
        if (!existsSync(join(modulesDir, mod, m.lesson))) errs.push(`нет урока ${m.lesson}`);
        play(m.solution).forEach((r, i) => {
          if (r.ok) return;
          const why = r.error?.text ?? (r.tooLong ? "слишком много действий" : r.goals.filter((g: { done: boolean }) => !g.done).map((g: { text: string }) => g.text).join("; "));
          errs.push(`эталон не проходит поле ${i + 1}: ${why}`);
        });
        if (play(m.starter).every((r) => r.ok)) errs.push("заготовка уже проходит миссию");
        m.wrong.forEach((w, i) => {
          if (play(w).every((r) => r.ok)) errs.push(`неверное решение #${i + 1} проходит`);
        });
        const lines = linesOfCode(m.solution);
        if (lines > m.par) errs.push(`в эталоне ${lines} строк, а par ${m.par}`);
        if (errs.length) {
          console.log(`  ${red("FAIL")} ${m.id}`);
          errs.forEach((e) => fail(where, e));
        } else console.log(`  ${green("ok")}   ${mod}/${m.id} ${dim(`полей ${m.worlds.length}, строк ${lines} из ${m.par}`)}`);
      }
    }
  }

  // --- Cheat sheet and memory deck
  if (!filter || "reference".includes(filter)) {
    const groups = parse(readFileSync(join(root, "content/reference.yaml"), "utf8")) as { group: string; lesson: string; items: unknown[][] }[];
    const evalRef = py.runPython(`
import ast, contextlib, io, os, tempfile
def _eval_ref(src):
    os.chdir(tempfile.mkdtemp())
    out = io.StringIO()
    tree = ast.parse(src)
    with contextlib.redirect_stdout(out):
        if len(tree.body) == 1 and isinstance(tree.body[0], ast.Expr) and not src.startswith("print("):
            return repr(eval(src, {}))
        exec(src, {"__name__": "x"})
    return out.getvalue().rstrip("\\n")
_eval_ref`);
    let n = 0;
    for (const g of groups) {
      if (!existsSync(join(modulesDir, g.lesson))) fail(`reference/${g.group}`, `нет урока ${g.lesson}`);
      for (const it of g.items) {
        checks++;
        n++;
        const where = `reference/${g.group}/${it[0]}`;
        if (it.length !== 5) { fail(where, `полей ${it.length}, а нужно 5`); continue; }
        const [, , ask, example, result] = it.map(String);
        if (!example.includes(ask)) fail(where, `в примере нет слова ${ask}`);
        try {
          const got = evalRef(example);
          if (got !== result) fail(where, `получилось ${got}, а записано ${result}`);
        } catch (e) {
          fail(where, String(e).split("\n").slice(-3).join(" "));
        }
      }
    }
    console.log(`\nШпаргалка: ${n} команд`);
  }

  // --- Exams
  const exDir = join(root, "content/exams");
  if (existsSync(exDir)) {
    console.log(`\nЭкзамены`);
    for (const file of readdirSync(exDir).filter((f) => f.endsWith(".yaml")).sort()) {
      const id = file.replace(/\.yaml$/, "");
      if (filter && !`exams/${id}`.includes(filter)) continue;
      const where = `exams/${id}`;
      const parsed = examSchema.safeParse(parse(readFileSync(join(exDir, file), "utf8")));
      if (!parsed.success) {
        for (const i of parsed.error.issues) fail(where, `схема: ${i.path.join(".")}: ${i.message}`);
        continue;
      }
      const e = parsed.data;
      const errs: string[] = [];
      e.theory.forEach((q, i) => q.answer >= q.options.length && errs.push(`вопрос ${i + 1}: answer вне options`));
      for (const ref of e.bughunt) if (!bhIds.has(ref)) errs.push(`нет Bug Hunt «${ref}»`);
      for (const t of e.code) {
        const r = test(t.solution, t.tests);
        checks++;
        for (const x of r.results) if (!x.passed) errs.push(`${t.id}: эталон не прошёл «${x.name}»: ${x.message}`);
        t.wrong.forEach((w, i) => {
          const wr = test(w, t.tests);
          checks++;
          if (!wr.compileError && wr.results.every((x) => x.passed)) errs.push(`${t.id}: неверное решение #${i + 1} проходит`);
        });
      }
      if (errs.length) {
        console.log(`  ${red("FAIL")} ${id}`);
        errs.forEach((x) => fail(where, x));
      } else
        console.log(`  ${green("ok")}   ${id} ${dim(`${e.theory.length} теории, ${e.code.length} кода, ${e.bughunt.length} bug hunt`)}`);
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
