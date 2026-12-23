import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { CodeEditor } from "@/editor/CodeEditor";
import { Console } from "@/features/console/Console";
import { InputHint } from "@/features/console/InputHint";
import { useRunner } from "@/python/useRunner";
import type { TestReport as Report } from "@/python/types";
import { taskKey } from "@/content";
import { loadSolution, recordAttempt, saveSolution, useProgress } from "@/db/progress";
import { readLocal, writeLocal } from "@/lib/settings";
import { Button } from "@/ui/Button";
import { ChevronIcon, PlayIcon, ResetIcon, StopIcon, CheckIcon } from "@/ui/Icon";
import { Markdown } from "@/ui/Markdown";
import { TaskFiles } from "@/ui/TaskFiles";
import { cn } from "@/lib/cn";
import { useWorkspace } from "./store";
import { useVisualizer } from "@/features/visualizer/store";
import { TestReport } from "./TestReport";

const SCRATCH_KEY = "pfz:scratch";
const SCRATCH_DEFAULT = '# Свободный код. Ctrl+Enter запускает.\nname = input("Как тебя зовут? ")\nprint(f"Привет, {name}!")\n';

export function Workspace() {
  const active = useWorkspace((s) => s.active);
  const nonce = useWorkspace((s) => s.nonce);
  const close = useWorkspace((s) => s.close);
  const r = useRunner("workspace");
  const [code, setCode] = useState("");
  const [tab, setTab] = useState<"console" | "tests">("console");
  const [report, setReport] = useState<Report | null>(null);
  const [checking, setChecking] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);
  const [errorMark, setErrorMark] = useState<{ line: number; message: string } | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const key = active ? taskKey(active.lesson, active.task) : null;
  const solved = useProgress((s) => (key ? s.tasks[key]?.solved : false));

  const starter = active ? (active.task.kind === "findbug" ? active.task.code : active.task.starter) : SCRATCH_DEFAULT;

  // Load code whenever the active task changes.
  useEffect(() => {
    let cancelled = false;
    setReport(null);
    setErrorMark(null);
    r.clear();
    setTab("console");
    if (!active || !key) {
      setCode(readLocal(SCRATCH_KEY, SCRATCH_DEFAULT));
      return;
    }
    void loadSolution(key).then((saved) => {
      if (!cancelled) setCode(saved ?? starter);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, nonce]);

  const onChange = useCallback(
    (v: string) => {
      setCode(v);
      setErrorMark(null);
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        if (key) void saveSolution(key, v);
        else writeLocal(SCRATCH_KEY, v);
      }, 400);
    },
    [key],
  );

  const taskFiles = active?.task.files;

  const run = async () => {
    setTab("console");
    const res = await r.run(code, taskFiles);
    if (res?.error?.line) setErrorMark({ line: res.error.line, message: `${res.error.type}: ${res.error.message}` });
  };

  const check = async () => {
    if (!active || !key) return;
    setChecking(true);
    setTab("tests");
    const rep = await r.test(code, active.task.tests);
    setChecking(false);
    if (!rep) return;
    setReport(rep);
    const failed = rep.results.filter((x) => !x.passed).map((x) => x.name);
    const passed = !rep.compileError && !rep.killed && rep.results.length > 0 && failed.length === 0;
    if (rep.compileError?.line) {
      setErrorMark({ line: rep.compileError.line, message: `${rep.compileError.type}: ${rep.compileError.message}` });
    } else {
      const firstErr = rep.results.find((x) => !x.passed && x.line);
      if (firstErr?.line) setErrorMark({ line: firstErr.line, message: firstErr.message ?? "Ошибка" });
    }
    void saveSolution(key, code);
    void recordAttempt(key, active.lesson.id, passed, rep.compileError ? ["compile"] : failed, active.task.topics);
  };

  const reset = () => {
    onChange(starter);
    setReport(null);
  };

  const busy = r.running || checking;
  const showSteps = useVisualizer((s) => s.show);
  const exampleInput = (): string[] => {
    const t = active?.task.tests.find((x) => !x.hidden && x.stdin);
    return t?.stdin ?? [];
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-base">
      {/* Header */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
        {active ? (
          <>
            <button
              className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
              onClick={() => setShowPrompt((s) => !s)}
              aria-expanded={showPrompt}
            >
              <ChevronIcon size={11} className={cn("shrink-0 text-subtle transition-transform", showPrompt && "rotate-90")} />
              <span className="truncate text-[14.5px] font-semibold">{active.task.title}</span>
              {solved && <span className="shrink-0 text-2xs text-ok">решено</span>}
            </button>
            <Button size="xs" variant="ghost" onClick={close} title="Закрыть задачу и вернуться к свободному коду">
              Закрыть
            </Button>
          </>
        ) : (
          <span className="text-[14.5px] font-semibold text-fg">Свободный код</span>
        )}
      </div>

      <AnimatePresence initial={false}>
        {active && showPrompt && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="shrink-0 overflow-hidden border-b border-line"
          >
            <div className="max-h-48 overflow-auto px-4 py-3">
              <Markdown text={active.task.prompt} className="text-[13px]" />
              <TaskFiles files={taskFiles} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <PanelGroup direction="vertical" autoSaveId="pfz-workspace-v" className="min-h-0 flex-1">
        <Panel defaultSize={62} minSize={20} className="flex min-h-0 flex-col">
          <div className="min-h-0 flex-1 overflow-hidden bg-surface">
            <CodeEditor
              value={code}
              onChange={onChange}
              onRun={run}
              onCheck={active ? check : undefined}
              error={errorMark}
              fill
              ariaLabel="Редактор решения"
            />
          </div>
          {/* Toolbar */}
          <div className="flex h-14 shrink-0 items-center gap-2 border-t border-line bg-base px-3">
            {r.running ? (
              <Button size="sm" variant="danger" onClick={r.stop} icon={<StopIcon size={10} />}>
                Стоп
              </Button>
            ) : (
              <Button
                size="sm"
                variant={active ? "secondary" : "primary"}
                onClick={run}
                disabled={r.blocked || checking}
                icon={<PlayIcon size={10} className={active ? "text-accent" : undefined} />}
                kbd="Ctrl+↵"
              >
                Запустить
              </Button>
            )}
            {active && (
              <Button
                size="sm"
                variant="primary"
                onClick={check}
                loading={checking}
                disabled={busy || r.blocked}
                icon={!checking ? <CheckIcon size={12} /> : undefined}
                kbd="Ctrl+⇧+↵"
              >
                Проверить
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => showSteps(code, exampleInput(), taskFiles)}
              disabled={busy || r.blocked}
              title="Пройти код по шагам"
            >
              По шагам
            </Button>
            <div className="flex-1" />
            {code !== starter && (
              <Button size="sm" variant="ghost" onClick={reset} disabled={busy} title="Вернуть исходный код" icon={<ResetIcon size={12} />}>
                <span className="hidden xl:inline">Сброс</span>
              </Button>
            )}
          </div>
        </Panel>
        <PanelResizeHandle />
        <Panel defaultSize={38} minSize={12} className="flex min-h-0 flex-col">
          <div className="flex h-10 shrink-0 items-center gap-1 border-b border-line px-2">
            <TabButton active={tab === "console"} onClick={() => setTab("console")}>
              Консоль
            </TabButton>
            {active && (
              <TabButton active={tab === "tests"} onClick={() => setTab("tests")}>
                Тесты
                {report && !report.compileError && report.results.length > 0 && (
                  <span
                    className={cn(
                      "tnum ml-1.5 text-xs",
                      report.results.every((x) => x.passed) ? "text-ok" : "text-err",
                    )}
                  >
                    {report.results.filter((x) => x.passed).length}/{report.results.length}
                  </span>
                )}
              </TabButton>
            )}
            <div className="flex-1" />
            {tab === "console" && r.chunks.length > 0 && (
              <Button size="xs" variant="ghost" onClick={r.clear}>
                Очистить
              </Button>
            )}
          </div>
          <div className="min-h-0 flex-1 overflow-auto">
            {tab === "console" ? (
              <div className="flex h-full flex-col px-3.5 py-2.5">
                {r.prompt !== null && <InputHint />}
                <Console
                  chunks={r.chunks}
                  prompt={r.prompt}
                  onSubmit={r.submitInput}
                  className="min-h-0 flex-1"
                  empty={
                    <span className="text-subtle">
                      {r.running ? "Выполняется…" : "Здесь появится вывод программы. Ctrl+Enter запускает код."}
                    </span>
                  }
                />
              </div>
            ) : checking ? (
              <div className="p-3.5 text-[13px] text-muted">Запускаю тесты…</div>
            ) : report && active ? (
              <TestReport report={report} specs={active.task.tests} />
            ) : (
              <div className="p-3.5 text-[13px] text-subtle">
                Нажми «Проверить», чтобы прогнать тесты. Скрытые тесты проверяют крайние случаи.
              </div>
            )}
          </div>
        </Panel>
      </PanelGroup>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex h-7 items-center rounded px-2.5 text-[12.5px] transition-colors duration-150",
        active ? "text-fg" : "text-subtle hover:text-muted",
      )}
    >
      {children}
      {active && (
        <motion.span
          layoutId="ws-tab"
          className="absolute inset-x-2 -bottom-[6px] h-[2px] rounded-full bg-accent"
          transition={{ type: "spring", stiffness: 600, damping: 40 }}
        />
      )}
    </button>
  );
}
