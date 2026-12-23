import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { bugHunts, DIFFICULTY_LABEL } from "@/content/extra";
import { getModule } from "@/content";
import { useBugHuntStats } from "@/db/bughunt";
import { Page } from "@/app/Page";
import { Button } from "@/ui/Button";
import { Difficulty } from "@/ui/Dots";
import { CheckIcon } from "@/ui/Icon";
import { cn } from "@/lib/cn";
import { fmtTime, timeLimit } from "./scoring";
import { CodeShape } from "./CodeShape";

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
      <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h1 className="font-display text-[clamp(40px,6.4vw,84px)] font-extrabold leading-none tracking-[-0.03em]">Bug Hunt</h1>
          <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-muted">
            Код от ИИ, в котором спрятаны один, два или три бага. Найди строки, назови тип бага, объясни причину и
            исправь код, чтобы прошли тесты. Очки зависят от точности и времени.
          </p>
        </div>
        <div className="flex gap-10 lg:pb-1.5">
          <Stat label="Рейтинг" value={String(rating)} sub={lastDelta !== undefined ? `${lastDelta >= 0 ? "+" : ""}${lastDelta}` : undefined} subTone={lastDelta !== undefined && lastDelta < 0 ? "err" : "ok"} />
          <Stat label={`Решено из ${bugHunts.length}`} value={String(solved)} />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3">
        <div className="flex rounded-[12px] bg-raised p-1" role="tablist" aria-label="Сложность">
          {([0, 1, 2, 3] as const).map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={diff === d}
              onClick={() => setDiff(d)}
              className={cn(
                "relative rounded-lg px-3.5 py-1.5 text-[14px] font-medium transition-colors duration-150",
                diff === d ? "text-accent-fg" : "text-muted hover:text-fg",
              )}
            >
              {diff === d && (
                <motion.span layoutId="bh-diff" className="absolute inset-0 rounded-lg bg-accent" transition={{ duration: 0.15 }} />
              )}
              <span className="relative">{d === 0 ? "Все" : ["Лёгкие", "Средние", "Сложные"][d - 1]}</span>
            </button>
          ))}
        </div>
        <label className="ml-2 flex cursor-pointer items-center gap-2 text-[14px] text-muted">
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="accent-[#ffd43b]" />
          Только новые
        </label>
        <div className="flex-1" />
        <Button variant="primary" onClick={random}>
          Случайное задание
        </Button>
      </div>

      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((b) => {
          const r = results[b.id];
          return (
            <li key={b.id}>
              <Link
                to={`/bughunt/${b.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-surface ring-1 ring-line transition-[background-color,box-shadow,translate] duration-200 hover:-translate-y-1 hover:bg-raised hover:ring-line-strong"
              >
                <div className="relative h-[132px] overflow-hidden px-5 pt-5">
                  <CodeShape code={b.code} className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5" />
                  <div className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-surface to-transparent transition-colors duration-200 group-hover:from-raised" />
                  {r?.solved && (
                    <span className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-accent text-accent-fg" title="Решено">
                      <CheckIcon size={17} />
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
                  <h2 className="text-[18px] font-semibold leading-snug tracking-[-0.02em]">{b.title}</h2>
                  <p className="mt-1 text-[13.5px] text-subtle">После модуля «{getModule(b.after)?.title ?? b.after}»</p>
                  <div className="mt-auto flex items-center gap-2.5 pt-4 text-[13.5px] text-muted">
                    <Difficulty value={b.difficulty} max={3} />
                    <span className="first-letter:uppercase">{DIFFICULTY_LABEL[b.difficulty]}</span>
                    <span className="tnum ml-auto">
                      {r ? `${r.best} из ${b.difficulty * 100} очков` : `${fmtTime(timeLimit(b))} на всё`}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
      {list.length === 0 && (
        <p className="rounded-[18px] bg-surface px-5 py-12 text-center text-[15px] text-muted">
          Под этот фильтр заданий нет. Выбери другую сложность или покажи все.
        </p>
      )}
    </Page>
  );
}

function Stat({ label, value, sub, subTone }: { label: string; value: string; sub?: string; subTone?: "ok" | "err" }) {
  return (
    <div>
      <div className="font-display tnum text-[36px] font-bold leading-none tracking-[-0.03em] text-fg">
        {value}
        {sub && <span className={cn("ml-2 font-sans text-[14px] tracking-normal", subTone === "err" ? "text-err" : "text-ok")}>{sub}</span>}
      </div>
      <div className="mt-2 text-[14px] text-subtle">{label}</div>
    </div>
  );
}
