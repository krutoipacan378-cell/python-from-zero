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
        <SnakeField className="h-[calc(100svh-56px)] max-h-[980px] min-h-[640px]">
          <div className="pointer-events-none relative mx-auto h-full max-w-[1320px] px-5 pt-10 sm:px-8 sm:pt-[clamp(40px,11vh,120px)]">
            <div data-snake-wall className="pointer-events-auto w-fit max-w-full lg:max-w-[720px]">
              <h1 className="font-display text-[clamp(44px,8.2vw,112px)] font-extrabold leading-[0.94] tracking-[-0.03em] text-fg">
                Python
                <br />с нуля
              </h1>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-[#cfcdc6] sm:text-[19px]">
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
            <p className="absolute bottom-7 left-8 hidden text-[14px] text-subtle lg:block">
              Кликни по клавише, чтобы подбросить баг
            </p>
          </div>
        </SnakeField>

        <section aria-labelledby="try" className="bg-accent text-accent-fg">
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="try" className="font-display text-balance text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">
                Этот код написал Claude. Он упал
              </h2>
              <p className="mt-6 max-w-[42ch] text-[18px] leading-relaxed">
                Программа сломалась на строке 9, но там ошибка только всплыла. Найди строку, где её причина, и кликни по
                ней.
              </p>
              <Button variant="ink" size="lg" className="mt-8" onClick={() => navigate("/bughunt")}>
                Ещё {bugHunts.length} заданий
              </Button>
            </div>
            <HeroBug />
          </div>
        </section>

        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
          <CourseMap />
          <p className="tnum mt-16 text-[16px] text-muted">
            Весь курс: {course.length} модулей, {totalHours} часов.{" "}
            <span className="text-fg">
              Решено {solved} из {totalTasks} задач
            </span>
          </p>
        </div>
      </main>
    </div>
  );
}
