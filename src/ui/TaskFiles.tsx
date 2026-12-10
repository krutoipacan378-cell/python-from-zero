import { cn } from "@/lib/cn";

/** Read-only view of the files a task places next to the program. */
export function TaskFiles({ files, className }: { files?: Record<string, string>; className?: string }) {
  const entries = Object.entries(files ?? {});
  if (entries.length === 0) return null;
  return (
    <div className={cn("mt-3 space-y-1.5", className)}>
      <div className="text-2xs uppercase tracking-wide text-subtle">Файлы рядом с программой</div>
      {entries.map(([name, content], i) => (
        <details key={name} open={i === 0} className="group overflow-hidden rounded-md border border-line bg-base">
          <summary className="cursor-pointer select-none px-3 py-1.5 font-mono text-xs text-muted hover:text-fg">
            {name}
            <span className="ml-2 text-subtle">{content.split("\n").filter(Boolean).length} стр.</span>
          </summary>
          <pre className="max-h-48 overflow-auto border-t border-line px-3 py-2 font-mono text-xs leading-relaxed text-fg">
            {content.replace(/\n$/, "")}
          </pre>
        </details>
      ))}
    </div>
  );
}
