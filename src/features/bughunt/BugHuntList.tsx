import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { bugHunts, DIFFICULTY_LABEL } from "@/content/extra";
import { getModule } from "@/content";
import { useBugHuntStats } from "@/db/bughunt";
import { Page } from "@/app/Page";
import { Button } from "@/ui/Button";
import { StatusDot } from "@/ui/Dots";
import { cn } from "@/lib/cn";
import { fmtTime, timeLimit } from "./scoring";

type Filter = 0 | 1 | 2 | 3;

export function BugHuntList() {
  const navigate = useNavigate();
  const { results, rating, history } = useBugHuntStats();
  const [diff, setDiff] = useState<Filter>(0);
  const [onlyNew, setOnlyNew] = useState(false);

  const list = useMemo(
    () => bugHunts.filter((b) => (diff === 0 || b.difficulty === diff) && (!onlyNew || !results[b.id])),
    [diff, onlyNew, results],
  );
  const solved = bugHunts.filter((b) => results[b.id]?.solved).length;
  const lastDelta = history.at(-1)?.delta;

  const random = () => {
    const pool = bugHunts.filter((b) => !results[b.id]);
    const pick = (pool.length ? pool : bugHunts)[Math.floor(Math.random() * (pool.length || bugHunts.length))];
    if (pick) navigate(`/bughunt/${pick.id}`);
  };

  return (
    <Page>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.03em]">Bug Hunt</h1>
          <p className="mt-2 max-w-[60ch] text-[14.5px] text-muted">
            Код, который «написал ИИ», с 1–3 спрятанными багами. Найди строки, назови тип бага и объясни его, затем
            исправь код так, чтобы прошли тесты. Очки зависят от точности и времени.
          </p>
        </div>
        <div className="flex gap-6">
          <Stat label="рейтинг" value={String(rating)} sub={lastDelta !== undefined ? `${lastDelta >= 0 ? "+" : ""}${lastDelta}` : undefined} subTone={lastDelta !== undefined && lastDelta < 0 ? "err" : "ok"} />
          <Stat label="решено" value={`${solved}/${bugHunts.length}`} />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        <div className="flex rounded-md border border-line p-0.5" role="tablist" aria-label="Сложность">
          {([0, 1, 2, 3] as const).map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={diff === d}
              onClick={() => setDiff(d)}
              className={cn(
                "relative rounded px-3 py-1 text-[12.5px] transition-colors duration-150",
                diff === d ? "text-fg" : "text-subtle hover:text-muted",
              )}
            >
              {diff === d && (
                <motion.span layoutId="bh-diff" className="absolute inset-0 rounded bg-hover" transition={{ duration: 0.15 }} />
              )}
              <span className="relative">{d === 0 ? "все" : DIFFICULTY_LABEL[d]}</span>
            </button>
          ))}
        </div>
        <label className="ml-2 flex cursor-pointer items-center gap-2 text-[12.5px] text-muted">
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="accent-[#5b9dff]" />
          только новые
        </label>
        <div className="flex-1" />
        <Button variant="primary" onClick={random}>
          Случайное задание
        </Button>
      </div>

      <ol className="mt-4 overflow-hidden rounded-lg border border-line">
        {list.map((b) => {
          const r = results[b.id];
          return (
            <li key={b.id} className="border-b border-line last:border-b-0">
              <Link to={`/bughunt/${b.id}`} className="flex items-center gap-4 px-4 py-3 transition-colors duration-150 hover:bg-surface">
                <StatusDot status={r?.solved ? "done" : r ? "tried" : "todo"} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14px] font-medium">{b.title}</div>
                  <div className="mt-0.5 text-2xs text-subtle">
                    нужно: {getModule(b.after)?.title ?? b.after} · цель {fmtTime(timeLimit(b))}
                  </div>
                </div>
                <span
                  className={cn(
                    "font-mono text-2xs uppercase tracking-wider",
                    b.difficulty === 1 && "text-ok",
                    b.difficulty === 2 && "text-warn",
                    b.difficulty === 3 && "text-err",
                  )}
                >
                  {DIFFICULTY_LABEL[b.difficulty]}
                </span>
                <span className="w-16 text-right font-mono text-xs text-muted">{r ? `${r.best}/${b.difficulty * 100}` : "—"}</span>
              </Link>
            </li>
          );
        })}
        {list.length === 0 && <li className="px-4 py-8 text-center text-[13px] text-subtle">Нет заданий под фильтр</li>}
      </ol>
      <p className="mt-3 text-2xs text-subtle">
        Сейчас {bugHunts.length} заданий. До 100+ база дорастёт вместе с модулями курса.
      </p>
    </Page>
  );
}

function Stat({ label, value, sub, subTone }: { label: string; value: string; sub?: string; subTone?: "ok" | "err" }) {
  return (
    <div className="text-right">
      <div className="font-mono text-[22px] leading-none text-fg">
        {value}
        {sub && <span className={cn("ml-1.5 text-xs", subTone === "err" ? "text-err" : "text-ok")}>{sub}</span>}
      </div>
      <div className="mt-1 text-2xs uppercase tracking-wider text-subtle">{label}</div>
    </div>
  );
}
