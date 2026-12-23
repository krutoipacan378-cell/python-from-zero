import { AnimatePresence, motion } from "framer-motion";
import { BUG_CATEGORIES, type BugCategory, type BugHunt } from "@/content/schema";
import { CodeEditor } from "@/editor/CodeEditor";
import { cn } from "@/lib/cn";
import type { Annotation } from "./scoring";

export const MIN_WHY = 8;

export function notesComplete(notes: Annotation[], requireWhy = true) {
  return notes.length > 0 && notes.every((n) => n.category && (!requireWhy || n.why.trim().length >= MIN_WHY));
}

/** Click lines of AI code, then label each picked line with a bug category and a short explanation. */
export function BugPicker({
  bh,
  notes,
  onChange,
  locked,
  requireWhy = true,
}: {
  bh: BugHunt;
  notes: Annotation[];
  onChange: (n: Annotation[]) => void;
  locked?: boolean;
  requireWhy?: boolean;
}) {
  const codeLines = bh.code.replace(/\n$/, "").split("\n");
  const toggle = (line: number) => {
    if (locked) return;
    onChange(
      notes.some((n) => n.line === line)
        ? notes.filter((n) => n.line !== line)
        : [...notes, { line, category: "" as const, why: "" }].sort((a, b) => a.line - b.line),
    );
  };
  const update = (line: number, patch: Partial<Annotation>) =>
    onChange(notes.map((n) => (n.line === line ? { ...n, ...patch } : n)));

  return (
    <div>
      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <CodeEditor
          value={bh.code.replace(/\n$/, "")}
          readOnly
          onLineClick={locked ? undefined : toggle}
          pickedLines={notes.map((n) => n.line)}
          ariaLabel="Код от ИИ: кликни по строке с багом"
        />
      </div>
      <div className="mt-1.5 text-2xs text-subtle">
        {locked ? "Ответ зафиксирован." : "Кликни по строке, чтобы отметить её. Повторный клик снимает отметку."}
      </div>

      <AnimatePresence initial={false}>
        {notes.map((n) => (
          <motion.div
            key={n.line}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.16 }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-md border border-line bg-base p-3">
              <div className="mb-2 flex items-baseline gap-2">
                <span className="font-mono text-2xs text-accent">строка {n.line}</span>
                <code className="min-w-0 truncate font-mono text-[12px] text-muted">{codeLines[n.line - 1]?.trim()}</code>
              </div>
              <div className="grid gap-2 sm:grid-cols-[minmax(0,240px)_1fr]">
                <select
                  value={n.category}
                  disabled={locked}
                  onChange={(e) => update(n.line, { category: e.target.value as BugCategory })}
                  aria-label={`Тип бага в строке ${n.line}`}
                  className={cn(
                    "h-8 rounded-md border bg-surface px-2 text-[12.5px] outline-none transition-colors focus:border-accent/60",
                    n.category ? "border-line-strong text-fg" : "border-line text-subtle",
                  )}
                >
                  <option value="">Тип бага…</option>
                  {Object.entries(BUG_CATEGORIES).map(([k, label]) => (
                    <option key={k} value={k}>
                      {label}
                    </option>
                  ))}
                </select>
                {requireWhy && (
                  <input
                    value={n.why}
                    disabled={locked}
                    onChange={(e) => update(n.line, { why: e.target.value })}
                    placeholder="Почему это баг и на каких данных он проявится"
                    aria-label={`Объяснение для строки ${n.line}`}
                    className="h-8 rounded-md border border-line bg-surface px-2.5 text-[12.5px] text-fg outline-none transition-colors placeholder:text-subtle focus:border-accent/60"
                  />
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
