import { taskKey } from "@/content";
import { useProgress } from "@/db/progress";
import { FindbugBody } from "./Tasks";
import { useLesson } from "./LessonContext";

/** Prominent in-lesson "find the bug in AI code" block: <AiBug task="id" /> in lesson.mdx. */
export function AiBug({ task: id }: { task: string }) {
  const lesson = useLesson();
  const task = lesson?.tasks.find((t) => t.id === id);
  const key = lesson && task ? taskKey(lesson, task) : "";
  const solved = useProgress((s) => !!s.tasks[key]?.solved);
  if (!lesson || !task || task.kind !== "findbug") {
    return <div className="text-err">AiBug: нет findbug-задачи «{id}» в tasks.yaml</div>;
  }
  return (
    <section
      id={`task-${task.id}`}
      className="not-prose relative my-10 scroll-mt-4 overflow-hidden rounded-xl border border-accent/35 bg-surface shadow-[0_0_0_4px_rgb(247_201_72/0.04)]"
    >
      <header className="flex items-center gap-3 border-b border-line px-5 py-3">
        <span className="text-[13px] font-semibold text-accent">Найди баг в коде от ИИ</span>
        <span className="min-w-0 flex-1 truncate text-[13px] text-fg">{task.title}</span>
        {solved && <span className="text-2xs text-ok">исправлено</span>}
      </header>
      <div className="px-5 pb-6 pt-4 text-[14.5px]">
        <FindbugBody lesson={lesson} task={task} taskKeyStr={key} />
      </div>
    </section>
  );
}
