import { usePython } from "@/python/runtime";
import { cn } from "@/lib/cn";

const label = {
  loading: "Python загружается",
  ready: "Python готов",
  running: "Выполняется",
  input: "Ждёт ввод",
  restarting: "Перезапуск",
  error: "Ошибка Python",
} as const;

export function PyStatus() {
  const status = usePython((s) => s.status);
  const version = usePython((s) => s.version);
  const error = usePython((s) => s.error);
  const isolated = usePython((s) => s.isolated);
  const title =
    status === "error"
      ? error ?? ""
      : `${version ? `Pyodide ${version}` : ""}${isolated ? "" : " · без SharedArrayBuffer: Stop перезапускает Python, input() недоступен"}`;
  return (
    <div className="flex items-center gap-2 text-2xs text-subtle" title={title}>
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "ready" && "bg-ok",
          (status === "loading" || status === "restarting") && "animate-pulse bg-warn",
          (status === "running" || status === "input") && "animate-pulse bg-accent",
          status === "error" && "bg-err",
        )}
      />
      <span className="hidden md:inline">{label[status]}</span>
    </div>
  );
}
