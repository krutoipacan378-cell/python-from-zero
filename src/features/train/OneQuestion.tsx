import { useState } from "react";
import { motion } from "framer-motion";
import type { QuizQuestion } from "@/content/schema";
import { CodeEditor } from "@/editor/CodeEditor";
import { play } from "@/game/sound";
import { Button } from "@/ui/Button";
import { Markdown } from "@/ui/Markdown";
import { cn } from "@/lib/cn";

/** One quiz question with the answer explained at once. */
export function OneQuestion({ q, onNext, last }: { q: QuizQuestion; onNext: (right: boolean) => void; last?: boolean }) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const ok = picked === q.answer;
  return (
    <div
      onKeyDown={(e) => {
        const n = Number(e.key);
        if (!done && n >= 1 && n <= q.options.length) choose(n - 1);
      }}
    >
      <h2 className="max-w-[40ch] text-balance text-[22px] font-semibold leading-snug tracking-[-0.015em] sm:text-[26px]">
        <Markdown inline text={q.q} />
      </h2>
      {q.code && (
        <div className="mt-5 overflow-hidden rounded-[12px] border border-line bg-[#0c0c0d]">
          <CodeEditor value={q.code.replace(/\n$/, "")} readOnly />
        </div>
      )}
      <div className="mt-6 grid gap-2">
        {q.options.map((o, i) => (
          <button
            key={i}
            disabled={done}
            onClick={() => choose(i)}
            className={cn(
              "flex items-start gap-3 rounded-[12px] px-4 py-3.5 text-left text-[16px] transition-colors duration-100",
              !done && "bg-raised hover:bg-hover",
              done && i === q.answer && "bg-ok/15 text-fg ring-1 ring-ok/60",
              done && i === picked && !ok && "bg-err/12 ring-1 ring-err/60",
              done && i !== q.answer && i !== picked && "bg-raised text-subtle",
            )}
          >
            <span className="tnum mt-px w-4 shrink-0 text-subtle">{i + 1}</span>
            <Markdown inline text={o} />
          </button>
        ))}
      </div>
      {done && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5" role="status">
          <p className="max-w-[62ch] text-[16px] leading-relaxed">
            <span className={cn("font-semibold", ok ? "text-ok" : "text-err")}>{ok ? "Верно. " : "Нет. "}</span>
            <Markdown inline text={q.explain} />
          </p>
          <Button variant="primary" className="mt-5" autoFocus onClick={() => onNext(ok)}>
            {last ? "Закончить" : "Дальше"}
          </Button>
        </motion.div>
      )}
    </div>
  );

  function choose(i: number) {
    setPicked(i);
    play(i === q.answer ? "good" : "bad");
  }
}
