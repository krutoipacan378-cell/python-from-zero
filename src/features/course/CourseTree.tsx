import { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { course, type Lesson, type Module } from "@/content";
import { ChevronIcon } from "@/ui/Icon";
import { StatusDot } from "@/ui/Dots";
import { cn } from "@/lib/cn";
import { useLessonStats } from "./lessonStats";

export function CourseTree({ onNavigate }: { onNavigate?: () => void }) {
  const { moduleId } = useParams();
  return (
    <nav aria-label="Курс" className="py-2">
      {course.map((m) => (
        <ModuleNode key={m.id} module={m} defaultOpen={m.id === moduleId} onNavigate={onNavigate} />
      ))}
    </nav>
  );
}

function ModuleNode({ module: m, defaultOpen, onNavigate }: { module: Module; defaultOpen: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(defaultOpen);
  const empty = m.lessons.length === 0;
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="group flex w-full items-center gap-2 px-3 py-1.5 text-left transition-colors duration-150 hover:bg-surface"
      >
        <ChevronIcon size={11} className={cn("shrink-0 text-subtle transition-transform duration-150", open && "rotate-90")} />
        <span className="w-5 shrink-0 font-mono text-2xs text-subtle">{String(m.order).padStart(2, "0")}</span>
        <span className={cn("min-w-0 flex-1 truncate text-[13px]", empty ? "text-subtle" : "text-fg")}>{m.title}</span>
        <span className="shrink-0 font-mono text-2xs text-subtle">{m.hours}ч</span>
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
            {empty && <li className="py-1.5 pl-[3.1rem] pr-3 text-2xs text-subtle">уроки появятся на этапе 3</li>}
            {m.lessons.map((l) => (
              <LessonNode key={l.id} lesson={l} onNavigate={onNavigate} />
            ))}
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
            "relative flex items-center gap-2 py-1.5 pl-[3.1rem] pr-3 text-[13px] transition-colors duration-150",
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
              <span className="shrink-0 font-mono text-2xs text-subtle">
                {st.solved}/{st.total}
              </span>
            )}
          </>
        )}
      </NavLink>
    </li>
  );
}
