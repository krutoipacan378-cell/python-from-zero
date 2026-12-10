import { motion } from "framer-motion";
import type { TestReport as Report, TestSpec } from "@/python/types";
import { CheckIcon, XIcon } from "@/ui/Icon";
import { Badge } from "@/ui/Badge";
import { cn } from "@/lib/cn";

export function TestReport({ report, specs }: { report: Report; specs: TestSpec[] }) {
  if (report.compileError) {
    const e = report.compileError;
    return (
      <div className="space-y-2 p-3.5">
        <div className="text-[13px] font-medium text-err">Код не запускается: {e.type}</div>
        <pre className="whitespace-pre-wrap rounded-md border border-line bg-surface p-3 font-mono text-[12px] text-[#e4e4e4]">
          {e.text}
        </pre>
        {e.hint && <p className="text-[12.5px] text-muted">{e.hint}</p>}
      </div>
    );
  }
  if (report.killed && report.results.length === 0) {
    return (
      <div className="p-3.5 text-[13px] text-err">
        Тесты остановлены: код не завершился вовремя. Ищи бесконечный цикл.
      </div>
    );
  }

  const passed = report.results.filter((r) => r.passed).length;
  const total = report.results.length;
  const all = passed === total && total > 0;

  return (
    <div className="p-3.5">
      <div className="mb-3 flex items-center gap-3">
        <span className={cn("text-[13px] font-medium", all ? "text-ok" : "text-fg")}>
          {all ? "Все тесты пройдены" : `Пройдено ${passed} из ${total}`}
        </span>
        <div className="flex flex-1 gap-[3px]">
          {report.results.map((r, i) => (
            <motion.span
              key={i}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: i * 0.04, duration: 0.15 }}
              className={cn("h-1 flex-1 origin-left rounded-full", r.passed ? "bg-ok" : "bg-err")}
            />
          ))}
        </div>
      </div>
      <ul className="space-y-1.5">
        {report.results.map((r, i) => {
          const spec = specs.find((s) => s.name === r.name);
          return (
            <li key={i} className={cn("rounded-md border", r.passed ? "border-transparent" : "border-line bg-surface")}>
              <div className="flex items-center gap-2 px-2.5 py-1.5">
                <span className={cn("grid size-4 place-items-center rounded-full", r.passed ? "text-ok" : "text-err")}>
                  {r.passed ? <CheckIcon size={13} /> : <XIcon size={12} />}
                </span>
                <span className={cn("flex-1 text-[13px]", r.passed ? "text-muted" : "text-fg")}>{r.name}</span>
                {r.hidden && <Badge>скрытый</Badge>}
              </div>
              {!r.passed && (
                <div className="space-y-2 border-t border-line px-2.5 py-2.5 pl-8 text-[12.5px]">
                  {r.message && <div className="text-fg">{r.message}</div>}
                  {spec?.stdin && spec.stdin.length > 0 && !r.hidden && (
                    <KV label="ввод" value={spec.stdin.join("\n")} />
                  )}
                  {r.expected !== undefined && r.got !== undefined && (
                    <div className="grid gap-2 sm:grid-cols-2">
                      <KV label="ожидалось" value={r.expected} tone="ok" />
                      <KV label="получено" value={r.got} tone="err" />
                    </div>
                  )}
                  {r.traceback && (
                    <pre className="whitespace-pre-wrap rounded border border-line bg-base p-2 font-mono text-[11.5px] text-err/90">
                      {r.traceback}
                    </pre>
                  )}
                  {r.hint && <div className="text-muted">{r.hint}</div>}
                  {spec?.explain && <div className="text-muted">Подсказка теста: {spec.explain}</div>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function KV({ label, value, tone }: { label: string; value: string; tone?: "ok" | "err" }) {
  return (
    <div className="min-w-0">
      <div className="mb-0.5 text-2xs uppercase tracking-wider text-subtle">{label}</div>
      <pre
        className={cn(
          "max-h-40 overflow-auto whitespace-pre-wrap rounded border border-line bg-base px-2 py-1.5 font-mono text-[11.5px]",
          tone === "ok" && "text-ok/90",
          tone === "err" && "text-err/90",
          !tone && "text-[#e4e4e4]",
        )}
      >
        {value === "" ? <span className="text-subtle">(пусто)</span> : value}
      </pre>
    </div>
  );
}
