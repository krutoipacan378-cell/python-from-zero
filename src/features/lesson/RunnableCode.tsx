import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CodeEditor } from "@/editor/CodeEditor";
import { Console } from "@/features/console/Console";
import { useRunner } from "@/python/useRunner";
import { Button } from "@/ui/Button";
import { PlayIcon, ResetIcon, StopIcon } from "@/ui/Icon";
import { useVisualizer } from "@/features/visualizer/store";

/** A lesson example: editable, runs with one click, output appears below. */
export function RunnableCode({ code }: { code: string }) {
  const initial = code.replace(/\n$/, "");
  const id = useId();
  const [value, setValue] = useState(initial);
  const r = useRunner(`example:${id}`);
  const [shown, setShown] = useState(false);
  const changed = value !== initial;
  const showSteps = useVisualizer((s) => s.show);

  const run = async () => {
    setShown(true);
    await r.run(value);
  };

  const err = r.lastRun?.error?.line ? { line: r.lastRun.error.line, message: r.lastRun.error.message } : null;

  return (
    <div className="not-prose group my-6 overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-150 focus-within:border-line-strong">
      <div className="flex h-9 items-center gap-1 border-b border-line pl-4 pr-1.5">
        <span className="flex-1 text-xs text-subtle">{changed ? "Пример изменён" : "Пример"}</span>
        {changed && (
          <Button size="xs" variant="ghost" onClick={() => setValue(initial)} title="Вернуть исходный код" icon={<ResetIcon size={12} />}>
            Сброс
          </Button>
        )}
        <Button
          size="xs"
          variant="ghost"
          onClick={() => showSteps(value)}
          disabled={r.blocked || r.running}
          title="Пройти код по шагам: переменные, стек, объекты"
        >
          По шагам
        </Button>
        {r.running ? (
          <Button size="xs" variant="danger" onClick={r.stop} icon={<StopIcon size={10} />}>
            Стоп
          </Button>
        ) : (
          <Button
            size="xs"
            variant="ghost"
            onClick={run}
            disabled={r.blocked}
            icon={<PlayIcon size={10} className="text-accent" />}
            title="Запустить (Ctrl+Enter)"
            className="text-fg"
          >
            Запустить
          </Button>
        )}
      </div>
      <CodeEditor value={value} onChange={setValue} onRun={run} error={err} ariaLabel="Пример кода" />
      <AnimatePresence initial={false}>
        {shown && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="border-t border-line bg-base"
          >
            <div className="flex items-center justify-between px-3.5 pt-2">
              <span className="text-xs text-subtle">Вывод</span>
              <button
                className="text-2xs text-subtle transition-colors hover:text-muted"
                onClick={() => {
                  setShown(false);
                  r.clear();
                }}
              >
                скрыть
              </button>
            </div>
            <Console
              chunks={r.chunks}
              prompt={r.prompt}
              onSubmit={r.submitInput}
              className="max-h-72 px-3.5 pb-3 pt-1"
              empty={<span className="text-subtle">{r.running ? "Выполняется…" : "Нет вывода"}</span>}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function StaticCode({ code }: { code: string }) {
  return (
    <div className="not-prose my-6 overflow-hidden rounded-xl border border-line bg-surface">
      <CodeEditor value={code.replace(/\n$/, "")} readOnly ariaLabel="Код" />
    </div>
  );
}
