import { useModuleLock } from "@/features/exam/gating";
import { LockIcon } from "@/ui/Icon";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { allLessons, course, totalHours } from "@/content";
import { useProgress } from "@/db/progress";
import { Button } from "@/ui/Button";
import { cn } from "@/lib/cn";
import { TopBar } from "./TopBar";

export function Home() {
  const lockOf = useModuleLock();
  const navigate = useNavigate();
  const lessons = useProgress((s) => s.lessons);
  const tasks = useProgress((s) => s.tasks);
  const solvedCount = Object.values(tasks).filter((t) => t.solved).length;
  const totalTasks = allLessons.reduce((n, l) => n + l.tasks.length, 0);

  const last = Object.values(lessons).sort((a, b) => b.visitedAt - a.visitedAt)[0];
  const resume = allLessons.find((l) => l.id === last?.lessonId) ?? allLessons[0];

  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[920px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
          <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">Python с нуля</h1>
            <p className="mt-3 max-w-[58ch] text-[15px] text-muted">
              {totalHours} часов практики: от первого <code className="font-mono text-[13px] text-fg">print</code> до
              ревью кода, который написал ИИ. Код запускается прямо в браузере, решения проверяются тестами.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {resume && (
                <Button variant="primary" onClick={() => navigate(`/learn/${resume.moduleId}/${resume.slug}`)}>
                  {last ? `Продолжить: ${resume.title}` : "Начать с эталонного урока"}
                </Button>
              )}
              <span className="text-[12.5px] text-subtle">
                решено задач <span className="font-mono text-muted">{solvedCount}/{totalTasks}</span>
              </span>
            </div>
          </motion.div>

          <div className="mt-14">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-[13px] font-medium uppercase tracking-wider text-subtle">Программа</h2>
              <span className="font-mono text-2xs text-subtle">
                {course.length} модулей · {totalHours} ч
              </span>
            </div>
            <ol className="overflow-hidden rounded-lg border border-line">
              {course.map((m, i) => {
                const locked = !!lockOf(m.id);
                const first = locked ? undefined : m.lessons[0];
                const solved = m.lessons.reduce(
                  (n, l) => n + l.tasks.filter((t) => tasks[`${l.id}/${t.id}`]?.solved).length,
                  0,
                );
                const total = m.lessons.reduce((n, l) => n + l.tasks.length, 0);
                const inner = (
                  <>
                    <span className="w-6 shrink-0 pt-[1px] font-mono text-xs text-subtle">
                      {String(m.order).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className={cn("text-[14.5px] font-medium", first ? "text-fg" : "text-muted")}>{m.title}</span>
                        {m.id === "12-ai-review" && (
                          <span className="text-2xs uppercase tracking-wider text-accent">главный модуль</span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[13px] text-subtle">{m.summary}</p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <span className="flex items-center gap-1.5 font-mono text-xs text-muted">
                        {locked && <LockIcon size={11} className="text-subtle" />}
                        {m.hours} ч
                      </span>
                      <span className="text-2xs text-subtle">
                        {locked ? "после экзамена" : m.lessons.length ? `${m.lessons.length} ур. · ${solved}/${total}` : "скоро"}
                      </span>
                    </div>
                  </>
                );
                return (
                  <motion.li
                    key={m.id}
                    id={m.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.03 * i, duration: 0.2 }}
                    className="border-b border-line last:border-b-0"
                  >
                    {first ? (
                      <Link
                        to={`/learn/${m.id}/${first.slug}`}
                        className="flex gap-4 px-4 py-3.5 transition-colors duration-150 hover:bg-surface"
                      >
                        {inner}
                      </Link>
                    ) : (
                      <div className="flex gap-4 px-4 py-3.5">{inner}</div>
                    )}
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </main>
    </div>
  );
}
