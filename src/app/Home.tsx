import { useModuleLock } from "@/features/exam/gating";
import { LockIcon } from "@/ui/Icon";
import { Link, useNavigate } from "react-router-dom";
import { allLessons, course, totalHours } from "@/content";
import { useProgress } from "@/db/progress";
import { Button } from "@/ui/Button";
import { cn } from "@/lib/cn";
import { TopBar } from "./TopBar";
import { HeroBug } from "./HeroBug";

function plural(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

export function Home() {
  const lockOf = useModuleLock();
  const navigate = useNavigate();
  const lessons = useProgress((s) => s.lessons);
  const tasks = useProgress((s) => s.tasks);
  const solvedCount = Object.values(tasks).filter((t) => t.solved).length;
  const totalTasks = allLessons.reduce((n, l) => n + l.tasks.length, 0);
  const share = totalTasks ? solvedCount / totalTasks : 0;

  const last = Object.values(lessons).sort((a, b) => b.visitedAt - a.visitedAt)[0];
  const resume = allLessons.find((l) => l.id === last?.lessonId) ?? allLessons[0];

  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[1180px] px-5 pb-28 sm:px-8">
          <section className="grid gap-12 pb-20 pt-12 sm:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
            <div className="lg:pt-6">
              <h1 className="text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] text-fg sm:text-[64px]">
                Python
                <br />с нуля
              </h1>
              <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-muted">
                Курс для тех, кто пишет код вместе с Claude. {totalHours} часов практики прямо в браузере: пишешь
                программы, читаешь traceback и находишь баги, которые оставляет ИИ.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {resume && (
                  <Button variant="primary" size="lg" onClick={() => navigate(`/learn/${resume.moduleId}/${resume.slug}`)}>
                    {last ? `Продолжить: ${resume.title}` : "Начать первый урок"}
                  </Button>
                )}
                <Button variant="ghost" size="lg" onClick={() => navigate("/bughunt")}>
                  Bug Hunt
                </Button>
              </div>

              <div className="mt-10 max-w-[320px]">
                <div className="flex items-baseline justify-between text-[13px]">
                  <span className="text-muted">Решено задач</span>
                  <span className="tnum text-fg">
                    {solvedCount} <span className="text-subtle">из {totalTasks}</span>
                  </span>
                </div>
                <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-line">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${Math.max(share * 100, solvedCount ? 1.5 : 0)}%` }} />
                </div>
              </div>
            </div>

            <HeroBug />
          </section>

          <section aria-labelledby="program">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
              <h2 id="program" className="text-[22px] font-semibold tracking-[-0.025em] text-fg">
                Программа
              </h2>
              <span className="tnum text-[13px] text-subtle">
                {course.length} модулей, {totalHours} часов
              </span>
            </div>

            <ol>
              {course.map((m) => {
                const locked = !!lockOf(m.id);
                const first = locked ? undefined : m.lessons[0];
                const solved = m.lessons.reduce(
                  (n, l) => n + l.tasks.filter((t) => tasks[`${l.id}/${t.id}`]?.solved).length,
                  0,
                );
                const total = m.lessons.reduce((n, l) => n + l.tasks.length, 0);
                const empty = m.lessons.length === 0;
                const key = m.id === "12-ai-review";

                const inner = (
                  <>
                    <span
                      className={cn(
                        "tnum w-8 shrink-0 pt-[3px] text-[13px]",
                        key ? "text-accent" : "text-subtle",
                      )}
                    >
                      {m.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <span
                          className={cn(
                            "text-[17px] font-medium tracking-[-0.015em]",
                            empty || locked ? "text-muted" : "text-fg",
                          )}
                        >
                          {m.title}
                        </span>
                        {key && <span className="text-xs text-accent">ради него всё и затевалось</span>}
                      </div>
                      <p className="mt-1 max-w-[70ch] text-[13.5px] leading-relaxed text-subtle">{m.summary}</p>
                    </div>
                    <div className="hidden w-[150px] shrink-0 flex-col items-end gap-2 pt-1 sm:flex">
                      {locked ? (
                        <span className="flex items-center gap-1.5 text-xs text-subtle">
                          <LockIcon size={11} /> после экзамена
                        </span>
                      ) : empty ? (
                        <span className="text-xs text-subtle">готовится</span>
                      ) : (
                        <>
                          <span className="tnum text-xs text-muted">
                            {solved} из {total} задач
                          </span>
                          <span className="h-[2px] w-full overflow-hidden rounded-full bg-line">
                            <span
                              className="block h-full rounded-full bg-accent"
                              style={{ width: `${total ? (solved / total) * 100 : 0}%` }}
                            />
                          </span>
                        </>
                      )}
                      <span className="tnum text-xs text-subtle">
                        {m.hours} {plural(m.hours, "час", "часа", "часов")}
                      </span>
                    </div>
                  </>
                );
                return (
                  <li key={m.id} id={m.id} className="border-b border-line">
                    {first ? (
                      <Link
                        to={`/learn/${m.id}/${first.slug}`}
                        className="group -mx-3 flex gap-4 rounded-lg px-3 py-5 transition-colors duration-150 hover:bg-surface"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="-mx-3 flex gap-4 px-3 py-5">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </main>
    </div>
  );
}
