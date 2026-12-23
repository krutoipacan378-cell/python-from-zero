import { useState } from "react";
import { CodeEditor } from "@/editor/CodeEditor";
import { Console } from "@/features/console/Console";
import { InputHint } from "@/features/console/InputHint";
import { useVisualizer } from "@/features/visualizer/store";
import { useRunner } from "@/python/useRunner";
import type { TestReport as Report, TestSpec } from "@/python/types";
import { Button } from "@/ui/Button";
import { CheckIcon, PlayIcon, StopIcon } from "@/ui/Icon";
import { cn } from "@/lib/cn";
import { TestReport } from "./TestReport";

/**
 * Self-contained editor + run + tests (used by Bug Hunt and exams).
 * `tests` are what the Check button runs; pass only visible tests during exams.
 */
export function CodePanel({
  owner,
  code,
  onChange,
  tests,
  onReport,
  checkLabel = "Проверить",
  height = 320,
  readOnly,
}: {
  owner: string;
  code: string;
  onChange: (v: string) => void;
  tests: TestSpec[];
  onReport?: (r: Report) => void;
  checkLabel?: string;
  height?: number;
  readOnly?: boolean;
}) {
  const r = useRunner(owner);
  const [tab, setTab] = useState<"console" | "tests">("console");
  const [report, setReport] = useState<Report | null>(null);
  const [checking, setChecking] = useState(false);
  const [err, setErr] = useState<{ line: number; message: string } | null>(null);
  const showSteps = useVisualizer((s) => s.show);

  // Files the program expects (Bug Hunt and exam tasks keep them in the tests).
  const runFiles = tests.find((t) => !t.hidden && t.files)?.files ?? tests.find((t) => t.files)?.files;

  const run = async () => {
    setTab("console");
    const res = await r.run(code, runFiles);
    if (res?.error?.line) setErr({ line: res.error.line, message: `${res.error.type}: ${res.error.message}` });
  };
  const check = async () => {
    setChecking(true);
    setTab("tests");
    const rep = await r.test(code, tests);
    setChecking(false);
    if (!rep) return;
    setReport(rep);
    const line = rep.compileError?.line ?? rep.results.find((x) => !x.passed && x.line)?.line;
    if (line) setErr({ line, message: rep.compileError?.message ?? rep.results.find((x) => x.line === line)?.message ?? "" });
    onReport?.(rep);
  };

  const firstStdin = tests.find((t) => !t.hidden && t.stdin)?.stdin ?? [];

  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-base">
      <div className="overflow-auto bg-surface" style={{ height }}>
        <CodeEditor
          value={code}
          onChange={(v) => {
            onChange(v);
            setErr(null);
          }}
          readOnly={readOnly}
          onRun={run}
          onCheck={check}
          error={err}
          fill
          ariaLabel="Редактор исправления"
        />
      </div>
      <div className="flex h-14 items-center gap-2 border-t border-line px-3">
        {r.running ? (
          <Button size="sm" variant="danger" onClick={r.stop} icon={<StopIcon size={10} />}>
            Стоп
          </Button>
        ) : (
          <Button size="sm" variant="secondary" onClick={run} disabled={r.blocked || checking} icon={<PlayIcon size={10} className="text-accent" />}>
            Запустить
          </Button>
        )}
        <Button
          size="sm"
          variant="primary"
          onClick={check}
          loading={checking}
          disabled={r.running || r.blocked || readOnly}
          icon={!checking ? <CheckIcon size={12} /> : undefined}
        >
          {checkLabel}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => showSteps(code, firstStdin, runFiles)} disabled={r.running || checking}>
          По шагам
        </Button>
        <div className="flex-1" />
        <div className="flex gap-1">
          {(["console", "tests"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn("rounded px-2 py-1 text-[12px] transition-colors", tab === t ? "bg-hover text-fg" : "text-subtle hover:text-muted")}
            >
              {t === "console" ? "Консоль" : "Тесты"}
            </button>
          ))}
        </div>
      </div>
      <div className="max-h-72 min-h-[90px] overflow-auto border-t border-line">
        {tab === "console" ? (
          <div className="px-3.5 py-2.5">
            {r.prompt !== null && <InputHint />}
            <Console
              chunks={r.chunks}
              prompt={r.prompt}
              onSubmit={r.submitInput}
              empty={<span className="text-subtle">{r.running ? "Выполняется…" : "Вывод появится здесь"}</span>}
            />
          </div>
        ) : checking ? (
          <div className="p-3.5 text-[13px] text-muted">Запускаю тесты…</div>
        ) : report ? (
          <TestReport report={report} specs={tests} />
        ) : (
          <div className="p-3.5 text-[13px] text-subtle">Тесты ещё не запускались</div>
        )}
      </div>
    </div>
  );
}
