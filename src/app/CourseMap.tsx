import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { course, type Module } from "@/content";
import { getExam } from "@/content/extra";
import { useExams } from "@/db/exams";
import { useProgress } from "@/db/progress";
import { useModuleLock } from "@/features/exam/gating";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";
import { CheckIcon, LockIcon } from "@/ui/Icon";
import { ModuleArt } from "@/ui/ModuleArt";

/** Three parts of the course; `spans` is the width of every card in a 6-column grid. */
const PARTS = [
  { title: "Основа языка", text: "Читаешь чужой код и понимаешь, почему он упал.", from: 1, to: 5, spans: [3, 3, 2, 2, 2] },
  { title: "Настоящие программы", text: "Файлы, классы и алгоритмы: из этого сделаны проекты.", from: 6, to: 9, spans: [2, 4, 4, 2] },
  { title: "Код вместе с ИИ", text: "Проверяешь, тестируешь и чинишь то, что написал Claude.", from: 10, to: 13, spans: [3, 3, 2, 4] },
];

interface Info {
  m: Module;
  solved: number;
  total: number;
  done: boolean;
  locked: boolean;
  empty: boolean;
}

export function CourseMap() {
  const lockOf = useModuleLock();
  const tasks = useProgress((s) => s.tasks);
  const recs = useExams((s) => s.recs);

  const info: Info[] = course.map((m) => {
    const all = m.lessons.flatMap((l) => l.tasks.map((t) => `${l.id}/${t.id}`));
    const solved = all.filter((k) => tasks[k]?.solved).length;
    const done = getExam(m.id) ? !!recs[m.id]?.passed : all.length > 0 && solved === all.length;
    return { m, solved, total: all.length, done, locked: !!lockOf(m.id), empty: m.lessons.length === 0 };
  });
  const current = info.find((x) => !x.done && !x.empty)?.m.id;

  return (
    <div className="space-y-20 sm:space-y-28">
      {PARTS.map((p) => {
        const list = info.filter((x) => x.m.order >= p.from && x.m.order <= p.to);
        const hours = list.reduce((n, x) => n + x.m.hours, 0);
        return (
          <section key={p.title} aria-label={p.title} className="scroll-mt-10">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
              <div>
                <h2 className="font-display text-[28px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[44px]">{p.title}</h2>
                <p className="mt-3 text-[16px] text-muted sm:text-[17px]">{p.text}</p>
              </div>
              <p className="tnum text-[15px] text-subtle">
                {hours} {plural(hours, "час", "часа", "часов")}
              </p>
            </div>
            <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
              {list.map((x, i) => (
                <li
                  key={x.m.id}
                  id={x.m.id}
                  style={{ "--span": `span ${p.spans[i]}` } as CSSProperties}
                  className="lg:[grid-column:var(--span)]"
                >
                  <Card {...x} current={x.m.id === current} wide={p.spans[i] === 4} />
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

function Card({ m, solved, total, done, locked, empty, current, wide }: Info & { current: boolean; wide: boolean }) {
  const openable = !locked && !empty;
  const cls = cn(
    "group flex h-full flex-col overflow-hidden rounded-[20px] transition-[background-color,translate] duration-200 ease-out",
    wide && "lg:flex-row",
    current ? "bg-accent text-accent-fg" : "panel",
    openable && "hover:-translate-y-1",
    openable && !current && "hover:bg-raised",
  );

  const status = empty
    ? "Готовится"
    : done
      ? "Пройден"
      : solved > 0
        ? `${solved} из ${total} задач`
        : `${total} ${plural(total, "задача", "задачи", "задач")}`;

  const inner = (
    <>
      <div
        className={cn(
          "art-ground flex items-center justify-center px-5 py-6",
          wide && "lg:order-2 lg:w-[56%] lg:shrink-0",
          current && "m-2 rounded-[14px]",
        )}
      >
        <ModuleArt order={m.order} className={wide ? "max-w-[440px]" : "max-w-[340px]"} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-6">
        <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.025em]">
          <span className={cn("tnum mr-2.5", current ? "text-accent-fg/60" : "text-subtle")}>{m.order}</span>
          {m.title}
        </h3>
        <p className={cn("mt-2.5 max-w-[52ch] text-[15px] leading-[1.5]", current ? "text-accent-fg/80" : "text-muted")}>{m.summary}</p>
        <div className={cn("tnum mt-auto flex items-center gap-2 pt-6 text-[14px]", current ? "font-medium" : "text-subtle")}>
          {done && (
            <span className="grid size-5 place-items-center rounded-full bg-accent text-accent-fg">
              <CheckIcon size={12} />
            </span>
          )}
          {locked && !empty && <LockIcon size={13} />}
          <span>{status}</span>
          <span className="ml-auto">
            {m.hours} {plural(m.hours, "час", "часа", "часов")}
          </span>
        </div>
        {!empty && solved > 0 && !done && (
          <div className={cn("mt-3 h-1.5 overflow-hidden rounded-full", current ? "bg-accent-fg/20" : "bg-line")}>
            <div className={cn("h-full rounded-full", current ? "bg-accent-fg" : "bg-accent")} style={{ width: `${(solved / total) * 100}%` }} />
          </div>
        )}
      </div>
    </>
  );

  return openable ? (
    <Link to={`/learn/${m.id}/${m.lessons[0].slug}`} className={cls}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
