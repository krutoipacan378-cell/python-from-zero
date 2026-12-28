import { useNavigate } from "react-router-dom";
import { missions } from "@/content/missions";
import { useProgress } from "@/db/progress";
import { Button } from "@/ui/Button";
import { cn } from "@/lib/cn";
import { nextStep } from "./next";
import { dayKey, questsFor, useGame } from "./profile";

export function useNextStep() {
  const lessons = useProgress((s) => s.lessons);
  const tasks = useProgress((s) => s.tasks);
  const recs = useGame((s) => s.missions);
  return nextStep({ lessons, tasks, missions: recs });
}

/** A short round for when there is no strength for a lesson. */
export function useFiveMinutes() {
  const navigate = useNavigate();
  const recs = useGame((s) => s.missions);
  return () => {
    const replay = missions.filter((m) => recs[m.key]?.stars > 0 && recs[m.key]?.stars < 3).map((m) => `/play/${m.key}`);
    const pool = ["/train/commands", "/train/bugs", "/train/lightning", ...replay.slice(0, 2)];
    navigate(pool[Math.floor(Math.random() * pool.length)]);
  };
}

/** Three small goals for the day. */
export function Quests({ className }: { className?: string }) {
  const day = useGame((s) => s.p.day);
  const counts = day.date === dayKey() ? day.counts : {};
  const all = questsFor(dayKey());
  return (
    <ul className={cn("grid gap-2", className)}>
      {all.map((q) => {
        const n = Math.min(q.goal, counts[q.id] ?? 0);
        const done = n >= q.goal;
        return (
          <li key={q.id} className="flex items-center gap-4 rounded-[14px] bg-raised px-4 py-3">
            <div className="min-w-0 flex-1">
              <div className={cn("text-[15.5px] font-medium", done && "text-subtle line-through")}>{q.text}</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line-strong" role="progressbar" aria-valuenow={n} aria-valuemax={q.goal} aria-label={q.text}>
                <div className="h-full origin-left rounded-full bg-accent transition-transform duration-300" style={{ transform: `scaleX(${n / q.goal})` }} />
              </div>
            </div>
            <span className="tnum shrink-0 text-[14px] text-muted">{done ? "сделано" : `+${q.coins} монет`}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** The first thing under the hero: what to do now. */
export function Today() {
  const navigate = useNavigate();
  const step = useNextStep();
  const five = useFiveMinutes();
  const streak = useGame((s) => s.p.streak);
  return (
    <section aria-labelledby="today" className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
      <div>
        <h2 id="today" className="font-display text-balance text-[clamp(30px,4.6vw,56px)] font-extrabold leading-[1.04] tracking-[-0.035em]">
          {step.title}
        </h2>
        <p className="mt-5 max-w-[46ch] text-[18px] leading-relaxed text-muted">
          Это следующий шаг. Нет сил на урок, жми «Есть 5 минут»: выпадет один короткий раунд.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" size="lg" onClick={() => navigate(step.to)}>
            {step.verb}
          </Button>
          <Button variant="secondary" size="lg" onClick={five}>
            Есть 5 минут
          </Button>
        </div>
      </div>
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[20px] font-semibold tracking-[-0.02em]">Задания на сегодня</h3>
          {streak.count > 0 && <span className="tnum text-[15px] text-muted">дней подряд: {streak.count}</span>}
        </div>
        <Quests className="mt-4" />
      </div>
    </section>
  );
}
