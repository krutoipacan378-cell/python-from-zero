import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { python, usePython } from "@/python/runtime";
import type { HeapObject, TraceResult, TraceStep, TraceValue } from "@/python/types";
import { CodeEditor } from "@/editor/CodeEditor";
import { Button } from "@/ui/Button";
import { Kbd } from "@/ui/Kbd";
import { Spinner } from "@/ui/Spinner";
import { PlayIcon, StopIcon, XIcon } from "@/ui/Icon";
import { cn } from "@/lib/cn";
import { useVisualizer } from "./store";

/** Global "step through" dialog, opened via useVisualizer().show(code). */
export function VisualizerDialog() {
  const { open, code, stdin, files, nonce, close } = useVisualizer();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<TraceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const status = usePython((s) => s.status);
  const needsInput = /\binput\s*\(/.test(code);

  const trace = useCallback(
    async (stdinLines: string[]) => {
      setLoading(true);
      setResult(null);
      try {
        const r = await python.trace(code, stdinLines, "visualizer", files);
        setResult(r);
      } catch (e) {
        setResult({
          steps: [],
          error: { type: "Ошибка", message: String(e), line: null, text: String(e), hint: null },
          limited: false,
          out: "",
        });
      } finally {
        setLoading(false);
      }
    },
    [code, files],
  );

  useEffect(() => {
    if (!open) return;
    setInput(stdin.join("\n"));
    if (python.busy) return;
    void trace(stdin);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, nonce]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/70 p-0 sm:p-[3vh_3vw]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-label="Выполнение по шагам"
            initial={{ opacity: 0, scale: 0.985, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.985, y: 8 }}
            transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex h-full flex-col overflow-hidden border-line-strong bg-base shadow-[0_24px_80px_rgb(0_0_0/0.7)] sm:rounded-xl sm:border"
          >
            <header className="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4">
              <span className="text-[13px] font-medium">Выполнение по шагам</span>
              <span className="hidden text-2xs text-subtle md:inline">
                <Kbd>←</Kbd> <Kbd>→</Kbd> шаги · <Kbd>Esc</Kbd> закрыть
              </span>
              <div className="flex-1" />
              <button
                onClick={close}
                aria-label="Закрыть"
                className="grid size-7 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg"
              >
                <XIcon size={14} />
              </button>
            </header>

            {needsInput && (
              <div className="flex shrink-0 flex-wrap items-end gap-3 border-b border-line px-4 py-2.5">
                <label className="min-w-[200px] flex-1">
                  <span className="mb-1 block text-2xs uppercase tracking-wider text-subtle">
                    Ввод для input(), по значению на строку
                  </span>
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    rows={Math.min(4, Math.max(1, input.split("\n").length))}
                    spellCheck={false}
                    className="w-full resize-y rounded-md border border-line bg-surface px-2.5 py-1.5 font-mono text-[12.5px] outline-none focus:border-accent/60"
                  />
                </label>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={loading || status !== "ready"}
                  onClick={() => void trace(input === "" ? [] : input.split("\n"))}
                >
                  Перезапустить с этим вводом
                </Button>
              </div>
            )}

            <div className="min-h-0 flex-1">
              {loading || !result ? (
                <div className="flex h-full items-center justify-center gap-2 text-[13px] text-subtle">
                  <Spinner /> {status === "running" && !loading ? "Python занят другим запуском" : "Записываю шаги…"}
                </div>
              ) : (
                <TraceView code={code} result={result} />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------

function TraceView({ code, result }: { code: string; result: TraceResult }) {
  const steps = result.steps;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const last = steps.length - 1;

  useEffect(() => setI(0), [result]);

  useEffect(() => {
    if (!playing) return;
    if (i >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setI((x) => Math.min(last, x + 1)), 550);
    return () => clearTimeout(t);
  }, [playing, i, last]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") setI((x) => Math.min(last, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [last]);

  // Stable object numbers across the whole run (#1, #2, ...).
  const refNo = useMemo(() => {
    const map = new Map<string, number>();
    const visit = (v: TraceValue | undefined, heap: Record<string, HeapObject>) => {
      if (!v || !("ref" in v) || map.has(v.ref)) return;
      map.set(v.ref, map.size + 1);
      const o = heap[v.ref];
      if (!o) return;
      if (o.kind === "list" || o.kind === "tuple" || o.kind === "set") o.items.forEach((x) => visit(x, heap));
      if (o.kind === "dict") o.entries.forEach(([k, x]) => (visit(k, heap), visit(x, heap)));
      if (o.kind === "object") o.attrs.forEach(([, x]) => visit(x, heap));
    };
    for (const s of steps) {
      for (const f of s.stack) for (const [, v] of f.vars) visit(v, s.heap);
      visit(s.ret, s.heap);
    }
    return map;
  }, [steps]);

  if (steps.length === 0) {
    return (
      <div className="p-6">
        {result.error ? <ErrorBox text={result.error.text} hint={result.error.hint} /> : (
          <div className="text-[13px] text-subtle">
            {result.killed ? "Код не завершился вовремя и был остановлен." : "Нет шагов для показа."}
          </div>
        )}
      </div>
    );
  }

  const step = steps[i];
  const prev = i > 0 ? steps[i - 1] : null;
  const isLast = i === last;
  const nextLine = step.event === "line" ? step.line : null;
  const doneLine = step.event === "line" ? prev?.line ?? null : step.line;

  let caption: string;
  if (step.event === "exception") caption = `Исключение на строке ${step.line}: ${step.exc}`;
  else if (step.event === "return" && step.stack.length > 1)
    caption = `Функция ${step.stack[step.stack.length - 1].name} возвращает значение`;
  else if (step.event === "return") caption = "Программа завершена";
  else caption = `Следующей выполнится строка ${step.line}`;

  return (
    <div className="grid h-full min-h-0 grid-cols-1 overflow-auto lg:grid-cols-[minmax(0,46%)_minmax(0,1fr)] lg:overflow-hidden">
      {/* Left: code, controls, output */}
      <div className="flex min-h-0 flex-col border-line lg:border-r">
        <div className="min-h-[200px] flex-1 overflow-auto bg-surface">
          <CodeEditor value={code.replace(/\n$/, "")} readOnly activeLine={nextLine} prevLine={doneLine} />
        </div>
        <div className="shrink-0 border-t border-line px-4 py-3">
          <div className="mb-2 flex items-center gap-3 text-2xs text-subtle">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-[3px] rounded-sm bg-accent" /> выполнится следующей
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-[3px] rounded-sm bg-[#3a3a3a]" /> только что выполнена
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Button size="sm" variant="ghost" onClick={() => setI(0)} disabled={i === 0} aria-label="В начало">
              |&lsaquo;
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>
              Назад
            </Button>
            <Button size="sm" variant="primary" onClick={() => setI(Math.min(last, i + 1))} disabled={isLast}>
              Вперёд
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setI(last)} disabled={isLast} aria-label="В конец">
              &rsaquo;|
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => (isLast ? (setI(0), setPlaying(true)) : setPlaying(!playing))}
              icon={playing ? <StopIcon size={10} /> : <PlayIcon size={10} />}
            >
              {playing ? "Пауза" : "Авто"}
            </Button>
            <span className="ml-auto font-mono text-xs text-muted">
              {i + 1}/{steps.length}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={last}
            value={i}
            onChange={(e) => setI(Number(e.target.value))}
            aria-label="Шаг"
            className="mt-3 w-full accent-[#5b9dff]"
          />
          <div className={cn("mt-2 text-[13px]", step.event === "exception" ? "text-err" : "text-fg")}>{caption}</div>
          {result.limited && isLast && (
            <div className="mt-1 text-2xs text-warn">Показаны первые {steps.length} шагов: дальше запись остановлена.</div>
          )}
        </div>
        <div className="shrink-0 border-t border-line px-4 py-3">
          <div className="mb-1 text-2xs uppercase tracking-wider text-subtle">Вывод</div>
          <pre className="max-h-32 min-h-[1.5em] overflow-auto whitespace-pre-wrap font-mono text-[12.5px] text-[#e4e4e4]">
            {step.out || <span className="text-subtle">пока пусто</span>}
          </pre>
          {isLast && result.error && <ErrorBox text={result.error.text} hint={result.error.hint} />}
        </div>
      </div>

      {/* Right: frames and objects */}
      <div className="grid min-h-0 grid-cols-1 gap-0 md:grid-cols-2 lg:overflow-hidden">
        <section className="min-h-0 overflow-auto border-line p-4 md:border-r">
          <h3 className="mb-3 text-2xs font-medium uppercase tracking-wider text-subtle">Стек вызовов и переменные</h3>
          <div className="space-y-3">
            {step.stack.map((f, fi) => (
              <FrameCard
                key={fi}
                frame={f}
                active={fi === step.stack.length - 1}
                prevFrame={prev?.stack[fi]?.name === f.name ? prev.stack[fi] : undefined}
                step={step}
                prevStep={prev}
                ret={fi === step.stack.length - 1 && step.event === "return" ? step.ret : undefined}
                refNo={refNo}
                hover={hover}
                setHover={setHover}
              />
            ))}
          </div>
        </section>
        <section className="min-h-0 overflow-auto p-4">
          <h3 className="mb-3 text-2xs font-medium uppercase tracking-wider text-subtle">Объекты в памяти</h3>
          <Objects step={step} refNo={refNo} hover={hover} setHover={setHover} />
        </section>
      </div>
    </div>
  );
}

function ErrorBox({ text, hint }: { text: string; hint: string | null }) {
  return (
    <div className="mt-2">
      <pre className="whitespace-pre-wrap rounded-md border border-err/30 bg-err/[0.05] p-2.5 font-mono text-[12px] text-err">{text}</pre>
      {hint && <p className="mt-1.5 text-[12.5px] text-muted">{hint}</p>}
    </div>
  );
}

type RefProps = {
  refNo: Map<string, number>;
  hover: string | null;
  setHover: (r: string | null) => void;
};

function resolveKey(v: TraceValue | undefined, heap: Record<string, HeapObject>): string {
  if (!v) return "";
  if ("p" in v) return v.p;
  return "ref:" + v.ref + JSON.stringify(heap[v.ref] ?? null);
}

function FrameCard({
  frame,
  active,
  prevFrame,
  step,
  prevStep,
  ret,
  ...refs
}: {
  frame: TraceStep["stack"][number];
  active: boolean;
  prevFrame?: TraceStep["stack"][number];
  step: TraceStep;
  prevStep: TraceStep | null;
  ret?: TraceValue;
} & RefProps) {
  const prevVars = new Map(prevFrame?.vars ?? []);
  return (
    <div className={cn("rounded-md border", active ? "border-line-strong bg-surface" : "border-line bg-base opacity-80")}>
      <div className="flex items-center gap-2 border-b border-line px-3 py-1.5">
        <span className={cn("font-mono text-[12px]", active ? "text-fg" : "text-muted")}>
          {frame.name === "глобальные" ? "глобальные переменные" : `${frame.name}()`}
        </span>
        {active && frame.name !== "глобальные" && <span className="text-2xs text-accent">выполняется</span>}
      </div>
      {frame.vars.length === 0 && !ret ? (
        <div className="px-3 py-2 text-2xs text-subtle">пока пусто</div>
      ) : (
        <table className="w-full text-[12.5px]">
          <tbody>
            {frame.vars.map(([name, v]) => {
              const changed =
                prevStep &&
                (!prevVars.has(name) || resolveKey(prevVars.get(name), prevStep.heap) !== resolveKey(v, step.heap));
              return (
                <tr key={name} className="border-b border-line/60 last:border-b-0">
                  <td className="w-[40%] py-1.5 pl-3 pr-2 align-top font-mono text-muted">{name}</td>
                  <td className="py-1.5 pr-3 align-top">
                    <motion.span
                      key={resolveKey(v, step.heap)}
                      initial={changed ? { backgroundColor: "rgba(91,157,255,0.25)" } : false}
                      animate={{ backgroundColor: "rgba(91,157,255,0)" }}
                      transition={{ duration: 0.8 }}
                      className="inline-block rounded px-1"
                    >
                      <Value v={v} heap={step.heap} {...refs} />
                    </motion.span>
                  </td>
                </tr>
              );
            })}
            {ret && (
              <tr>
                <td className="py-1.5 pl-3 pr-2 align-top font-mono text-accent">возврат</td>
                <td className="py-1.5 pr-3">
                  <span className="px-1">
                    <Value v={ret} heap={step.heap} {...refs} />
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

const typeColor: Record<string, string> = {
  str: "text-[#9ece6a]",
  int: "text-[#ff9e64]",
  float: "text-[#ff9e64]",
  complex: "text-[#ff9e64]",
  bool: "text-[#ff9e64]",
  NoneType: "text-[#ff9e64]",
  function: "text-[#7cb1ff]",
  class: "text-[#e0af68]",
};

function kindLabel(o: HeapObject | undefined) {
  if (!o || o.kind === "pending") return "объект";
  return o.type;
}

function Value({ v, refNo, hover, setHover, heap }: { v: TraceValue; heap?: Record<string, HeapObject> } & RefProps) {
  if ("p" in v) {
    return <span className={cn("font-mono", typeColor[v.t] ?? "text-fg")}>{v.p}</span>;
  }
  const n = refNo.get(v.ref);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(v.ref)}
      onMouseLeave={() => setHover(null)}
      onFocus={() => setHover(v.ref)}
      onBlur={() => setHover(null)}
      onClick={() => document.getElementById(`obj-${v.ref}`)?.scrollIntoView({ block: "nearest", behavior: "smooth" })}
      className={cn(
        "inline-flex items-center gap-1 rounded border px-1.5 font-mono text-[11.5px] transition-colors duration-150",
        hover === v.ref ? "border-accent bg-accent/15 text-fg" : "border-line-strong text-muted hover:text-fg",
      )}
      title="Ссылка на объект. Наведи, чтобы подсветить его."
    >
      <span aria-hidden="true">→</span>
      {heap ? kindLabel(heap[v.ref]) + " " : ""}#{n}
    </button>
  );
}

function Objects({ step, ...refs }: { step: TraceStep } & RefProps) {
  const ids = Object.keys(step.heap).sort((a, b) => (refs.refNo.get(a) ?? 0) - (refs.refNo.get(b) ?? 0));
  if (ids.length === 0) {
    return (
      <p className="text-[12.5px] text-subtle">
        Числа, строки и bool показаны прямо в переменных. Списки, словари и другие объекты появятся здесь, а
        переменные будут хранить на них ссылки.
      </p>
    );
  }
  return (
    <div className="space-y-3">
      {ids.map((id) => {
        const o = step.heap[id];
        const lit = refs.hover === id;
        const aliases = step.stack.flatMap((f) => f.vars.filter(([, v]) => "ref" in v && v.ref === id).map(([n]) => n));
        return (
          <div
            key={id}
            id={`obj-${id}`}
            className={cn(
              "rounded-md border bg-surface transition-[border-color,box-shadow] duration-150",
              lit ? "border-accent shadow-[var(--glow-accent)]" : "border-line",
            )}
          >
            <div className="flex items-center gap-2 border-b border-line px-3 py-1.5">
              <span className="font-mono text-[12px] text-fg">
                {kindLabel(o)} <span className="text-subtle">#{refs.refNo.get(id)}</span>
              </span>
              {aliases.length > 1 && (
                <span className="text-2xs text-warn" title="Несколько имён ссылаются на один объект">
                  общий: {aliases.join(", ")}
                </span>
              )}
            </div>
            <div className="overflow-x-auto p-2.5">
              <ObjectBody o={o} heap={step.heap} {...refs} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ObjectBody({ o, heap, ...refs }: { o: HeapObject; heap: Record<string, HeapObject> } & RefProps) {
  if (o.kind === "list" || o.kind === "tuple" || o.kind === "set") {
    if (o.items.length === 0) return <span className="text-2xs text-subtle">пусто</span>;
    return (
      <div className="flex flex-wrap gap-px">
        {o.items.map((x, idx) => (
          <div key={idx} className="min-w-[2.5rem] rounded-sm border border-line bg-base px-2 py-1 text-center">
            {o.kind !== "set" && <div className="font-mono text-[10px] text-subtle">{idx}</div>}
            <Value v={x} heap={heap} {...refs} />
          </div>
        ))}
        {o.more > 0 && <span className="self-center px-2 text-2xs text-subtle">ещё {o.more}</span>}
      </div>
    );
  }
  if (o.kind === "dict") {
    if (o.entries.length === 0) return <span className="text-2xs text-subtle">пусто</span>;
    return (
      <table className="text-[12.5px]">
        <tbody>
          {o.entries.map(([k, x], idx) => (
            <tr key={idx}>
              <td className="py-0.5 pr-3 align-top">
                <Value v={k} heap={heap} {...refs} />
              </td>
              <td className="py-0.5 align-top">
                <Value v={x} heap={heap} {...refs} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (o.kind === "object") {
    return (
      <table className="text-[12.5px]">
        <tbody>
          {o.attrs.map(([k, x]) => (
            <tr key={k}>
              <td className="py-0.5 pr-3 font-mono text-muted">.{k}</td>
              <td className="py-0.5">
                <Value v={x} heap={heap} {...refs} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (o.kind === "other") return <span className="font-mono text-[12px] text-muted">{o.repr}</span>;
  return null;
}
