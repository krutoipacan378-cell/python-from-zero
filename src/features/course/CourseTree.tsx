import { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { course, type Lesson, type Module } from "@/content";
import { ChevronIcon, LockIcon } from "@/ui/Icon";
import { getExam } from "@/content/extra";
import { useExams } from "@/db/exams";
import { useModuleLock } from "@/features/exam/gating";
import { StatusDot } from "@/ui/Dots";
import { cn } from "@/lib/cn";
import { useLessonStats } from "./lessonStats";

export function CourseTree({ onNavigate }: { onNavigate?: () => void }) {
  const { moduleId } = useParams();
  const lockOf = useModuleLock();
  return (
    <nav aria-label="Курс" className="py-2">
      {course.map((m) => (
        <ModuleNode key={m.id} module={m} defaultOpen={m.id === moduleId} onNavigate={onNavigate} locked={!!lockOf(m.id)} />
      ))}
    </nav>
  );
}

function ModuleNode({
  module: m,
  defaultOpen,
  onNavigate,
  locked,
}: {
  module: Module;
  defaultOpen: boolean;
  onNavigate?: () => void;
  locked: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const exam = getExam(m.id);
  const passed = useExams((s) => !!s.recs[m.id]?.passed);
  const empty = m.lessons.length === 0;
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group flex w-full items-center gap-2 px-3 py-[7px] text-left transition-colors duration-150 hover:bg-surface"
      >
        <ChevronIcon size={11} className={cn("shrink-0 text-subtle transition-transform duration-150", open && "rotate-90")} />
        <span className="tnum w-4 shrink-0 text-right text-xs text-subtle">{m.order}</span>
        <span className={cn("min-w-0 flex-1 truncate text-[13px] font-medium", empty || locked ? "text-subtle" : "text-fg")}>
          {m.title}
        </span>
        {locked ? (
          <LockIcon size={11} className="shrink-0 text-subtle" aria-label="закрыт" />
        ) : (
          <span className="tnum shrink-0 text-xs text-subtle">{m.hours} ч</span>
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            {empty && <li className="py-1.5 pl-[2.6rem] pr-3 text-2xs text-subtle">уроки появятся на этапе 3</li>}
            {m.lessons.map((l) => (
              <LessonNode key={l.id} lesson={l} onNavigate={onNavigate} />
            ))}
            {exam && !locked && (
              <li>
                <NavLink
                  to={`/exam/${m.id}`}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-2 py-1.5 pl-[2.6rem] pr-3 text-[13px] transition-colors duration-150",
                      isActive ? "bg-surface text-fg" : "text-muted hover:bg-surface hover:text-fg",
                    )
                  }
                >
                  <StatusDot status={passed ? "done" : "todo"} />
                  <span className="flex-1">Экзамен модуля</span>
                  <span className="tnum text-xs text-subtle">{exam.minutes} мин</span>
                </NavLink>
              </li>
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function LessonNode({ lesson, onNavigate }: { lesson: Lesson; onNavigate?: () => void }) {
  const st = useLessonStats(lesson);
  const status = st.total > 0 && st.solved === st.total ? "done" : st.solved > 0 || st.visited ? "tried" : "todo";
  return (
    <li>
      <NavLink
        to={`/learn/${lesson.moduleId}/${lesson.slug}`}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            "relative flex items-center gap-2 py-1.5 pl-[2.6rem] pr-3 text-[13px] transition-colors duration-150",
            isActive ? "bg-surface text-fg" : "text-muted hover:bg-surface hover:text-fg",
          )
        }
      >
        {({ isActive }) => (
          <>
            {isActive && <motion.span layoutId="tree-active" className="absolute inset-y-1 left-0 w-[2px] rounded-r bg-accent" />}
            <StatusDot status={status} />
            <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
            {st.total > 0 && (
              <span className={cn("tnum shrink-0 text-xs", st.solved === st.total ? "text-ok" : "text-subtle")}>
                {st.solved}/{st.total}
              </span>
            )}
          </>
        )}
      </NavLink>
    </li>
  );
}
