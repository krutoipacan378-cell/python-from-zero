import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/ui/Button";
import { LockIcon } from "@/ui/Icon";
import { Markdown } from "@/ui/Markdown";
import { CodeEditor } from "@/editor/CodeEditor";
import { markHint, markSolutionViewed, useProgress } from "@/db/progress";

interface Props {
  taskKey: string;
  lessonId: string;
  hints: string[];
  solution: string;
  solutionLabel?: string;
  onUseSolution?: () => void;
}

export function HintLadder({ taskKey, lessonId, hints, solution, solutionLabel = "Решение", onUseSolution }: Props) {
  const status = useProgress((s) => s.tasks[taskKey]);
  const [shown, setShown] = useState(status?.hintsShown ?? 0);
  const [solOpen, setSolOpen] = useState(false);
  const canSeeSolution = (status?.attempts ?? 0) > 0;

  const next = () => {
    const n = Math.min(hints.length, shown + 1);
    setShown(n);
    void markHint(taskKey, lessonId, n);
  };

  return (
    <div className="space-y-2">
      <AnimatePresence initial={false}>
        {hints.slice(0, shown).map((h, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="flex gap-3 rounded-md border border-line bg-base px-3 py-2"
          >
            <span className="mt-[3px] font-mono text-2xs text-subtle">{i + 1}/{hints.length}</span>
            <Markdown text={h} className="text-muted [&_code]:text-fg" />
          </motion.div>
        ))}
      </AnimatePresence>

      <div className="flex flex-wrap items-center gap-2">
        {shown < hints.length && (
          <Button size="sm" variant="outline" onClick={next}>
            {shown === 0 ? "Подсказка" : `Ещё подсказка (${shown + 1}/${hints.length})`}
          </Button>
        )}
        <Button
          size="sm"
          variant="ghost"
          disabled={!canSeeSolution}
          icon={!canSeeSolution ? <LockIcon size={12} /> : undefined}
          title={canSeeSolution ? undefined : "Откроется после первой проверки"}
          onClick={() => {
            setSolOpen((o) => !o);
            if (!solOpen) void markSolutionViewed(taskKey, lessonId);
          }}
        >
          {solOpen ? "Скрыть решение" : solutionLabel}
        </Button>
        {!canSeeSolution && <span className="text-2xs text-subtle">откроется после первой проверки</span>}
      </div>

      <AnimatePresence initial={false}>
        {solOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <div className="overflow-hidden rounded-md border border-line bg-base">
              <CodeEditor value={solution.replace(/\n$/, "")} readOnly />
            </div>
            {onUseSolution && (
              <div className="mt-2">
                <Button size="xs" variant="ghost" onClick={onUseSolution}>
                  Сравнить: вставить в редактор
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
