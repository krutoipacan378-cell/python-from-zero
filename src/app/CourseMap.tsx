import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { course, type Module } from "@/content";
import { getExam } from "@/content/extra";
import { useExams } from "@/db/exams";
import { useProgress } from "@/db/progress";
import { useModuleLock } from "@/features/exam/gating";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";
import { LockIcon } from "@/ui/Icon";

const COLS = 4;

/** The course laid out as one winding body: rows alternate direction, tiles are its segments. */
export function CourseMap() {
  const lockOf = useModuleLock();
  const tasks = useProgress((s) => s.tasks);
  const recs = useExams((s) => s.recs);

  const info = course.map((m) => {
    const all = m.lessons.flatMap((l) => l.tasks.map((t) => `${l.id}/${t.id}`));
    const solved = all.filter((k) => tasks[k]?.solved).length;
    const done = getExam(m.id) ? !!recs[m.id]?.passed : all.length > 0 && solved === all.length;
    return { m, solved, total: all.length, done, locked: !!lockOf(m.id), empty: m.lessons.length === 0 };
  });
  const current = info.findIndex((x) => !x.done && !x.empty);

  return (
    <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-8">
      {info.map((x, i) => {
        const row = Math.floor(i / COLS);
        const ltr = row % 2 === 0;
        const col = ltr ? i % COLS : COLS - 1 - (i % COLS);
        const lastTile = i === info.length - 1;
        const turn = i % COLS === COLS - 1;
        const style = {
          "--col": lastTile ? "1 / -1" : String(col + 1),
          "--row": String(row + 1),
        } as CSSProperties;
        return (
          <li key={x.m.id} id={x.m.id} style={style} className="relative lg:[grid-column:var(--col)] lg:[grid-row:var(--row)]">
            {!lastTile && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -z-0",
                  x.done ? "bg-accent" : "bg-line",
                  // Small screens: straight down. Large: along the row, down at the turn.
                  "-bottom-7 left-10 h-8 w-5",
                  turn
                    ? "lg:-bottom-9 lg:left-1/2 lg:h-10 lg:w-9 lg:-translate-x-1/2"
                    : cn("lg:bottom-auto lg:top-1/2 lg:h-9 lg:w-10 lg:-translate-y-1/2", ltr ? "lg:-right-9 lg:left-auto" : "lg:-left-9"),
                )}
              />
            )}
            <Tile {...x} current={i === current} wide={lastTile} />
          </li>
        );
      })}
    </ol>
  );
}

function Tile({
  m,
  solved,
  total,
  done,
  locked,
  empty,
  current,
  wide,
}: {
  m: Module;
  solved: number;
  total: number;
  done: boolean;
  locked: boolean;
  empty: boolean;
  current: boolean;
  wide: boolean;
}) {
  const hot = done || current;
  const openable = !locked && !empty;
  const cls = cn(
    "relative flex h-full flex-col rounded-[22px] p-5 transition-[background-color,transform] duration-200 ease-out",
    wide ? "lg:min-h-[150px]" : "min-h-[190px] lg:min-h-[236px]",
    hot ? "bg-accent text-accent-fg" : openable ? "bg-raised" : "bg-surface",
    openable && (hot ? "hover:-translate-y-1 hover:bg-accent-hover" : "hover:-translate-y-1 hover:bg-hover"),
  );
  const soft = hot ? "text-accent-fg/70" : "text-subtle";

  const inner = (
    <>
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "font-display tnum text-[40px] font-bold leading-none tracking-[-0.03em]",
            hot ? "text-accent-fg" : openable ? "text-fg" : "text-line-strong",
          )}
        >
          {m.order}
        </span>
        {current ? (
          <span aria-hidden="true" className="flex gap-2 pr-1 pt-1.5">
            <span className="size-3 rounded-full bg-accent-fg" />
            <span className="size-3 rounded-full bg-accent-fg" />
          </span>
        ) : locked ? (
          <LockIcon size={15} className="mt-1 text-subtle" />
        ) : null}
      </div>

      <h3 className={cn("mt-auto pt-6 text-[19px] font-semibold leading-snug tracking-[-0.02em]", !hot && !openable && "text-muted")}>
        {m.title}
      </h3>
      <p className={cn("mt-1.5 line-clamp-3 max-w-[60ch] text-[14px] leading-[1.45]", !wide && "lg:min-h-[61px]", soft)}>{m.summary}</p>

      <div className={cn("tnum mt-4 flex items-center justify-between text-[13px]", soft)}>
        <span>
          {empty ? "Готовится" : done ? "Пройден" : solved > 0 ? `${solved} из ${total} задач` : `${total} ${plural(total, "задача", "задачи", "задач")}`}
        </span>
        <span>
          {m.hours} {plural(m.hours, "час", "часа", "часов")}
        </span>
      </div>
      {!empty && solved > 0 && !done && (
        <div className={cn("mt-2 h-1.5 overflow-hidden rounded-full", hot ? "bg-accent-fg/20" : "bg-line")}>
          <div className={cn("h-full rounded-full", hot ? "bg-accent-fg" : "bg-accent")} style={{ width: `${(solved / total) * 100}%` }} />
        </div>
      )}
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
