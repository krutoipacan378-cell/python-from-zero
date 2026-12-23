import { useNavigate } from "react-router-dom";
import { allLessons, course, totalHours } from "@/content";
import { bugHunts } from "@/content/extra";
import { useProgress } from "@/db/progress";
import { Button } from "@/ui/Button";
import { TopBar } from "./TopBar";
import { HeroBug } from "./HeroBug";
import { SnakeField } from "./SnakeField";
import { CourseMap } from "./CourseMap";

export function Home() {
  const navigate = useNavigate();
  const lessons = useProgress((s) => s.lessons);
  const tasks = useProgress((s) => s.tasks);
  const solved = Object.values(tasks).filter((t) => t.solved).length;
  const totalTasks = allLessons.reduce((n, l) => n + l.tasks.length, 0);

  const last = Object.values(lessons).sort((a, b) => b.visitedAt - a.visitedAt)[0];
  const resume = allLessons.find((l) => l.id === last?.lessonId) ?? allLessons[0];

  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <SnakeField className="h-[calc(100svh-56px)] max-h-[860px] min-h-[600px] border-b border-line">
          <div className="pointer-events-none relative mx-auto h-full max-w-[1320px] px-5 pt-10 sm:px-8 sm:pt-16">
            <div data-snake-wall className="pointer-events-auto w-fit max-w-full lg:max-w-[720px]">
              <h1 className="font-display text-[clamp(44px,8.2vw,112px)] font-extrabold leading-[0.94] tracking-[-0.03em] text-fg">
                Python
                <br />с нуля
              </h1>
              <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-muted sm:text-[18px]">
                Курс для тех, кто пишет код вместе с Claude. Учишься читать программы, понимать ошибки и находить баги,
                которые оставляет ИИ.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {resume && (
                  <Button variant="primary" size="lg" onClick={() => navigate(`/learn/${resume.moduleId}/${resume.slug}`)}>
                    {last ? `Продолжить: ${resume.title}` : "Начать первый урок"}
                  </Button>
                )}
                <Button variant="secondary" size="lg" onClick={() => navigate("/bughunt")}>
                  Искать баги
                </Button>
              </div>
            </div>
            <p className="absolute bottom-5 right-8 hidden rounded-lg bg-base px-2.5 py-1 text-[13px] text-subtle lg:block" data-snake-wall>
              Кликни по полю, чтобы подбросить баг
            </p>
          </div>
        </SnakeField>

        <section aria-labelledby="try" className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="try" className="font-display text-[30px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
                Этот код написал Claude. Он упал
              </h2>
              <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-muted">
                Программа сломалась на строке 9, но там ошибка только всплыла. Найди строку, где её причина, и кликни по
                ней.
              </p>
              <Button variant="secondary" size="lg" className="mt-7" onClick={() => navigate("/bughunt")}>
                Ещё {bugHunts.length} заданий
              </Button>
            </div>
            <HeroBug />
          </div>
        </section>

        <section aria-labelledby="program" className="mx-auto max-w-[1320px] px-5 pb-28 sm:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 id="program" className="scroll-mt-10 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
              Весь путь
            </h2>
            <p className="tnum text-[15px] text-muted">
              {course.length} модулей, {totalHours} часов.{" "}
              <span className="text-fg">
                Решено {solved} из {totalTasks} задач
              </span>
            </p>
          </div>
          <CourseMap />
        </section>
      </main>
    </div>
  );
}
